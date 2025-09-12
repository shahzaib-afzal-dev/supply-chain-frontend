export interface User {
  _id: string;
  name: string;
  role: string; // e.g., 'supplier'
  email?: string; // Add other fields if needed
}

export interface Company {
  _id: string;
  name: string;
  email?: string;
  address?: string;
  phone?: string;
  website?: string;
  users?: User[]; // Add users array
}