import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, X, Image as ImageIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';

export const ComplaintForm = () => {
  const { createComplaint } = useComplaints();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Wi-Fi',
    priority: 'Medium',
    building: '',
    roomNumber: '',
    evidenceImage: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState('');

  const categories = [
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

  const priorities = ['Low', 'Medium', 'High', 'Critical'];

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Complaint title is required';
    if (!formData.description.trim()) errs.description = 'Please describe the issue in detail';
    if (!formData.building.trim()) errs.building = 'Building/Location is required';
    if (!formData.roomNumber.trim()) errs.roomNumber = 'Room number or floor is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData(prev => ({ ...prev, evidenceImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await createComplaint({
        ...formData,
        submittedBy: user?.email || 'student@campusfix.com',
        studentName: user?.name || 'Alex Mercer',
        studentId: user?.studentId || 'STU-2024-8841',
        department: user?.department || 'Computer Science'
      });
      navigate('/student/complaints');
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }}>
      <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', pb: '0.75rem' }}>
        Report New Campus Issue
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        
        {/* Title */}
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label">Complaint Title *</label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Wi-Fi router disconnected in Library 3rd Floor"
            value={formData.title}
            onChange={handleChange}
            className={`form-input ${errors.title ? 'error' : ''}`}
          />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label">Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-select"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {/* Priority */}
        <div className="form-group">
          <label className="form-label">Priority Level *</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="form-select"
          >
            {priorities.map(pr => <option key={pr} value={pr}>{pr}</option>)}
          </select>
        </div>

        {/* Building */}
        <div className="form-group">
          <label className="form-label">Building / Campus Location *</label>
          <input
            type="text"
            name="building"
            placeholder="e.g. Science & Innovation Block"
            value={formData.building}
            onChange={handleChange}
            className={`form-input ${errors.building ? 'error' : ''}`}
          />
          {errors.building && <span className="form-error">{errors.building}</span>}
        </div>

        {/* Room Number */}
        <div className="form-group">
          <label className="form-label">Room / Hall / Lab Number *</label>
          <input
            type="text"
            name="roomNumber"
            placeholder="e.g. Lab 202 or 3rd Floor Hallway"
            value={formData.roomNumber}
            onChange={handleChange}
            className={`form-input ${errors.roomNumber ? 'error' : ''}`}
          />
          {errors.roomNumber && <span className="form-error">{errors.roomNumber}</span>}
        </div>

        {/* Description */}
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label">Detailed Description *</label>
          <textarea
            name="description"
            rows="4"
            placeholder="Describe what is wrong, when it started, and how it impacts usage..."
            value={formData.description}
            onChange={handleChange}
            className={`form-textarea ${errors.description ? 'error' : ''}`}
          />
          {errors.description && <span className="form-error">{errors.description}</span>}
        </div>

        {/* Evidence Image */}
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label">Evidence Photo (Optional)</label>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <input
                type="text"
                name="evidenceImage"
                placeholder="Paste image URL or choose file below..."
                value={formData.evidenceImage}
                onChange={(e) => {
                  handleChange(e);
                  setImagePreview(e.target.value);
                }}
                className="form-input"
                style={{ marginBottom: '0.5rem' }}
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                style={{ fontSize: '0.85rem', color: '#64748b' }}
              />
            </div>
            {imagePreview && (
              <div style={{
                position: 'relative',
                width: '90px',
                height: '90px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0'
              }}>
                <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview('');
                    setFormData(prev => ({ ...prev, evidenceImage: '' }));
                  }}
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    color: '#fff',
                    borderRadius: '50%',
                    padding: '2px'
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.25rem' }}>
        <button
          type="button"
          onClick={() => navigate('/student/complaints')}
          className="btn btn-secondary"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary"
        >
          <Send size={16} />
          <span>{isSubmitting ? 'Submitting...' : 'Submit Complaint'}</span>
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .form-group { grid-column: span 1 !important; }
        }
      `}</style>
    </form>
  );
};
