import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, LayoutGrid, Table as TableIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { ComplaintCard } from '../../components/ComplaintCard';
import { ComplaintTable } from '../../components/ComplaintTable';
import { FilterPanel } from '../../components/FilterPanel';
import { LoadingSpinner, EmptyState } from '../../components/Feedback';

export const MyComplaints = () => {
  const { user } = useAuth();
  const { complaints, loading } = useComplaints();
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Filter for student
  const studentComplaints = useMemo(() => {
    return complaints.filter(
      c => c.studentEmail === user?.email || c.studentEmail === 'student@campusfix.com' || c.submittedBy === user?.email
    );
  }, [complaints, user]);

  // Apply search, category, status, priority, and sorting
  const filteredComplaints = useMemo(() => {
    return studentComplaints
      .filter(item => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchId = item.id.toLowerCase().includes(q);
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchBuilding = item.building.toLowerCase().includes(q);
          const matchRoom = item.roomNumber.toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);
          if (!matchId && !matchTitle && !matchBuilding && !matchRoom && !matchDesc) return false;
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
  }, [studentComplaints, searchQuery, categoryFilter, statusFilter, priorityFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('');
    setStatusFilter('');
    setPriorityFilter('');
    setSortBy('newest');
  };

  if (loading) return <LoadingSpinner message="Loading your submitted complaints..." />;

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">My Complaints</h1>
          <p className="page-subtitle">
            Manage and track status updates for all issues submitted under your account ({filteredComplaints.length} found)
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* View Toggle */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '3px', display: 'flex' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: '8px',
                backgroundColor: viewMode === 'grid' ? '#eff6ff' : 'transparent',
                color: viewMode === 'grid' ? '#2563eb' : '#64748b',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <LayoutGrid size={16} />
              <span>Cards</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: '8px',
                backgroundColor: viewMode === 'table' ? '#eff6ff' : 'transparent',
                color: viewMode === 'table' ? '#2563eb' : '#64748b',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <TableIcon size={16} />
              <span>Table</span>
            </button>
          </div>

          <button onClick={() => navigate('/student/submit')} className="btn btn-primary">
            <PlusCircle size={18} />
            <span>New Issue</span>
          </button>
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

      {/* Content Rendering */}
      {filteredComplaints.length === 0 ? (
        <EmptyState
          title="No complaints match your query"
          description="Try clearing your search keyword or resetting the category/status filters."
          action={
            <button onClick={handleResetFilters} className="btn btn-secondary">
              Reset All Filters
            </button>
          }
        />
      ) : viewMode === 'grid' ? (
        <div className="grid-cards">
          {filteredComplaints.map(item => (
            <ComplaintCard key={item.id} complaint={item} isAdmin={false} />
          ))}
        </div>
      ) : (
        <ComplaintTable complaints={filteredComplaints} isAdmin={false} />
      )}

    </div>
  );
};
