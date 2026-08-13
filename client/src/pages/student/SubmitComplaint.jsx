import React from 'react';
import { ComplaintForm } from '../../components/ComplaintForm';

export const SubmitComplaint = () => {
  return (
    <div className="page-wrapper animate-fade-in" style={{ maxWidth: '900px' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Submit Complaint</h1>
          <p className="page-subtitle">
            Provide accurate details so the maintenance team can inspect and resolve your issue quickly.
          </p>
        </div>
      </div>

      <ComplaintForm />
    </div>
  );
};
