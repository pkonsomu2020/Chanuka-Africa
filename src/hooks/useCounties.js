import { useState, useEffect } from 'react';
import { registrationService } from '../services/registrationApi';

export const useCounties = () => {
  const [counties, setCounties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCounties = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // First try to get counties from API
        const data = await registrationService.getCounties();
        setCounties(data);
      } catch (err) {
        console.error('Failed to fetch counties from API:', err);
        setError(err.message);
        
        // Fallback to hardcoded counties if API fails
        const fallbackCounties = [
          { id: 1, name: 'Baringo', code: 'baringo' },
          { id: 2, name: 'Bomet', code: 'bomet' },
          { id: 3, name: 'Bungoma', code: 'bungoma' },
          { id: 4, name: 'Busia', code: 'busia' },
          { id: 5, name: 'Elgeyo-Marakwet', code: 'elgeyo_marakwet' },
          { id: 6, name: 'Embu', code: 'embu' },
          { id: 7, name: 'Garissa', code: 'garissa' },
          { id: 8, name: 'Homa Bay', code: 'homa_bay' },
          { id: 9, name: 'Isiolo', code: 'isiolo' },
          { id: 10, name: 'Kajiado', code: 'kajiado' },
          { id: 11, name: 'Kakamega', code: 'kakamega' },
          { id: 12, name: 'Kericho', code: 'kericho' },
          { id: 13, name: 'Kiambu', code: 'kiambu' },
          { id: 14, name: 'Kilifi', code: 'kilifi' },
          { id: 15, name: 'Kirinyaga', code: 'kirinyaga' },
          { id: 16, name: 'Kisii', code: 'kisii' },
          { id: 17, name: 'Kisumu', code: 'kisumu' },
          { id: 18, name: 'Kitui', code: 'kitui' },
          { id: 19, name: 'Kwale', code: 'kwale' },
          { id: 20, name: 'Laikipia', code: 'laikipia' },
          { id: 21, name: 'Lamu', code: 'lamu' },
          { id: 22, name: 'Machakos', code: 'machakos' },
          { id: 23, name: 'Makueni', code: 'makueni' },
          { id: 24, name: 'Mandera', code: 'mandera' },
          { id: 25, name: 'Marsabit', code: 'marsabit' },
          { id: 26, name: 'Meru', code: 'meru' },
          { id: 27, name: 'Migori', code: 'migori' },
          { id: 28, name: 'Mombasa', code: 'mombasa' },
          { id: 29, name: 'Murang\'a', code: 'muranga' },
          { id: 30, name: 'Nairobi', code: 'nairobi' },
          { id: 31, name: 'Nakuru', code: 'nakuru' },
          { id: 32, name: 'Nandi', code: 'nandi' },
          { id: 33, name: 'Narok', code: 'narok' },
          { id: 34, name: 'Nyamira', code: 'nyamira' },
          { id: 35, name: 'Nyandarua', code: 'nyandarua' },
          { id: 36, name: 'Nyeri', code: 'nyeri' },
          { id: 37, name: 'Samburu', code: 'samburu' },
          { id: 38, name: 'Siaya', code: 'siaya' },
          { id: 39, name: 'Taita-Taveta', code: 'taita_taveta' },
          { id: 40, name: 'Tana River', code: 'tana_river' },
          { id: 41, name: 'Tharaka-Nithi', code: 'tharaka_nithi' },
          { id: 42, name: 'Trans Nzoia', code: 'trans_nzoia' },
          { id: 43, name: 'Turkana', code: 'turkana' },
          { id: 44, name: 'Uasin Gishu', code: 'uasin_gishu' },
          { id: 45, name: 'Vihiga', code: 'vihiga' },
          { id: 46, name: 'Wajir', code: 'wajir' },
          { id: 47, name: 'West Pokot', code: 'west_pokot' },
        ];
        
        setCounties(fallbackCounties);
        console.log('Using fallback counties data');
      } finally {
        setLoading(false);
      }
    };

    fetchCounties();
  }, []);

  // Ensure counties always have the correct structure
  const normalizedCounties = counties.map(county => {
    if (typeof county === 'string') {
      // Handle old string format
      return {
        id: county.toLowerCase().replace(/[^a-z0-9]/g, '_'),
        name: county,
        code: county.toLowerCase().replace(/[^a-z0-9]/g, '_')
      };
    }
    return county; // Already an object
  });

  return { counties: normalizedCounties, loading, error };
};