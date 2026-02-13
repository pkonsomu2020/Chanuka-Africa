import React from 'react';
import { MapPin, ChevronDown } from 'lucide-react';

const CountySelect = ({ 
  name, 
  value, 
  onChange, 
  counties, 
  loading, 
  required = false, 
  className = "",
  id 
}) => {
  return (
    <div className="relative">
      <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={loading}
        className={`w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 appearance-none disabled:opacity-50 ${className}`}
      >
        <option value="">{loading ? 'Loading counties...' : 'Select County'}</option>
        {counties.map(county => {
          // Handle both object and string formats
          const countyId = county.id || county;
          const countyName = county.name || county;
          
          return (
            <option key={countyId} value={countyId}>
              {countyName}
            </option>
          );
        })}
      </select>
      <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50 pointer-events-none" />
    </div>
  );
};

export default CountySelect;