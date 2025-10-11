// types/task.ts
import { Shipment } from '../shipments/types'




// export interface TaskBase {
//   _id?: string;
//   title: string;
//   description: string;
//   status: 'Open' | 'In Progress' | 'Completed' | 'Rejected';
//   priority: 'p1' | 'p2' | 'p3';
//   assignedTo: {
//     _id: string;
//     name: string;
//     avatar?: string;
//     email?: string;
//   };
//   assignedBy: {
//     _id: string;
//     name: string;
//     avatar?: string;
//     department?: string;
//     email?: string;
//   };
//   reference1?: string;
//   reference2?: string;
//   type?: string;
//   createdAt: string;
//   dueDate?: string;
//   orderNumber?: string;
//   supplier?: string;
//   purchaseOrder?: string;
//   buyer?: {
//     name: string;
//     department: string;
//   };
//   updatedAt?: string;
//   __v?: number;
// }

export interface TaskBase {
  _id: string;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Completed' | 'Rejected';
  priority: 'p1' | 'p2' | 'p3';
  // For API responses (GET)
  assignedTo: {
    _id: string;
    name: string;
    avatar?: string;
    email?: string;
  };
  assignedBy: {
    _id: string;
    name: string;
    avatar?: string;
    department?: string;
    email?: string;
  };
  // For API requests (POST/PUT)
  assignedToId?: string; // For creating/updating tasks
  assignedById?: string; // For creating/updating tasks
  reference1?: string;
  reference2?: string;
  type?: string;
  createdAt: string;
  dueDate?: string;
  orderNumber?: string;
  supplier?: string;
  purchaseOrder?: string;
  buyer?: {
    name: string;
    department: string;
  };
  updatedAt?: string;
  __v?: number;
}

export interface TaskSummary extends TaskBase {
  relatedOrder: string;
  countryCode?: string; 
}

export interface TaskDetail extends TaskBase {
  relatedOrder: Order;
  relatedShipment?: string | Shipment; // Union type for string or object
}


export interface Order {
  _id: string;
  orderType: string;
  lines: {
    item: {
      name: string;
      supplierItemNumber: string;
    };
    deliverySchedule: {
      date: string;
      quantity: number;
    }[];
    prices: {
      grossPrice: number;
      discountPercentage: number;
      netPrice: number;
      priceInTransactionCurrency: {
        value: number;
      };
    };
  }[];
  createdBy?: string;
  buyerCompany?: string;
  supplierCompany?: string;
  supplierId?: string;
  purchaseOrderNumber?: string;
  status?: string;
  logisticalStatus?: string;
}

export interface Task {
  _id?: string;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Completed' | 'Rejected';
  priority: 'p1' | 'p2' | 'p3';
  assignedTo: {
    _id: string;
    name: string;
    avatar?: string;
    email?: string;
  };
  assignedBy: {
    _id: string;
    name: string;
    avatar?: string;
    department?: string;
    email?: string;
  };
  relatedOrder?: string | Order; // Union type for string or object
  relatedShipment?: string | Shipment; // Union type for string or object
  reference1?: string;
  reference2?: string;
  type?: string;
  createdAt: string;
  dueDate?: string;
  orderNumber?: string;
  supplier?: string;
  purchaseOrder?: string;
  buyer?: {
    name: string;
    department: string;
  };
  updatedAt?: string;
  __v?: number;
}