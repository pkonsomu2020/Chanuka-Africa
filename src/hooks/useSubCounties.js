import { useState, useEffect } from 'react';
import { registrationService } from '../services/registrationApi';

/**
 * Hook to fetch subcounties for a given county
 * @param {number|string} countyId - The ID of the county
 * @returns {Object} { subcounties, loading, error }
 */
export const useSubCounties = (countyId) => {
  const [subcounties, setSubCounties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset if no county selected
    if (!countyId) {
      setSubCounties([]);
      setError(null);
      return;
    }

    const fetchSubCounties = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await registrationService.getSubCounties(countyId);
        setSubCounties(data);
      } catch (err) {
        console.error('Failed to fetch subcounties:', err);
        setError(err.message || 'Failed to load subcounties');
        setSubCounties([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSubCounties();
  }, [countyId]);

  return { subcounties, loading, error };
};
