export interface User {
  _id: string;
  name: string;
  role: string;
  email?: string; 
}

export interface Company {
  _id: string;
  name: string;
  email?: string;
  country?: string;
  state?: string;
  city?: string;
  postalCode?: string;
  address?: string;
  phone?: string;
  website?: string;
  users?: User[]; 
}