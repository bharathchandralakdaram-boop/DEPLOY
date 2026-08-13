import React from 'react';
import { Search, Filter, RotateCcw, ArrowUpDown } from 'lucide-react';

export const FilterPanel = ({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  sortBy,
  onSortChange,
  onReset
}) => {
  const categories = [
    'All Categories',
    'Wi-Fi',
    'Classroom',
    'Hostel',
    'Laboratory',
    'Maintenance',
    'Cleanliness',
    'Electricity',
    'Equipment',
    'Other'
  ];

  const statuses = ['All Statuses', 'Submitted', 'Pending', 'In Progress', 'Resolved'];
  const priorities = ['All Priorities', 'Low', 'Medium', 'High', 'Critical'];

  return (
    <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', alignItems: 'flex-end' }}>
        
        {/* Search Bar */}
        <div style={{ gridColumn: 'span 2' }} className="search-col">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Search size={14} style={{ color: '#2563eb' }} />
            Search Complaints
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by ID, title, building, room..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.4rem' }}
            />
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          </div>
        </div>

        {/* Category Dropdown */}
        <div>
          <label className="form-label">Category</label>
          <select
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="form-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat === 'All Categories' ? '' : cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Status Dropdown */}
        <div>
          <label className="form-label">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="form-select"
          >
            {statuses.map(st => (
              <option key={st} value={st === 'All Statuses' ? '' : st}>{st}</option>
            ))}
          </select>
        </div>

        {/* Priority Dropdown */}
        <div>
          <label className="form-label">Priority</label>
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
            className="form-select"
          >
            {priorities.map(pr => (
              <option key={pr} value={pr === 'All Priorities' ? '' : pr}>{pr}</option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <ArrowUpDown size={13} />
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="form-select"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">High Priority First</option>
          </select>
        </div>

        {/* Reset Button */}
        <div>
          <button
            onClick={onReset}
            className="btn btn-secondary"
            style={{ width: '100%', height: '42px', justifyContent: 'center' }}
            title="Reset Filters"
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .search-col { grid-column: span 1 !important; }
        }
      `}</style>
    </div>
  );
};
