
import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import {
  Mail,
  Phone,
  Calendar,
  Clock,
  Search,
  Trash2,
  RefreshCw,
  Loader2,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';

const AdminContactEnquiries = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);

  const actionLock = useRef(false);

  const fetchContacts = useCallback(async () => {
    setError('');

    try {
      const response = await axios.get(`${API_BASE_URL}/api/contact`);
      const data = response.data?.data ?? response.data;

      setContacts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fetch contact enquiries error:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load contact enquiries. Please try again.'
      );
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadContacts = async () => {
      try {
        await fetchContacts();
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadContacts();

    return () => {
      active = false;
    };
  }, [fetchContacts]);

  const handleRefresh = async () => {
    setLoading(true);

    try {
      await fetchContacts();
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    if (actionLock.current) return;

    actionLock.current = true;
    setUpdatingId(id);

    try {
      const response = await axios.put(
        `${API_BASE_URL}/api/contact/${id}/status`,
        { status }
      );

      const updatedContact = response.data?.data;

      setContacts((previous) =>
        previous.map((contact) =>
          contact._id === id
            ? updatedContact || { ...contact, status }
            : contact
        )
      );

      setSelectedContact((previous) =>
        previous?._id === id
          ? updatedContact || { ...previous, status }
          : previous
      );
    } catch (err) {
      console.error('Update contact status error:', err);
      alert(
        err.response?.data?.message ||
        'Unable to update enquiry status.'
      );
    } finally {
      actionLock.current = false;
      setUpdatingId(null);
    }
  };

  const handleDelete = async (contact) => {
    if (actionLock.current) return;

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the enquiry from "${contact.name}"?`
    );

    if (!confirmed) return;

    actionLock.current = true;
    setDeletingId(contact._id);

    try {
      await axios.delete(`${API_BASE_URL}/api/contact/${contact._id}`);

      setContacts((previous) =>
        previous.filter((item) => item._id !== contact._id)
      );

      setSelectedContact((previous) =>
        previous?._id === contact._id ? null : previous
      );
    } catch (err) {
      console.error('Delete contact enquiry error:', err);
      alert(
        err.response?.data?.message ||
        'Unable to delete enquiry.'
      );
    } finally {
      actionLock.current = false;
      setDeletingId(null);
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      contact.name,
      contact.email,
      contact.phone,
      contact.subject,
      contact.message,
    ].some((value) =>
      String(value || '').toLowerCase().includes(searchText)
    );

    const matchesStatus =
      statusFilter === 'all' || contact.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = contacts.filter(
    (item) => item.status === 'Pending'
  ).length;

  const contactedCount = contacts.filter(
    (item) => item.status === 'Contacted'
  ).length;

  const resolvedCount = contacts.filter(
    (item) => item.status === 'Resolved'
  ).length;

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable';
    }

    return parsedDate.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statusClass = (status) => {
    if (status === 'Resolved') {
      return 'bg-green-50 text-green-700 border-green-100';
    }

    if (status === 'Contacted') {
      return 'bg-blue-50 text-blue-700 border-blue-100';
    }

    return 'bg-amber-50 text-amber-700 border-amber-100';
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 pb-10">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black tracking-widest text-[#087F83] mb-2">
            CUSTOMER COMMUNICATION
          </p>

          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Contact Enquiries
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            View and manage messages submitted through your Contact Us form.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:border-[#087F83] hover:text-[#087F83] transition disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Pending
            </p>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock size={20} />
            </div>
          </div>
          <p className="text-3xl font-black text-slate-900 mt-3">
            {pendingCount}
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Contacted
            </p>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Phone size={20} />
            </div>
          </div>
          <p className="text-3xl font-black text-slate-900 mt-3">
            {contactedCount}
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Resolved
            </p>
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <p className="text-3xl font-black text-slate-900 mt-3">
            {resolvedCount}
          </p>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3">

          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone or message..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#087F83] focus:ring-2 focus:ring-teal-50"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:border-[#087F83]"
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Contacted">Contacted</option>
            <option value="Resolved">Resolved</option>
          </select>

        </div>

        <p className="text-xs text-slate-400 mt-3">
          Showing {filteredContacts.length} of {contacts.length} enquiries
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Enquiry List */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-16 flex flex-col items-center justify-center">
          <Loader2 size={30} className="animate-spin text-[#087F83]" />
          <p className="text-sm text-slate-500 mt-3 font-medium">
            Loading enquiries...
          </p>
        </div>
      ) : filteredContacts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mx-auto">
            <MessageSquare size={25} />
          </div>

          <h3 className="text-base font-black text-slate-800 mt-4">
            No enquiries found
          </h3>

          <p className="text-sm text-slate-400 mt-1">
            {contacts.length === 0
              ? 'New customer enquiries will appear here.'
              : 'Try changing your search or status filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">

          {filteredContacts.map((contact) => (
            <div
              key={contact._id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">

                <div className="flex-1 min-w-0">

                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <h3 className="font-black text-slate-900 text-base">
                      {contact.name}
                    </h3>

                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${statusClass(contact.status)}`}>
                      {contact.status || 'Pending'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500">

                    <p className="flex items-center gap-2 min-w-0">
                      <Mail size={14} className="shrink-0 text-[#087F83]" />
                      <a
                        href={`mailto:${contact.email}`}
                        className="truncate hover:text-[#087F83]"
                      >
                        {contact.email}
                      </a>
                    </p>

                    <p className="flex items-center gap-2">
                      <Phone size={14} className="shrink-0 text-[#087F83]" />
                      {contact.phone ? (
                        <a
                          href={`tel:${contact.phone}`}
                          className="hover:text-[#087F83]"
                        >
                          {contact.phone}
                        </a>
                      ) : (
                        'Phone not provided'
                      )}
                    </p>

                    <p className="flex items-center gap-2">
                      <Calendar size={14} className="shrink-0 text-[#087F83]" />
                      {formatDate(contact.createdAt)}
                    </p>

                    <p className="flex items-center gap-2 min-w-0">
                      <MessageSquare size={14} className="shrink-0 text-[#087F83]" />
                      <span className="truncate">
                        {contact.subject || 'General Enquiry'}
                      </span>
                    </p>

                  </div>

                  <div className="mt-4 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
                      Customer Message
                    </p>

                    <p className="text-sm text-slate-700 whitespace-pre-wrap break-words">
                      {contact.message}
                    </p>
                  </div>

                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:w-40 shrink-0">

                  <select
                    value={contact.status || 'Pending'}
                    disabled={updatingId !== null || deletingId !== null}
                    onChange={(e) =>
                      handleStatusChange(contact._id, e.target.value)
                    }
                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none focus:border-[#087F83] disabled:opacity-50"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                  {updatingId === contact._id && (
                    <p className="text-[10px] text-[#087F83] flex items-center justify-center gap-1">
                      <Loader2 size={12} className="animate-spin" />
                      Updating...
                    </p>
                  )}

                  <button
                    type="button"
                    disabled={updatingId !== null || deletingId !== null}
                    onClick={() => handleDelete(contact)}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition disabled:opacity-50"
                  >
                    {deletingId === contact._id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Trash2 size={14} />
                    )}
                    Delete Enquiry
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedContact(contact)}
                    className="w-full px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition"
                  >
                    View Details
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}

      {/* Details Modal */}
      {selectedContact && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
          onClick={() => setSelectedContact(null)}
        >
          <div
            className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h2 className="font-black text-lg text-slate-900">
                  Enquiry Details
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Customer contact information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedContact(null)}
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Customer Name
                </p>
                <p className="font-bold text-slate-800 mt-1">
                  {selectedContact.name}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Email Address
                </p>
                <a
                  href={`mailto:${selectedContact.email}`}
                  className="text-sm font-semibold text-[#087F83] mt-1 inline-block break-all"
                >
                  {selectedContact.email}
                </a>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Phone Number
                </p>
                <p className="text-sm text-slate-700 mt-1">
                  {selectedContact.phone || 'Not provided'}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Subject
                </p>
                <p className="text-sm text-slate-700 mt-1">
                  {selectedContact.subject || 'General Enquiry'}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Message
                </p>
                <div className="mt-2 p-4 rounded-xl bg-slate-50 text-sm text-slate-700 whitespace-pre-wrap break-words">
                  {selectedContact.message}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <span className={`text-xs font-bold px-3 py-2 rounded-xl border ${statusClass(selectedContact.status)}`}>
                  {selectedContact.status || 'Pending'}
                </span>

                <span className="text-xs text-slate-400">
                  {formatDate(selectedContact.createdAt)}
                </span>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminContactEnquiries;
