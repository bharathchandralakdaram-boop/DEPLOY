import React from 'react';
import { Clock, AlertCircle, CheckCircle2, Send } from 'lucide-react';

export const StatusBadge = ({ status }) => {
  const getBadgeDetails = () => {
    switch (status) {
      case 'Submitted':
        return { className: 'badge-submitted', icon: Send, label: 'Submitted' };
      case 'Pending':
        return { className: 'badge-pending', icon: Clock, label: 'Pending' };
      case 'In Progress':
        return { className: 'badge-in_progress', icon: AlertCircle, label: 'In Progress' };
      case 'Resolved':
        return { className: 'badge-resolved', icon: CheckCircle2, label: 'Resolved' };
      default:
        return { className: 'badge-submitted', icon: Clock, label: status || 'Unknown' };
    }
  };

  const { className, icon: Icon, label } = getBadgeDetails();

  return (
    <span className={`badge ${className}`}>
      <Icon size={12} />
      {label}
    </span>
  );
};

export const PriorityBadge = ({ priority }) => {
  const normalized = (priority || '').toLowerCase();
  return (
    <span className={`badge badge-${normalized}`}>
      ● {priority}
    </span>
  );
};

export const CategoryBadge = ({ category }) => {
  return (
    <span className="badge badge-category">
      {category}
    </span>
  );
};
