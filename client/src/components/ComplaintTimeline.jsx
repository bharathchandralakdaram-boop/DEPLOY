import React from 'react';
import { CheckCircle2, Clock, AlertCircle, Send, MessageSquare } from 'lucide-react';

export const ComplaintTimeline = ({ currentStatus, timeline = [] }) => {
  const statusSteps = [
    { key: 'Submitted', label: 'Submitted', icon: Send },
    { key: 'Pending', label: 'Pending', icon: Clock },
    { key: 'In Progress', label: 'In Progress', icon: AlertCircle },
    { key: 'Resolved', label: 'Resolved', icon: CheckCircle2 }
  ];

  // Calculate current step index
  const getStepIndex = (status) => {
    switch (status) {
      case 'Submitted': return 0;
      case 'Pending': return 1;
      case 'In Progress': return 2;
      case 'Resolved': return 3;
      default: return 0;
    }
  };

  const activeIndex = getStepIndex(currentStatus);

  const formatTimestamp = (ts) => {
    if (!ts) return 'N/A';
    const date = new Date(ts);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* 1. Stepper Visual Timeline */}
      <div className="card" style={{ padding: '1.75rem 1.5rem' }}>
        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '1.5rem' }}>
          Complaint Resolution Stepper
        </h4>

        <div className="stepper-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
          {/* Progress Bar Line */}
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '30px',
            right: '30px',
            height: '4px',
            backgroundColor: '#e2e8f0',
            zIndex: 1
          }}>
            <div style={{
              height: '100%',
              backgroundColor: '#2563eb',
              width: `${(activeIndex / (statusSteps.length - 1)) * 100}%`,
              transition: 'width 0.4s ease'
            }} />
          </div>

          {/* Stepper Nodes */}
          {statusSteps.map((step, idx) => {
            const isCompleted = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            const StepIcon = step.icon;

            return (
              <div key={step.key} style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flex: 1
              }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: isCompleted ? '#2563eb' : '#ffffff',
                  color: isCompleted ? '#ffffff' : '#94a3b8',
                  border: `3px solid ${isCompleted ? '#2563eb' : '#cbd5e1'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isCurrent ? '0 0 0 4px rgba(37, 99, 235, 0.2)' : 'none',
                  transition: 'all 0.3s ease'
                }}>
                  <StepIcon size={20} />
                </div>
                <span style={{
                  fontSize: '0.85rem',
                  fontWeight: isCompleted ? 700 : 500,
                  color: isCompleted ? '#0f172a' : '#64748b',
                  marginTop: '0.6rem',
                  textAlign: 'center'
                }}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Chronological Activity Log */}
      <div className="card" style={{ padding: '1.75rem 1.5rem' }}>
        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <MessageSquare size={16} style={{ color: '#2563eb' }} />
          Activity & Update History
        </h4>

        {timeline.length === 0 ? (
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>No activity history recorded yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative', paddingLeft: '1.5rem' }}>
            {/* Vertical timeline connector */}
            <div style={{
              position: 'absolute',
              top: '8px',
              bottom: '8px',
              left: '6px',
              width: '2px',
              backgroundColor: '#e2e8f0'
            }} />

            {timeline.map((event, i) => (
              <div key={i} style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {/* Bullet */}
                <div style={{
                  position: 'absolute',
                  left: '-1.5rem',
                  top: '4px',
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  backgroundColor: '#2563eb',
                  border: '2px solid #ffffff',
                  boxShadow: '0 0 0 2px #dbeafe'
                }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>
                    {event.message}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>
                    {formatTimestamp(event.createdAt || event.timestamp)}
                  </span>
                </div>
                {event.status && (
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    Status tagged: <strong>{event.status}</strong>
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
