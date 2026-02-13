import axios from './axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

// Create axios instance for registration API
const registrationApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
registrationApi.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
registrationApi.interceptors.response.use(
  (response) => {
    console.log(`Response from ${response.config.url}:`, response.status);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API functions
export const registrationService = {
  // Health check
  healthCheck: async () => {
    try {
      const response = await registrationApi.get('/health/');
      return response.data;
    } catch (error) {
      throw new Error('Backend service is not available');
    }
  },

  // Get counties
  getCounties: async () => {
    try {
      const response = await registrationApi.get('/counties/');
      return response.data;
    } catch (error) {
      console.error('Error fetching counties:', error);
      throw new Error('Failed to load counties');
    }
  },

  // Get subcounties for a county
  getSubCounties: async (countyId) => {
    try {
      const response = await registrationApi.get(`/subcounties/?county_id=${countyId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching subcounties:', error);
      throw new Error('Failed to load subcounties');
    }
  },

  // Get wards for a subcounty
  getWards: async (subcountyId) => {
    try {
      const response = await registrationApi.get(`/wards/?subcounty_id=${subcountyId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching wards:', error);
      throw new Error('Failed to load wards');
    }
  },

  // Register individual member
  registerIndividual: async (data) => {
    try {
      // Transform frontend data to backend format
      const payload = {
        name: data.name,
        contact: data.contact,
        email: data.email,
        date_of_birth: data.dateOfBirth,
        id_number: data.idNumber,
        gender: data.gender,
        county: parseInt(data.county),
        sub_county: data.subCounty,
        ward: data.ward,
        education_level: data.educationLevel === 'other' ? data.educationOther : data.educationLevel,
        interests: data.interests
      };

      const response = await registrationApi.post('/individual/register/', payload);
      return response.data;
    } catch (error) {
      if (error.response?.data) {
        // Backend validation errors
        const errorMessages = [];
        const errors = error.response.data;
        
        Object.keys(errors).forEach(field => {
          if (Array.isArray(errors[field])) {
            errorMessages.push(...errors[field]);
          } else {
            errorMessages.push(errors[field]);
          }
        });
        
        throw new Error(errorMessages.join('. '));
      }
      throw new Error('Registration failed. Please try again.');
    }
  },

  // Register corporate member
  registerCorporate: async (data) => {
    try {
      // Use FormData for file upload
      const formData = new FormData();
      formData.append('group_name', data.groupName);
      formData.append('group_type', data.groupType === 'other' ? data.groupTypeOther : data.groupType);
      formData.append('certificate', data.certificate);
      formData.append('number_of_members', data.numberOfMembers);
      formData.append('contact_person_name', data.contactPersonName);
      formData.append('contact_person_position', data.contactPersonPosition);
      formData.append('contact_person_phone', data.contactPersonPhone);
      formData.append('contact_person_email', data.contactPersonEmail);
      formData.append('county', parseInt(data.county));
      formData.append('sub_county', data.subCounty);
      formData.append('ward', data.ward);
      formData.append('activities', data.activities);
      formData.append('interests', JSON.stringify(data.interests));

      const response = await registrationApi.post('/corporate/register/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      if (error.response?.data) {
        // Backend validation errors
        const errorMessages = [];
        const errors = error.response.data;
        
        Object.keys(errors).forEach(field => {
          if (Array.isArray(errors[field])) {
            errorMessages.push(...errors[field]);
          } else {
            errorMessages.push(errors[field]);
          }
        });
        
        throw new Error(errorMessages.join('. '));
      }
      throw new Error('Corporate registration failed. Please try again.');
    }
  },

  // Get registration statistics
  getStats: async () => {
    try {
      const response = await registrationApi.get('/stats/');
      return response.data;
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw new Error('Failed to load statistics');
    }
  },

  // Test email functionality
  testEmail: async (email) => {
    try {
      const response = await registrationApi.post('/test-email/', { email });
      return response.data;
    } catch (error) {
      console.error('Error testing email:', error);
      throw new Error('Email test failed');
    }
  }
};

export default registrationService;