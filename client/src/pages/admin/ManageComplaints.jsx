import React, { useState, useMemo } from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';
import { useComplaints } from '../../context/ComplaintContext';
import { ComplaintTable } from '../../components/ComplaintTable';
import { FilterPanel } from '../../components/FilterPanel';
import { Modal } from '../../components/Modal';
import { LoadingSpinner, EmptyState } from '../../components/Feedback';

export const ManageComplaints = () => {
  const { complaints, loading, deleteComplaint } = useComplaints();

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Modal State for Delete
  const [deleteModalId, setDeleteModalId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredComplaints = useMemo(() => {
    return complaints
      .filter(item => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchId = item.id.toLowerCase().includes(q);
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchBuilding = (item.location || item.building || '').toLowerCase().includes(q);
          const matchStudent = (item.studentName || item.submittedBy || '').toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);
          if (!matchId && !matchTitle && !matchBuilding && !matchStudent && !matchDesc) return false;
        }

        if (categoryFilter && item.category !== categoryFilter) return false;
        if (statusFilter && item.status !== statusFilter) return false;
        if (priorityFilter && item.priority !== priorityFilter) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt) - new Date(a.createdAt);
        } else if (sortBy === 'oldest') {
          return new Date(a.createdAt) - new Date(b.createdAt);
        } else if (sortBy === 'priority') {
          const weights = { Critical: 4, High: 3, Medium: 2, Low: 1 };
          return (weights[b.priority] || 0) - (weights[a.priority] || 0);
        }
        return 0;
      });
  }, [complaints, searchQuery, categoryFilter, statusFilter, priorityFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('');
    setStatusFilter('');
    setPriorityFilter('');
    setSortBy('newest');
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModalId) return;
    setIsDeleting(true);
    try {
      await deleteComplaint(deleteModalId);
      setDeleteModalId(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Fetching campus complaints registry..." />;

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Complaints</h1>
          <p className="page-subtitle">
            Admin management console for campus issue tickets ({filteredComplaints.length} items listed)
          </p>
        </div>
      </div>

      {/* Filter Panel */}
      <FilterPanel
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={handleResetFilters}
      />

      {/* Complaints Table */}
      {filteredComplaints.length === 0 ? (
        <EmptyState
          title="No complaints match filters"
          description="Try modifying search keywords or resetting status dropdowns."
          action={
            <button onClick={handleResetFilters} className="btn btn-secondary">
              Reset Filters
            </button>
          }
        />
      ) : (
        <ComplaintTable
          complaints={filteredComplaints}
          isAdmin={true}
          onDelete={(id) => setDeleteModalId(id)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteModalId)}
        onClose={() => setDeleteModalId(null)}
        title="Confirm Delete Complaint"
        footer={
          <>
            <button
              onClick={() => setDeleteModalId(null)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
              className="btn btn-danger"
            >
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
              Are you sure you want to delete ticket <strong>{deleteModalId}</strong>?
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
