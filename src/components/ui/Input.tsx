// src/ui/Input.tsx
import React from 'react';

interface InputProps {
  label: string;
  placeholder: string;
}

const Input: React.FC<InputProps> = ({ label, placeholder }) => {
  return (
    <div>
      <label className="block text-blue-900  lg:text-lg lg:font-medium mb-1">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
};

export default Input;
