import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, Building, Image as ImageIcon, Send, Trash2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { api } from '../../api/api';
import { useComplaints } from '../../context/ComplaintContext';
import { StatusBadge, PriorityBadge, CategoryBadge } from '../../components/Badges';
import { ComplaintTimeline } from '../../components/ComplaintTimeline';
import { Modal } from '../../components/Modal';
import { LoadingSpinner, EmptyState } from '../../components/Feedback';

export const AdminComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateComplaintStatus, addUpdateMessage, deleteComplaint } = useComplaints();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Admin Controls State
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [selectedPriority, setSelectedPriority] = useState('Medium');
  const [updateNote, setUpdateNote] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isPostingNote, setIsPostingNote] = useState(false);
  
  // Delete Modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadDetails = async () => {
    try {
      const data = await api.getComplaintById(id);
      setComplaint(data);
      setSelectedStatus(data.status);
      setSelectedPriority(data.priority);
    } catch (err) {
      setError(err.message || 'Complaint not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setSelectedStatus(newStatus);
    setIsUpdatingStatus(true);
    try {
      const updated = await updateComplaintStatus(id, newStatus, `Status updated to ${newStatus} by Administrator`);
      setComplaint(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handlePriorityChange = async (e) => {
    const newPriority = e.target.value;
    setSelectedPriority(newPriority);
    try {
      const updated = await api.updateComplaint(id, { priority: newPriority });
      setComplaint(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddNoteSubmit = async (e) => {
    e.preventDefault();
    if (!updateNote.trim()) return;

    setIsPostingNote(true);
    try {
      const updated = await addUpdateMessage(id, updateNote.trim());
      setComplaint(updated);
      setUpdateNote('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsPostingNote(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    try {
      await deleteComplaint(id);
      navigate('/admin/complaints');
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading admin ticket management..." />;

  if (error || !complaint) {
    return (
      <div className="page-wrapper">
        <EmptyState
          title="Complaint Record Missing"
          description={`Unable to locate details for ID: ${id}`}
          action={
            <button onClick={() => navigate('/admin/complaints')} className="btn btn-primary">
              <ArrowLeft size={16} />
              <span>Back to Complaints</span>
            </button>
          }
        />
      </div>
    );
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Back & Title Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <button onClick={() => navigate('/admin/complaints')} className="btn btn-secondary btn-sm">
            <ArrowLeft size={16} />
            <span>Back to All Complaints</span>
          </button>

          <button onClick={() => setIsDeleteModalOpen(true)} className="btn btn-danger btn-sm">
            <Trash2 size={16} />
            <span>Delete Complaint</span>
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontFamily: 'monospace', fontWeight: 700, backgroundColor: '#eff6ff', color: '#2563eb', padding: '2px 8px', borderRadius: '6px' }}>
                {complaint.id}
              </span>
              <CategoryBadge category={complaint.category} />
              <PriorityBadge priority={complaint.priority} />
            </div>
            <h1 className="page-title">{complaint.title}</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>Current Status:</span>
            <StatusBadge status={complaint.status} />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem', alignItems: 'start' }}>
        
        {/* Left Column: Admin Controls & Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Admin Status & Priority Control Box */}
          <div className="card" style={{ padding: '1.5rem', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={18} style={{ color: '#2563eb' }} />
              Admin Actions & Status Controls
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              
              {/* Status Selector */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Update Ticket Status</label>
                <select
                  value={selectedStatus}
                  onChange={handleStatusChange}
                  disabled={isUpdatingStatus}
                  className="form-select"
                  style={{ fontWeight: 700 }}
                >
                  <option value="Submitted">Submitted</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              {/* Priority Selector */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Set Urgency Priority</label>
                <select
                  value={selectedPriority}
                  onChange={handlePriorityChange}
                  className="form-select"
                  style={{ fontWeight: 700 }}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

            </div>
          </div>

          {/* Add Official Activity Progress Message */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem' }}>
              Post Official Maintenance Progress Update
            </h3>
            
            <form onSubmit={handleAddNoteSubmit}>
              <div className="form-group">
                <textarea
                  rows="3"
                  placeholder="e.g. Maintenance technician assigned. Spare parts dispatched to site..."
                  value={updateNote}
                  onChange={(e) => setUpdateNote(e.target.value)}
                  className="form-textarea"
                />
              </div>
              <button
                type="submit"
                disabled={isPostingNote || !updateNote.trim()}
                className="btn btn-primary btn-sm"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Send size={14} />
                <span>{isPostingNote ? 'Posting...' : 'Post Progress Update'}</span>
              </button>
            </form>
          </div>

          {/* Ticket Metadata Card */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>
              Issue Details & Submitter Information
            </h3>

            <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              {complaint.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '10px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Building</span>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>{complaint.location || complaint.building}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Room/Floor</span>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>{complaint.roomNumber}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Student Submitter</span>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>{complaint.studentName || complaint.submittedBy}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Submitted On</span>
                <div style={{ fontSize: '0.825rem', color: '#64748b' }}>{formatDate(complaint.createdAt)}</div>
              </div>
            </div>
          </div>

          {/* Evidence Image */}
          {complaint.evidenceImage && (
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ImageIcon size={16} style={{ color: '#2563eb' }} />
                Student Photo Evidence
              </h3>
              <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #e2e8f0', maxHeight: '350px' }}>
                <img src={complaint.evidenceImage} alt="Evidence" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Visual Timeline */}
        <div>
          <ComplaintTimeline currentStatus={complaint.status} timeline={complaint.updates || complaint.timeline || []} />
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Delete Complaint"
        footer={
          <>
            <button onClick={() => setIsDeleteModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button onClick={handleDeleteConfirm} disabled={isDeleting} className="btn btn-danger">
              <Trash2 size={16} />
              <span>{isDeleting ? 'Deleting...' : 'Delete Permanently'}</span>
            </button>
          </>
        }
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#fee2e2', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <p style={{ fontSize: '0.95rem', color: '#1e293b', fontWeight: 600 }}>
              Permanently delete ticket <strong>{complaint.id}</strong>?
            </p>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.3rem' }}>
              This operation cannot be undone. All activity logs associated with this ticket will be removed.
            </p>
          </div>
        </div>
      </Modal>

    </div>
  );
};
