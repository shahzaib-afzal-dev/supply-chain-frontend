/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { createContext, useContext, useState, type ReactNode } from 'react';
import { Shipment } from '@/store/modules/shipments/types';

export interface ShipmentFilterState {
  searchKeyword: string;
  status: '' | 'pending' | 'in_transit' | 'delivered' | 'cancelled';
  carrier: string;
  reference1: string;
  reference2: string;
  containerNr: string;
  blNumber: string;
  etaSender: string;
  etaRecipient: string;
  podSender: string;
  podRecipient: string;
  transportType: '' | 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road';
  country: string;
  page: string;
  perPage: string;
  activeFilters: Array<{ id: string; name: string }>;
  columns: Array<{ id: string; name: string; visible: boolean }>;
}

interface ShipmentFilterContextType {
  filterState: ShipmentFilterState;
  updateFilter: (key: keyof ShipmentFilterState, value: any) => void;
  filteredShipments: Shipment[];
  setShipments: (shipments: Shipment[]) => void;
  clearAdvancedFilters: () => void;
  addShipment: (shipment: Shipment) => void;
}

const ShipmentFilterContext = createContext<ShipmentFilterContextType | undefined>(undefined);

const advancedKeys = [
  'status',
  'carrier',
  'reference1',
  'reference2',
  'containerNr',
  'blNumber',
  'etaSender',
  'etaRecipient',
  'podSender',
  'podRecipient'
];

const initialFilterState: ShipmentFilterState = {
  searchKeyword: '',
  status: '',
  carrier: '',
  reference1: '',
  reference2: '',
  containerNr: '',
  blNumber: '',
  etaSender: '',
  etaRecipient: '',
  podSender: '',
  podRecipient: '',
  transportType: 'all',
  country: 'all',
  page: '1',
  perPage: '100',
  activeFilters: [
    { id: 'SHIPMENTNUMBER', name: 'Shipment Number' },
    { id: 'STATUS', name: 'Status' },
    { id: 'CARRIER', name: 'Carrier' }
  ],
  columns: [
    { id: 'SHIPMENTNUMBER', name: 'Shipment Number', visible: true },
    { id: 'REFERENCE1', name: 'Reference 1', visible: true },
    { id: 'REFERENCE2', name: 'Reference 2', visible: true },
    { id: 'CONTAINER', name: 'Container Nr', visible: true },
    { id: 'BLNUMBER', name: 'BL Number', visible: true },
    { id: 'STATUS', name: 'Status', visible: true },
    { id: 'ETD', name: 'ETD/POL', visible: true },
    { id: 'RECIPIENT', name: 'Recipient', visible: true },
    { id: 'CARRIER', name: 'Carrier', visible: true }
  ]
};

export function ShipmentFilterProvider({ children }: { children: ReactNode }) {
  const [filterState, setFilterState] = useState<ShipmentFilterState>(initialFilterState);
  const [shipments, setShipmentsState] = useState<Shipment[]>([]);

  const updateFilter = (key: keyof ShipmentFilterState, value: any) => {
    setFilterState(prev => {
      const newState = { ...prev, [key]: value };
      
      // Update active filters for advanced filters
      if (advancedKeys.includes(key)) {
        const newActive = [...prev.activeFilters.filter(f => !advancedKeys.includes(f.id.toLowerCase()))];
        if (value) {
          newActive.push({ 
            id: key.toUpperCase(), 
            name: `${key.toUpperCase()}: ${value}` 
          });
        }
        newState.activeFilters = newActive;
      }
      
      return newState;
    });
  };

  const setShipments = (newShipments: Shipment[]) => {
    setShipmentsState(newShipments);
  };

  const addShipment = (shipment: Shipment) => {
    setShipmentsState(prev => [...prev, { ...shipment, _id: Date.now().toString() }]);
  };

  const clearAdvancedFilters = () => {
    setFilterState(prev => ({
      ...prev,
      status: '',
      carrier: '',
      reference1: '',
      reference2: '',
      containerNr: '',
      blNumber: '',
      etaSender: '',
      etaRecipient: '',
      podSender: '',
      podRecipient: '',
      activeFilters: prev.activeFilters.filter(f => !advancedKeys.includes(f.id.toLowerCase()))
    }));
  };

  const filteredShipments = shipments.filter(shipment => {
    // Search filter
    if (filterState.searchKeyword) {
      const keyword = filterState.searchKeyword.toLowerCase();
      const searchableText = [
        shipment.shipmentNumber,
        shipment.status,
        shipment.carrier,
        shipment.departureFrom,
        shipment.finalDestination,
        shipment.process,
        shipment.blNumber,
        ...shipment.items.map(item => item.description)
      ].filter(Boolean).join(' ').toLowerCase();

      if (!searchableText.includes(keyword)) return false;
    }

    // Status filter
    if (filterState.status && shipment.status?.toLowerCase() !== filterState.status.toLowerCase().replace('_', ' ')) {
      return false;
    }

    // Carrier filter
    if (filterState.carrier && shipment.carrier?.toLowerCase() !== filterState.carrier.toLowerCase()) {
      return false;
    }

    if (filterState.country && filterState.country !== 'all') {
  // Normalize to uppercase for comparison (assuming data uses 'US', filter uses 'us')
  const selectedCode = filterState.country.toUpperCase();
  const shipmentCountryCode = shipment.finalDestination?.toUpperCase() || '';  // Adjust field if not finalDestination (e.g., if it's an object with countryCodeIso2)
  if (shipmentCountryCode !== selectedCode) {
    return false;
  }
}

    // BL Number filter
    if (filterState.blNumber && shipment.blNumber?.toLowerCase() !== filterState.blNumber.toLowerCase()) {
      return false;
    }

    // Transport type filter
    if (filterState.transportType && filterState.transportType !== 'all') {
      if (shipment.type?.toLowerCase() !== filterState.transportType.toLowerCase()) {
        return false;
      }
    }

    // Reference1 filter (assuming reference1 is a custom field or part of shipment data)
    if (filterState.reference1 && !shipment.shipmentNumber?.toLowerCase().includes(filterState.reference1.toLowerCase())) {
      return false;
    }

    // Reference2 filter (assuming reference2 is a custom field or part of shipment data)
    if (filterState.reference2 && !shipment.shipmentNumber?.toLowerCase().includes(filterState.reference2.toLowerCase())) {
      return false;
    }

    // ContainerNr filter (assuming containerNr is a custom field or part of shipment data)
    if (filterState.containerNr && !shipment.shipmentNumber?.toLowerCase().includes(filterState.containerNr.toLowerCase())) {
      return false;
    }

    // ETA Sender/Recipient filters (assuming departureFrom and finalDestination are related)
    if (filterState.etaSender && shipment.departureFrom?.toLowerCase() !== filterState.etaSender.toLowerCase()) {
      return false;
    }
    if (filterState.etaRecipient && shipment.finalDestination?.toLowerCase() !== filterState.etaRecipient.toLowerCase()) {
      return false;
    }

    // POD Sender/Recipient filters (assuming departureFrom and finalDestination are related)
    if (filterState.podSender && shipment.departureFrom?.toLowerCase() !== filterState.podSender.toLowerCase()) {
      return false;
    }
    if (filterState.podRecipient && shipment.finalDestination?.toLowerCase() !== filterState.podRecipient.toLowerCase()) {
      return false;
    }

    return true;
  });

  return (
    <ShipmentFilterContext.Provider
      value={{
        filterState,
        updateFilter,
        filteredShipments,
        setShipments,
        clearAdvancedFilters,
        addShipment
      }}
    >
      {children}
    </ShipmentFilterContext.Provider>
  );
}

export function useShipmentFilter() {
  const context = useContext(ShipmentFilterContext);
  if (context === undefined) {
    throw new Error('useShipmentFilter must be used within a ShipmentFilterProvider');
  }
  return context;
}