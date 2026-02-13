import { motion as Motion } from 'framer-motion';
import { useState } from 'react';
import { 
  User, Mail, Phone, Calendar, CreditCard, 
  GraduationCap, Users, Building2, Upload, 
  FileText, Briefcase, CheckCircle, UserCheck, ChevronDown
} from 'lucide-react';
import { registrationService } from '../services/registrationApi';
import { useCounties } from '../hooks/useCounties';
import { useSubCounties } from '../hooks/useSubCounties';
import { useWards } from '../hooks/useWards';
import CountySelect from './CountySelect';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Kenya Counties Data - now fetched from API via useCounties hook

const educationLevels = [
  { key: 'primary', label: 'Primary Education' },
  { key: 'secondary', label: 'Secondary Education' },
  { key: 'certificate', label: 'Certificate' },
  { key: 'diploma', label: 'Diploma' },
  { key: 'bachelor', label: 'Bachelor\'s Degree' },
  { key: 'master', label: 'Master\'s Degree' },
  { key: 'phd', label: 'PhD' },
  { key: 'other', label: 'Other' }
];

const interests = [
  { key: 'leadership', label: 'Leadership Development' },
  { key: 'youth', label: 'Youth Empowerment' },
  { key: 'community', label: 'Community Development' },
  { key: 'entrepreneurship', label: 'Entrepreneurship' },
  { key: 'agriculture', label: 'Agriculture' },
  { key: 'technology', label: 'Technology' },
  { key: 'health', label: 'Health & Wellness' },
  { key: 'education', label: 'Education' },
  { key: 'environment', label: 'Environment' },
  { key: 'arts', label: 'Arts & Culture' },
  { key: 'sports', label: 'Sports & Recreation' },
  { key: 'justice', label: 'Social Justice' }
];

const groupTypes = [
  { key: 'ngo', label: 'Non-Governmental Organization (NGO)' },
  { key: 'cbo', label: 'Community Based Organization (CBO)' },
  { key: 'fbo', label: 'Faith Based Organization (FBO)' },
  { key: 'youth_group', label: 'Youth Group' },
  { key: 'women_group', label: 'Women Group' },
  { key: 'cooperative', label: 'Cooperative Society' },
  { key: 'professional', label: 'Professional Association' },
  { key: 'educational', label: 'Educational Institution' },
  { key: 'private', label: 'Private Company' },
  { key: 'government', label: 'Government Agency' },
  { key: 'other', label: 'Other' }
];

export default function RegistrationForm() {
  const [membershipType, setMembershipType] = useState('individual');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Get counties from API
  const { counties, loading: countiesLoading, error: countiesError } = useCounties();
  
  // Individual Member Form Data
  const [individualData, setIndividualData] = useState({
    name: '',
    contact: '',
    email: '',
    dateOfBirth: '',
    idNumber: '',
    county: '',
    subCounty: '',
    ward: '',
    interests: [],
    gender: '',
    educationLevel: '',
    educationOther: '' // For when education level is 'other'
  });

  // Corporate Member Form Data
  const [corporateData, setCorporateData] = useState({
    groupName: '',
    groupType: '',
    groupTypeOther: '', // For when group type is 'other'
    certificate: null,
    numberOfMembers: '',
    contactPersonName: '',
    contactPersonPosition: '',
    contactPersonPhone: '',
    contactPersonEmail: '',
    county: '',
    subCounty: '',
    ward: '',
    activities: '',
    interests: []
  });
  
  // Get subcounties and wards for individual form
  const { subcounties: individualSubCounties, loading: individualSubCountiesLoading } = useSubCounties(individualData.county);
  const { wards: individualWards, loading: individualWardsLoading } = useWards(individualData.subCounty);
  
  // Get subcounties and wards for corporate form
  const { subcounties: corporateSubCounties, loading: corporateSubCountiesLoading } = useSubCounties(corporateData.county);
  const { wards: corporateWards, loading: corporateWardsLoading } = useWards(corporateData.subCounty);

  const handleIndividualChange = (e) => {
    const { name, value, checked } = e.target;
    
    if (name === 'interests') {
      setIndividualData(prev => ({
        ...prev,
        interests: checked 
          ? [...prev.interests, value]
          : prev.interests.filter(interest => interest !== value)
      }));
    } else if (name === 'contact') {
      // Format phone number to ensure +254 prefix
      let formattedValue = value;
      if (value && !value.startsWith('+254')) {
        // Remove any existing country codes or prefixes
        const cleanNumber = value.replace(/^\+?254?0?/, '');
        if (cleanNumber.length <= 9 && /^\d*$/.test(cleanNumber)) {
          formattedValue = cleanNumber ? `+254${cleanNumber}` : '';
        }
      }
      setIndividualData(prev => ({
        ...prev,
        [name]: formattedValue
      }));
    } else if (name === 'county') {
      // Clear subcounty and ward when county changes
      setIndividualData(prev => ({
        ...prev,
        county: value,
        subCounty: '',
        ward: ''
      }));
    } else if (name === 'subCounty') {
      // Clear ward when subcounty changes
      setIndividualData(prev => ({
        ...prev,
        subCounty: value,
        ward: ''
      }));
    } else if (name === 'educationLevel') {
      // Clear educationOther when changing education level
      setIndividualData(prev => ({
        ...prev,
        [name]: value,
        educationOther: value === 'other' ? prev.educationOther : ''
      }));
    } else {
      setIndividualData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleCorporateChange = (e) => {
    const { name, value, checked, files } = e.target;
    
    if (name === 'interests') {
      setCorporateData(prev => ({
        ...prev,
        interests: checked 
          ? [...prev.interests, value]
          : prev.interests.filter(interest => interest !== value)
      }));
    } else if (name === 'certificate') {
      setCorporateData(prev => ({
        ...prev,
        certificate: files[0]
      }));
    } else if (name === 'contactPersonPhone') {
      // Format phone number to ensure +254 prefix
      let formattedValue = value;
      if (value && !value.startsWith('+254')) {
        // Remove any existing country codes or prefixes
        const cleanNumber = value.replace(/^\+?254?0?/, '');
        if (cleanNumber.length <= 9 && /^\d*$/.test(cleanNumber)) {
          formattedValue = cleanNumber ? `+254${cleanNumber}` : '';
        }
      }
      setCorporateData(prev => ({
        ...prev,
        [name]: formattedValue
      }));
    } else if (name === 'county') {
      // Clear subcounty and ward when county changes
      setCorporateData(prev => ({
        ...prev,
        county: value,
        subCounty: '',
        ward: ''
      }));
    } else if (name === 'subCounty') {
      // Clear ward when subcounty changes
      setCorporateData(prev => ({
        ...prev,
        subCounty: value,
        ward: ''
      }));
    } else if (name === 'groupType') {
      // Clear groupTypeOther when changing group type
      setCorporateData(prev => ({
        ...prev,
        [name]: value,
        groupTypeOther: value === 'other' ? prev.groupTypeOther : ''
      }));
    } else {
      setCorporateData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    
    try {
      const data = membershipType === 'individual' ? individualData : corporateData;
      
      if (membershipType === 'individual') {
        await registrationService.registerIndividual(data);
      } else {
        await registrationService.registerCorporate(data);
      }
      
      // Success
      setSubmitStatus('success');
      
      // Reset form data
      if (membershipType === 'individual') {
        setIndividualData({
          name: '', contact: '', email: '', dateOfBirth: '', idNumber: '',
          county: '', subCounty: '', ward: '', interests: [], gender: '', 
          educationLevel: '', educationOther: ''
        });
      } else {
        setCorporateData({
          groupName: '', groupType: '', groupTypeOther: '', certificate: null, numberOfMembers: '',
          contactPersonName: '', contactPersonPosition: '', contactPersonPhone: '',
          contactPersonEmail: '', county: '', subCounty: '', ward: '', activities: '', interests: []
        });
      }
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
      
    } catch (error) {
      console.error('Registration error:', error);
      setSubmitStatus('error');
      setErrorMessage(error.message || 'Registration failed. Please try again.');
      
      // Reset error message after 8 seconds
      setTimeout(() => {
        setSubmitStatus(null);
        setErrorMessage('');
      }, 8000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-surface via-surface/95 to-primary/5">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Section Header */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-h2-responsive font-heading text-on-surface mb-6">
            Complete Your <span className="text-primary">Registration</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-2xl mx-auto">
            Fill out the form below to join our community. All fields marked with * are required.
          </p>
        </Motion.div>

        {/* Membership Type Selector */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-12"
        >
          <div className="bg-surface/80 backdrop-blur-sm border border-surface/20 rounded-3xl p-8 shadow-xl">
            <h3 className="text-h3-responsive font-heading text-on-surface mb-6 text-center">
              Select Membership Type
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <button
                type="button"
                onClick={() => setMembershipType('individual')}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                  membershipType === 'individual'
                    ? 'border-primary bg-primary/10 shadow-lg'
                    : 'border-surface/20 bg-surface/40 hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${
                    membershipType === 'individual' 
                      ? 'bg-primary text-surface' 
                      : 'bg-on-surface/10 text-on-surface/70'
                  }`}>
                    <User className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-heading text-on-surface">Individual Member</h4>
                    <p className="text-sm text-on-surface/70">Personal membership</p>
                  </div>
                  {membershipType === 'individual' && (
                    <CheckCircle className="w-6 h-6 text-primary ml-auto" />
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMembershipType('corporate')}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                  membershipType === 'corporate'
                    ? 'border-primary bg-primary/10 shadow-lg'
                    : 'border-surface/20 bg-surface/40 hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${
                    membershipType === 'corporate' 
                      ? 'bg-primary text-surface' 
                      : 'bg-on-surface/10 text-on-surface/70'
                  }`}>
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-heading text-on-surface">Corporate Member</h4>
                    <p className="text-sm text-on-surface/70">Organization membership</p>
                  </div>
                  {membershipType === 'corporate' && (
                    <CheckCircle className="w-6 h-6 text-primary ml-auto" />
                  )}
                </div>
              </button>
            </div>
          </div>
        </Motion.div>

        {/* Registration Form */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-surface/80 backdrop-blur-sm border border-surface/20 rounded-3xl p-8 lg:p-12 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {membershipType === 'individual' ? (
              <IndividualMemberForm 
                data={individualData}
                onChange={handleIndividualChange}
                counties={counties}
                countiesLoading={countiesLoading}
                educationLevels={educationLevels}
                interests={interests}
                individualSubCounties={individualSubCounties}
                individualSubCountiesLoading={individualSubCountiesLoading}
                individualWards={individualWards}
                individualWardsLoading={individualWardsLoading}
              />
            ) : (
              <CorporateMemberForm 
                data={corporateData}
                onChange={handleCorporateChange}
                counties={counties}
                countiesLoading={countiesLoading}
                groupTypes={groupTypes}
                interests={interests}
                corporateSubCounties={corporateSubCounties}
                corporateSubCountiesLoading={corporateSubCountiesLoading}
                corporateWards={corporateWards}
                corporateWardsLoading={corporateWardsLoading}
              />
            )}

            {/* Submit Button */}
            <Motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center pt-8"
            >
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary-gradient px-12 py-5 rounded-2xl font-heading font-bold text-surface hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-3 mx-auto disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-6 h-6 border-2 border-surface border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting Registration...</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="w-6 h-6" />
                    <span>Complete Registration</span>
                  </>
                )}
              </button>
              
              <p className="text-sm text-on-surface/60 mt-4">
                By registering, you agree to our Terms of Service and Privacy Policy
              </p>
            </Motion.div>

            {/* Success/Error Messages - Moved to bottom */}
            {submitStatus === 'success' && (
              <Motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-green-50 border border-green-200 rounded-2xl flex items-center space-x-3"
              >
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <h4 className="text-lg font-semibold text-green-800">Registration Successful!</h4>
                  <p className="text-green-700">Welcome to Chanuka Africa! We'll contact you soon with next steps.</p>
                </div>
              </Motion.div>
            )}

            {submitStatus === 'error' && (
              <Motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-red-50 border border-red-200 rounded-2xl flex items-center space-x-3"
              >
                <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-red-800">Registration Failed</h4>
                  <p className="text-red-700">{errorMessage || 'Please check your information and try again.'}</p>
                </div>
              </Motion.div>
            )}
          </form>
        </Motion.div>
      </div>
    </section>
  );
}

// Individual Member Form Component
function IndividualMemberForm({ data, onChange, counties, countiesLoading, educationLevels, interests, individualSubCounties, individualSubCountiesLoading, individualWards, individualWardsLoading }) {
  return (
    <Motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h3 className="text-h3-responsive font-heading text-on-surface mb-2">
          Individual Member Registration
        </h3>
        <p className="text-on-surface/70">Please provide your personal information</p>
      </div>

      {/* Personal Information */}
      <Motion.div variants={fadeInUp} className="space-y-6">
        <h4 className="text-lg font-heading text-on-surface border-b border-on-surface/20 pb-2">
          Personal Information
        </h4>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="individual-name" className="block text-sm font-semibold text-on-surface">
              Full Name *
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="text"
                id="individual-name"
                name="name"
                value={data.name}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="individual-contact" className="block text-sm font-semibold text-on-surface">
              Phone Number *
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="tel"
                id="individual-contact"
                name="contact"
                value={data.contact}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="e.g., +254712345678 (no spaces)"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="individual-email" className="block text-sm font-semibold text-on-surface">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="email"
                id="individual-email"
                name="email"
                value={data.email}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter your email address"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="individual-dob" className="block text-sm font-semibold text-on-surface">
              Date of Birth *
            </label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="date"
                id="individual-dob"
                name="dateOfBirth"
                value={data.dateOfBirth}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="individual-id" className="block text-sm font-semibold text-on-surface">
              National ID Number *
            </label>
            <div className="relative">
              <CreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="text"
                id="individual-id"
                name="idNumber"
                value={data.idNumber}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter your ID number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="individual-gender" className="block text-sm font-semibold text-on-surface">
              Gender *
            </label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <select
                id="individual-gender"
                name="gender"
                value={data.gender}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 appearance-none"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50 pointer-events-none" />
            </div>
          </div>
        </div>
      </Motion.div>

      {/* Location Information */}
      <Motion.div variants={fadeInUp} className="space-y-6">
        <h4 className="text-lg font-heading text-on-surface border-b border-on-surface/20 pb-2">
          Location Information
        </h4>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* County */}
          <div className="space-y-2">
            <label htmlFor="individual-county" className="block text-sm font-semibold text-on-surface">
              County *
            </label>
            <CountySelect
              id="individual-county"
              name="county"
              value={data.county}
              onChange={onChange}
              counties={counties}
              loading={countiesLoading}
              required
            />
          </div>

          {/* SubCounty */}
          <div className="space-y-2">
            <label htmlFor="individual-subcounty" className="block text-sm font-semibold text-on-surface">
              Sub County *
            </label>
            <select
              id="individual-subcounty"
              name="subCounty"
              value={data.subCounty}
              onChange={onChange}
              required
              disabled={!data.county || individualSubCountiesLoading}
              className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="">
                {!data.county ? 'Select county first' : individualSubCountiesLoading ? 'Loading...' : 'Select Sub County'}
              </option>
              {individualSubCounties.map(subcounty => (
                <option key={subcounty.id} value={subcounty.id}>
                  {subcounty.name}
                </option>
              ))}
            </select>
          </div>

          {/* Ward */}
          <div className="space-y-2">
            <label htmlFor="individual-ward" className="block text-sm font-semibold text-on-surface">
              Ward *
            </label>
            <select
              id="individual-ward"
              name="ward"
              value={data.ward}
              onChange={onChange}
              required
              disabled={!data.subCounty || individualWardsLoading}
              className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="">
                {!data.subCounty ? 'Select sub county first' : individualWardsLoading ? 'Loading...' : 'Select Ward'}
              </option>
              {individualWards.map(ward => (
                <option key={ward.id} value={ward.id}>
                  {ward.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Motion.div>

      {/* Education & Interests */}
      <Motion.div variants={fadeInUp} className="space-y-6">
        <h4 className="text-lg font-heading text-on-surface border-b border-on-surface/20 pb-2">
          Education & Interests
        </h4>
        
        <div className="space-y-2">
          <label htmlFor="individual-education" className="block text-sm font-semibold text-on-surface">
            Educational Background *
          </label>
          <div className="relative">
            <GraduationCap className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
            <select
              id="individual-education"
              name="educationLevel"
              value={data.educationLevel}
              onChange={onChange}
              required
              className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 appearance-none"
            >
              <option value="">Select Education Level</option>
              {educationLevels.map(level => (
                <option key={level.key} value={level.key}>{level.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50 pointer-events-none" />
          </div>
          
          {/* Conditional text input for "Other" education level */}
          {data.educationLevel === 'other' && (
            <div className="mt-3">
              <label htmlFor="individual-education-other" className="block text-sm font-semibold text-on-surface mb-2">
                Please specify your education level *
              </label>
              <input
                type="text"
                id="individual-education-other"
                name="educationOther"
                value={data.educationOther}
                onChange={onChange}
                required
                className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter your education level"
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-on-surface">
            Areas of Interest * (Select all that apply)
          </label>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {interests.map(interest => (
              <label key={interest.key} className="flex items-center space-x-3 p-3 bg-on-surface/5 rounded-lg hover:bg-on-surface/10 transition-colors duration-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="interests"
                  value={interest.key}
                  checked={data.interests.includes(interest.key)}
                  onChange={onChange}
                  className="w-4 h-4 text-primary bg-surface border-on-surface/20 rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-on-surface">{interest.label}</span>
              </label>
            ))}
          </div>
        </div>
      </Motion.div>
    </Motion.div>
  );
}

// Corporate Member Form Component
function CorporateMemberForm({ data, onChange, counties, countiesLoading, groupTypes, interests, corporateSubCounties, corporateSubCountiesLoading, corporateWards, corporateWardsLoading }) {
  return (
    <Motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h3 className="text-h3-responsive font-heading text-on-surface mb-2">
          Corporate Member Registration
        </h3>
        <p className="text-on-surface/70">Please provide your organization information</p>
      </div>

      {/* Organization Information */}
      <Motion.div variants={fadeInUp} className="space-y-6">
        <h4 className="text-lg font-heading text-on-surface border-b border-on-surface/20 pb-2">
          Organization Information
        </h4>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Name of Group/Organization *
            </label>
            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="text"
                name="groupName"
                value={data.groupName}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter organization name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Type of Group *
            </label>
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <select
                name="groupType"
                value={data.groupType}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 appearance-none"
              >
                <option value="">Select Group Type</option>
                {groupTypes.map(type => (
                  <option key={type.key} value={type.key}>{type.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50 pointer-events-none" />
            </div>
            
            {/* Conditional text input for "Other" group type */}
            {data.groupType === 'other' && (
              <div className="mt-3">
                <label htmlFor="corporate-group-type-other" className="block text-sm font-semibold text-on-surface mb-2">
                  Please specify your group type *
                </label>
                <input
                  type="text"
                  id="corporate-group-type-other"
                  name="groupTypeOther"
                  value={data.groupTypeOther}
                  onChange={onChange}
                  required
                  className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  placeholder="Enter your group/organization type"
                />
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Upload Certificate *
            </label>
            <div className="relative">
              <Upload className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="file"
                name="certificate"
                onChange={onChange}
                required
                accept=".pdf,.jpg,.jpeg,.png"
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-surface hover:file:bg-primary/90"
              />
            </div>
            <p className="text-xs text-on-surface/60">Upload registration certificate (PDF, JPG, PNG - Max 5MB)</p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Number of Members *
            </label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="number"
                name="numberOfMembers"
                value={data.numberOfMembers}
                onChange={onChange}
                required
                min="1"
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter number of members"
              />
            </div>
          </div>
        </div>
      </Motion.div>

      {/* Contact Person Information */}
      <Motion.div variants={fadeInUp} className="space-y-6">
        <h4 className="text-lg font-heading text-on-surface border-b border-on-surface/20 pb-2">
          Contact Person Information
        </h4>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Contact Person Name *
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="text"
                name="contactPersonName"
                value={data.contactPersonName}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter contact person name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Position *
            </label>
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="text"
                name="contactPersonPosition"
                value={data.contactPersonPosition}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="e.g., Chairman, Secretary, Director"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Phone Number *
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="tel"
                name="contactPersonPhone"
                value={data.contactPersonPhone}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="e.g., +254712345678 (no spaces)"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-on-surface">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
              <input
                type="email"
                name="contactPersonEmail"
                value={data.contactPersonEmail}
                onChange={onChange}
                required
                className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                placeholder="Enter email address"
              />
            </div>
          </div>
        </div>
      </Motion.div>

      {/* Location Information */}
      <Motion.div variants={fadeInUp} className="space-y-6">
        <h4 className="text-lg font-heading text-on-surface border-b border-on-surface/20 pb-2">
          Domicile Area
        </h4>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* County */}
          <div className="space-y-2">
            <label htmlFor="corporate-county" className="block text-sm font-semibold text-on-surface">
              County *
            </label>
            <CountySelect
              id="corporate-county"
              name="county"
              value={data.county}
              onChange={onChange}
              counties={counties}
              loading={countiesLoading}
              required
            />
          </div>

          {/* SubCounty */}
          <div className="space-y-2">
            <label htmlFor="corporate-subcounty" className="block text-sm font-semibold text-on-surface">
              Sub County *
            </label>
            <select
              id="corporate-subcounty"
              name="subCounty"
              value={data.subCounty}
              onChange={onChange}
              required
              disabled={!data.county || corporateSubCountiesLoading}
              className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="">
                {!data.county ? 'Select county first' : corporateSubCountiesLoading ? 'Loading...' : 'Select Sub County'}
              </option>
              {corporateSubCounties.map(subcounty => (
                <option key={subcounty.id} value={subcounty.id}>
                  {subcounty.name}
                </option>
              ))}
            </select>
          </div>

          {/* Ward */}
          <div className="space-y-2">
            <label htmlFor="corporate-ward" className="block text-sm font-semibold text-on-surface">
              Ward *
            </label>
            <select
              id="corporate-ward"
              name="ward"
              value={data.ward}
              onChange={onChange}
              required
              disabled={!data.subCounty || corporateWardsLoading}
              className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="">
                {!data.subCounty ? 'Select sub county first' : corporateWardsLoading ? 'Loading...' : 'Select Ward'}
              </option>
              {corporateWards.map(ward => (
                <option key={ward.id} value={ward.id}>
                  {ward.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Motion.div>

      {/* Activities & Interests */}
      <Motion.div variants={fadeInUp} className="space-y-6">
        <h4 className="text-lg font-heading text-on-surface border-b border-on-surface/20 pb-2">
          Activities & Interests
        </h4>
        
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-on-surface">
            Organization Activities *
          </label>
          <div className="relative">
            <FileText className="absolute left-4 top-4 w-5 h-5 text-on-surface/50" />
            <textarea
              name="activities"
              value={data.activities}
              onChange={onChange}
              required
              rows={4}
              className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
              placeholder="Describe your organization's main activities and objectives..."
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-on-surface">
            Areas of Interest * (Select all that apply)
          </label>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {interests.map(interest => (
              <label key={interest.key} className="flex items-center space-x-3 p-3 bg-on-surface/5 rounded-lg hover:bg-on-surface/10 transition-colors duration-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="interests"
                  value={interest.key}
                  checked={data.interests.includes(interest.key)}
                  onChange={onChange}
                  className="w-4 h-4 text-primary bg-surface border-on-surface/20 rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-on-surface">{interest.label}</span>
              </label>
            ))}
          </div>
        </div>
      </Motion.div>
    </Motion.div>
  );
}