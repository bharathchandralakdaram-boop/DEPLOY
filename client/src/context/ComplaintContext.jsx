import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../api/api';

const ComplaintContext = createContext();

export const ComplaintProvider = ({ children }) => {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    critical: 0,
    resolutionRate: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Prevent duplicate fetches
  const fetchingRef = useRef(false);
  const hasFetchedRef = useRef(false);

  // Toast Notification System
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, [removeToast]);

  // Fetch Complaints & Stats — guarded against concurrent/duplicate calls
  const refreshData = useCallback(async () => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;

    setLoading(true);
    setError(null);
    try {
      const [complaintData, statsData] = await Promise.all([
        api.getComplaints(),
        api.getStats()
      ]);
      // Ensure we set arrays/objects correctly
      setComplaints(Array.isArray(complaintData) ? complaintData : []);
      setStats(statsData && typeof statsData === 'object' ? statsData : {
        total: 0, pending: 0, inProgress: 0, resolved: 0, critical: 0, resolutionRate: 0
      });
    } catch (err) {
      console.error('Failed to load complaint data:', err);
      setError('Failed to sync with API server.');
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, []);

  // Only fetch once on mount
  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      refreshData();
    }
  }, [refreshData]);

  // Actions
  const createComplaint = async (data) => {
    try {
      const newComplaint = await api.createComplaint(data);
      addToast(`Complaint ${newComplaint?.id || ''} submitted successfully!`, 'success');
      await refreshData();
      return newComplaint;
    } catch (err) {
      addToast(err.message || 'Failed to submit complaint', 'error');
      throw err;
    }
  };

  const updateComplaintStatus = async (id, status, note) => {
    try {
      const updated = await api.updateStatus(id, status, note);
      addToast(`Status updated to ${status} for ${id}`, 'success');
      await refreshData();
      return updated;
    } catch (err) {
      addToast(err.message || 'Failed to update status', 'error');
      throw err;
    }
  };

  const addUpdateMessage = async (id, message) => {
    try {
      const updated = await api.addUpdateNote(id, message);
      addToast('Activity update recorded successfully', 'success');
      await refreshData();
      return updated;
    } catch (err) {
      addToast(err.message || 'Failed to post update message', 'error');
      throw err;
    }
  };

  const deleteComplaint = async (id) => {
    try {
      await api.deleteComplaint(id);
      addToast(`Complaint ${id} removed successfully`, 'info');
      await refreshData();
    } catch (err) {
      addToast(err.message || 'Failed to delete complaint', 'error');
      throw err;
    }
  };

  return (
    <ComplaintContext.Provider value={{
      complaints,
      stats,
      loading,
      error,
      toasts,
      addToast,
      removeToast,
      refreshData,
      createComplaint,
      updateComplaintStatus,
      addUpdateMessage,
      deleteComplaint
    }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaints = () => {
  const context = useContext(ComplaintContext);
  if (!context) {
    throw new Error('useComplaints must be used within a ComplaintProvider');
  }
  return context;
};
