// // src/ui/Input.tsx
// import React from 'react';

// interface InputProps {
//   label: string;
//   placeholder: string;
// }

// const Input: React.FC<InputProps> = ({ label, placeholder }) => {
//   return (
//     <div>
//       <label className="block text-[#012F53]  lg:text-base lg:font-medium mb-1">{label}</label>
//       <input
//         type="text"
//         placeholder={placeholder}
//         className="w-full p-3 border border-gray-300 rounded-[15px] focus:ring-2 focus:ring-blue-400"
//       />
//     </div>
//   );
// };

// export default Input;





import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div>
      <label className="block text-[#012F53] lg:text-base lg:font-medium mb-1">
        {label}
      </label>
      <input
        {...props} // includes value, onChange, placeholder, type, etc.
        className="w-full p-3 border border-gray-300 rounded-[15px] focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
};

export default Input;
