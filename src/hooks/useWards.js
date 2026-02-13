import { useState, useEffect } from 'react';
import { registrationService } from '../services/registrationApi';

/**
 * Hook to fetch wards for a given subcounty
 * @param {number|string} subcountyId - The ID of the subcounty
 * @returns {Object} { wards, loading, error }
 */
export const useWards = (subcountyId) => {
  const [wards, setWards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset if no subcounty selected
    if (!subcountyId) {
      setWards([]);
      setError(null);
      return;
    }

    const fetchWards = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await registrationService.getWards(subcountyId);
        setWards(data);
      } catch (err) {
        console.error('Failed to fetch wards:', err);
        setError(err.message || 'Failed to load wards');
        setWards([]);
      } finally {
        setLoading(false);
      }
    };

    fetchWards();
  }, [subcountyId]);

  return { wards, loading, error };
};
