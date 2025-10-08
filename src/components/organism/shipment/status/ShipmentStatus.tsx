'use client'

import type React from 'react'

import { useState, useRef, useEffect, useCallback } from 'react'
import {
  Search,
  Flag,
  ChevronsDown,
  Edit,
  ArrowRightLeft,
  X,
  Check
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  // DialogFooter
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { updateShipmentAsync } from '@/store/modules/shipments/thunks';
import { UpdateShipmentPayload } from '@/store/modules/shipments/types';
import { toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getShipmentsAsync } from '@/store/modules/shipments/thunks';
import { selectShipments, selectShipmentsLoading, selectShipmentsError } from '@/store/modules/shipments/selectors'; 
import { Shipment } from '@/store/modules/shipments/types';
import { getCountries } from '@/utils/locationData';


export interface ShipmentItem {
  _id: string;
  referenceNumber: string
  description: string
  product: string
  BrandBrandCountry: string
  ProductionStage: string
  ApprovalPending: string
  ProductionOnTimeDelayed: string
  expectedProduction: string  
  ReasonDelay: string
  Marketingpictures: string
  sampleDispatchReport: string
  inspectionReport: string  
  cargoType: string
  CBM: string
  googledriveproduction: string
  googledrivedocument: string
  seaFreight: string
  deposit: string
  balancevalue: string
  originalValue: string
  PaymentTerm: string
  MaturityDate: string
  paymentReceived: string  
  etd: string
  eta: string
  dayseta: string
  transitTime: string
  departurePort: string
  destinationport: string
  TrackingLink: string
  ShippingLineCarrier: string
  TelexArranged: string
  ContainerNumber: string
  BLNumber: string
  Vessel: string
  UpdatedinERP: string
  Scheduledfordelivery: string
  Deliveredforstorage: string
  DeliveredorHandedoverFinalDestination: string
  Deliveryschedulefinaldestinationdatetime: string
  Deliveryschedulestorageifapplydatetime: string
  Packingslipmade: string
  DestinationPaymentReceived: string
  invoiceNR: string
  bcprocessed: string
}





export default function ShipmentStatus() {

  const dispatch = useAppDispatch();
  const shipments = useAppSelector(selectShipments); // Array of Shipment[]
  const loading = useAppSelector(selectShipmentsLoading);
  const error = useAppSelector(selectShipmentsError);

const [transitData, setTransitData] = useState<ShipmentItem[]>([]);
const [productionData, setProductionData] = useState<ShipmentItem[]>([]);
const [closedData, setClosedData] = useState<ShipmentItem[]>([]);

const [searchQuery, setSearchQuery] = useState('');
const [category, setCategory] = useState('all');
const [filterStatus, setFilterStatus] = useState('all');
const [country, setCountry] = useState('all'); 
const [availableCountries, setAvailableCountries] = useState<{ id: string; name: string }[]>([]);


const [filteredShipments, setFilteredShipments] = useState<Shipment[]>([]);



const applyFilters = useCallback(() => {
  if (shipments && shipments.length > 0) {
    let temp = [...shipments];

    // Search filter
    if (searchQuery) {
      temp = temp.filter(s =>
        (s.items?.[0]?.description?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
        (s.purchaseOrder?.description?.toLowerCase() || '').includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (category !== 'all') {
      temp = temp.filter(s =>
        (s.items?.[0]?.description?.toLowerCase() || '').includes(category.toLowerCase())
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      let statusMap: string[] = [];
      if (filterStatus === 'production') statusMap = ['pending'];
      else if (filterStatus === 'transit') statusMap = ['in transit'];
      else if (filterStatus === 'closed') statusMap = ['delivered', 'cancelled'];
      temp = temp.filter(s => statusMap.includes(s.status.toLowerCase()));
    }

    // Country filter
    if (country !== 'all') {
      const selectedCountry = availableCountries.find(c => c.id === country);
      const fullCountry = selectedCountry ? selectedCountry.name : country;
      temp = temp.filter(s =>
        (s.brandCountry?.toLowerCase() || '').includes(fullCountry.toLowerCase()) ||
        (s.finalDestination?.toLowerCase() || '').includes(fullCountry.toLowerCase())
      );
    }

    console.log('Filtered shipments:', temp);
    setFilteredShipments(temp);
  }
}, [shipments, searchQuery, category, filterStatus, country, availableCountries, setFilteredShipments]);


    // Fetch and categorize shipments
  useEffect(() => {
    dispatch(getShipmentsAsync({ page: 1, limit: 100 })); // Fetch all/recent; adjust params as needed (e.g., add status filter if backend supports)
  }, [dispatch]);


  useEffect(() => {
  if (shipments && shipments.length > 0) {
    applyFilters(); // Apply initial (no filters) or current filters
  }
}, [shipments, applyFilters]);

  // Map Shipment to ShipmentItem (reuse/adapt from ShipmentDetailsPage)
  const mapShipmentToItem = (shipment: Shipment): ShipmentItem => {
    const etaDateStr = shipment.eta || shipment.scheduledDeliveryDate;
    const etdDateStr = shipment.etd || shipment.dispatchedAt;
    const etaDate = etaDateStr ? new Date(etaDateStr) : null;
    const etdDate = etdDateStr ? new Date(etdDateStr) : null;

    const daysEta = etaDate && !isNaN(etaDate.getTime())
      ? Math.floor((etaDate.getTime() - Date.now()) / (1000 * 3600 * 24)).toString()
      : 'N/A';

    const transitTimeCalc = etaDate && etdDate && !isNaN(etaDate.getTime()) && !isNaN(etdDate.getTime())
      ? Math.floor((etaDate.getTime() - etdDate.getTime()) / (1000 * 3600 * 24)).toString()
      : 'N/A';

    return {
      _id: shipment._id,
      referenceNumber: shipment.shipmentNumber || shipment.purchaseOrder?.purchaseOrderNumber || 'N/A', 
      description: shipment.purchaseOrder?.description || 'N/A',
      product: shipment.items?.[0]?.description || 'N/A',
      BrandBrandCountry: `${shipment.brand || 'N/A'} ${shipment.brandCountry || 'N/A'}`,
      ProductionStage: shipment.productionStage || 'N/A',
      ApprovalPending: shipment.approvalPending || 'N/A',
      ProductionOnTimeDelayed: shipment.productionDelayed || shipment.productionOnTime || 'N/A',
      expectedProduction: shipment.expectedProductionReadyDate ? new Date(shipment.expectedProductionReadyDate).toLocaleDateString('en-GB') : 'N/A', // dd-mm-yyyy
      ReasonDelay: shipment.reasonDelay || 'N/A',
      Marketingpictures: shipment.marketingPictures && shipment.marketingPictures.length > 0 ? 'Available' : 'N/A',
      sampleDispatchReport: shipment.samplesDispatchReport || 'N/A',
      inspectionReport: `${shipment.inspectionReport || ''} ${shipment.cbmSheet || ''}`.trim() || 'N/A',
      cargoType: shipment.type || 'N/A',
      CBM: shipment.cbm?.toString() || 'N/A',
      googledriveproduction: shipment.googleDriveLinkETDProduction || 'N/A',
      googledrivedocument: shipment.googleDriveLinkDocuments || 'N/A',
      seaFreight: shipment.seaFreight?.toString() || 'N/A',
      deposit: shipment.deposit?.toString() || 'N/A',
      balancevalue: shipment.balanceValue?.toString() || 'N/A',
      originalValue: shipment.originalValue?.toString() || 'N/A',
      PaymentTerm: shipment.paymentTerm || 'N/A',
      MaturityDate: shipment.maturityDate ? new Date(shipment.maturityDate).toLocaleDateString('en-GB') : 'N/A',
      paymentReceived: shipment.paymentReceived || (shipment.destinationPaymentReceived ? 'Received' : 'Not Received'),
      etd: etdDate ? etdDate.toLocaleDateString('en-GB') : 'N/A',
      eta: etaDate ? etaDate.toLocaleDateString('en-GB') : 'N/A',
      dayseta: shipment.daysETA?.toString() || daysEta,
      transitTime: shipment.transitTime?.toString() || transitTimeCalc,
      departurePort: shipment.departurePort || shipment.departureFrom || 'N/A',
      destinationport: shipment.destinationPort || shipment.finalDestination || 'N/A',
      TrackingLink: shipment.trackingLink || 'N/A',
      ShippingLineCarrier: shipment.shippingLine || shipment.carrier || 'N/A',
      TelexArranged: shipment.telexArranged ? 'ARRANGED' : 'NOT ARRANGED',
      ContainerNumber: shipment.containerNumber || 'N/A',
      BLNumber: shipment.blNumber || 'N/A',
      Vessel: shipment.vessel || 'N/A',
      UpdatedinERP: shipment.updatedInERP ? 'Yes' : 'No',
      Scheduledfordelivery: shipment.scheduledForDelivery ? 'Yes' : 'No',
      Deliveredforstorage: shipment.deliveredForStorage ? 'Yes' : 'No',
      DeliveredorHandedoverFinalDestination: shipment.deliveredOrHandedOverFinalDestination ? 'Yes' : 'No',
      Deliveryschedulefinaldestinationdatetime: shipment.deliveryScheduleFinalDestinationDate 
        ? `${new Date(shipment.deliveryScheduleFinalDestinationDate).toLocaleString('en-GB')} ${shipment.deliveryScheduleFinalDestinationTime || ''}` 
        : 'N/A',
      Deliveryschedulestorageifapplydatetime: shipment.deliveryScheduleStorageDate 
        ? `${new Date(shipment.deliveryScheduleStorageDate).toLocaleString('en-GB')} ${shipment.deliveryScheduleStorageTime || ''}` 
        : 'N/A',
      Packingslipmade: shipment.packingslipMade ? 'Yes' : 'No',
      DestinationPaymentReceived: shipment.destinationPaymentReceived ? 'Received' : 'Not Received',
      invoiceNR: shipment.invoiceNumber || 'N/A',
      bcprocessed: shipment.bcProcessed ? 'Yes' : 'No',
    };
  };

// Old (filters after mapping, on ProductionStage):
// useEffect(() => {
//   if (shipments && shipments.length > 0) {
//     let temp = [...shipments];

//     // Search filter (searches in product description or shipment description - adjust fields as needed)
//     if (searchQuery) {
//       temp = temp.filter(s =>
//         (s.items?.[0]?.description?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
//         (s.purchaseOrder?.description?.toLowerCase() || '').includes(searchQuery.toLowerCase())
//       );
//     }

//     // Category filter (assuming categories like 'electronics' map to product or description - adjust logic if you have a category field)
//     if (category !== 'all') {
//       temp = temp.filter(s =>
//         (s.items?.[0]?.description?.toLowerCase() || '').includes(category.toLowerCase())  // Example: filter if product mentions the category
//       );
//     }

//     // Status filter (maps to shipment.status)
//     if (filterStatus !== 'all') {
//       let statusMap: string[] = [];
//       if (filterStatus === 'production') statusMap = ['pending'];
//       else if (filterStatus === 'transit') statusMap = ['in_transit'];
//       else if (filterStatus === 'closed') statusMap = ['delivered', 'cancelled'];
//       temp = temp.filter(s => statusMap.includes(s.status));
//     }

//     // Country filter (assuming it filters on brandCountry or finalDestination - adjust as needed)
//     if (country !== 'all') {  // Add 'all' option to your Country Select if needed
//       const countryMap: { [key: string]: string } = {
//         'us': 'United States',
//         'uk': 'United Kingdom',
//         // Add more mappings if needed
//       };
//       const fullCountry = countryMap[country] || country;
//       temp = temp.filter(s =>
//         (s.brandCountry?.toLowerCase() || '').includes(fullCountry.toLowerCase()) ||
//         (s.finalDestination?.toLowerCase() || '').includes(fullCountry.toLowerCase())
//       );
//     }

//     setFilteredShipments(temp);
//   }
// }, [shipments, searchQuery, category, filterStatus, country]);



useEffect(() => {
  if (shipments && shipments.length > 0) {
    applyFilters();
  }
}, [shipments, applyFilters]);

// New (filters on shipment.status before mapping—more accurate & efficient):
useEffect(() => {
  if (filteredShipments.length > 0) {
    const productionShipments = filteredShipments.filter(s => s.status.toLowerCase() === 'pending');
    const transitShipments = filteredShipments.filter(s => s.status.toLowerCase() === 'in transit');
    const closedShipments = filteredShipments.filter(s => ['delivered', 'cancelled'].includes(s.status.toLowerCase()));

    setProductionData(productionShipments.map(mapShipmentToItem));
    setTransitData(transitShipments.map(mapShipmentToItem));
    setClosedData(closedShipments.map(mapShipmentToItem));
  } else {
    setProductionData([]);
    setTransitData([]);
    setClosedData([]);
  }
}, [filteredShipments]);


useEffect(() => {
  const countries = getCountries();
  setAvailableCountries(countries);
}, []);

  if (loading) {
    return <div className='mx-auto w-full p-4'>Loading shipments...</div>; 
  }

if (error) {
  return (
    <div className='mx-auto w-full p-4 text-red-500'>
      Error loading shipments: {error}.{' '}
      <Button onClick={() => dispatch(getShipmentsAsync({ page: 1, limit: 100 }))}>Retry</Button>
    </div>
  );
}




  return (
    <div className='mx-auto w-full p-4'>
      <h1 className='mb-4 text-xl font-bold text-blue-900'>Shipment Status</h1>
      <div className='sideBar rounded-3xl px-4 py-4 min-[640px]:px-6 min-[640px]:py-5 lg:px-8 lg:py-6'>
        <div className='element min-[640px]:scrollable-non-mobile flex flex-col gap-3 overflow-scroll sm:items-center sm:justify-between min-[640px]:flex-row'>
          <div className='flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row min-[640px]:gap-2'>
            <div className='flex-1 space-y-2'>
              <div className='text-sm font-medium text-white'>
                What Are You Looking For?
              </div>
              <div className='relative'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500' />
                <input
  placeholder='Search For Category'
  className='h-10 w-full rounded-3xl bg-white py-2 pl-10 pr-4 text-sm sm:flex-1 min-[640px]:min-w-[360px]'
  value={searchQuery}
  onChange={e => setSearchQuery(e.target.value)}
/>
              </div>
            </div>
            <div className='space-y-2'>
              <div className='text-sm font-medium text-white'>Category</div>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[160px]'>
                  <SelectValue placeholder='All' />
                </SelectTrigger>
                <SelectContent className=''>
                  <SelectItem value='all'>All</SelectItem>
                  <SelectItem value='electronics'>Electronics</SelectItem>
                  <SelectItem value='clothing'>Clothing</SelectItem>
                  <SelectItem value='books'>Books</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <div className='text-sm font-medium text-white'>Status</div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[160px]'>
                  <SelectValue placeholder='All' />
                </SelectTrigger>
                <SelectContent className=''>
                  <SelectItem value='all'>All</SelectItem>
                  <SelectItem value='transit'>Transit</SelectItem>
                  <SelectItem value='production'>Under Production</SelectItem>
                  <SelectItem value='closed'>Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <div className='text-sm font-medium text-white'>Country</div>
              <div className='flex gap-2'>
                <Select value={country} onValueChange={setCountry}>
                 <SelectTrigger className='h-10 w-full rounded-3xl bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[160px]'>
  <SelectValue placeholder="Select Country" />
</SelectTrigger>
                  
              <SelectContent>
  <SelectItem value='all'>All</SelectItem>
  {availableCountries.map((countryItem) => (
    <SelectItem key={countryItem.id} value={countryItem.id}>
      <div className='flex items-center gap-2'>
        <Flag className='h-5 w-5 rounded-sm object-cover' />
        {countryItem.name}
      </div>
    </SelectItem>
  ))}
</SelectContent>
                </Select>
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-white'>
                  <ChevronsDown className='h-5 w-5 text-gray-500' />
                </div>
              </div>
            </div>
          </div>
          <div className='flex items-end pt-8 sm:ml-auto sm:w-[240px] sm:pl-10 min-[640px]:flex-shrink-0'>
            <Button className='h-10 w-full rounded-full bg-slate-500 bg-opacity-50 px-6 text-sm font-medium text-white hover:bg-opacity-40 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-full min-[640px]:min-w-[100px]'
            
            onClick={applyFilters}
            >
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className='space-y-6'>
        <ShipmentSection
          title='Transit'
          items={transitData}
          onUpdateItems={updatedItems => setTransitData(updatedItems)}
        />
        <ShipmentSection
          title='Under production (not shipped yet)'
          items={productionData}
          onUpdateItems={updatedItems => setProductionData(updatedItems)}
        />
        <ShipmentSection
          title='Closed'
          items={closedData}
          onUpdateItems={updatedItems => setClosedData(updatedItems)}
        />
      </div>
    </div>
  )
}

export function ShipmentSection({
  title,
  items,
  onUpdateItems
}: {
  title: string
  items: ShipmentItem[]
  onUpdateItems: (items: ShipmentItem[]) => void
}) {
  const [editingCell, setEditingCell] = useState<{
    rowIndex: number
    columnKey: keyof ShipmentItem
    value: string
  } | null>(null)

  const [editingRow, setEditingRow] = useState<{
    rowIndex: number
    item: ShipmentItem
  } | null>(null)
  const dispatch = useAppDispatch();

  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input when editing cell
  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus()
    }
  }, [editingCell])

  // Handle double click on cell
  const handleCellDoubleClick = (
    rowIndex: number,
    columnKey: keyof ShipmentItem,
    value: string
  ) => {
    setEditingCell({
      rowIndex,
      columnKey,
      value
    })
  }

  // Handle cell edit save
  const handleCellEditSave = () => {
    if (editingCell) {
      const updatedItems = [...items]
      updatedItems[editingCell.rowIndex] = {
        ...updatedItems[editingCell.rowIndex],
        [editingCell.columnKey]: editingCell.value
      }
      onUpdateItems(updatedItems)
      setEditingCell(null)
    }
  }

  // Handle cell edit cancel
  const handleCellEditCancel = () => {
    setEditingCell(null)
  }

  // Handle edit button click
  const handleEditButtonClick = (rowIndex: number) => {
    setEditingRow({
      rowIndex,
      item: { ...items[rowIndex] }
    })
  }

  // Handle row edit save
  // Handle row edit save
  // Handle row edit save
  // Handle row edit save
  const handleRowEditSave = async () => {
    if (editingRow) {
      // Local update (keep for immediate UI feedback)
      const updatedItems = [...items];
      updatedItems[editingRow.rowIndex] = editingRow.item;
      onUpdateItems(updatedItems);

      // API integration: Construct payload with only valid fields and conversions
      const item = editingRow.item;
      const payload: UpdateShipmentPayload = {
        // Map common fields with name adjustments and type conversions
        shipmentNumber: item.referenceNumber,  // Assume referenceNumber maps to shipmentNumber
        // description: no mapping, omit if not in payload
        // product: omit or map to items if array, but skip for now
        brand: item.BrandBrandCountry.split(' ')[0],  // e.g., 'Nightcare'
        brandCountry: item.BrandBrandCountry.split(' ').slice(1).join(' '),  // e.g., 'The Netherlands'
        productionStage: item.ProductionStage as 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled' | undefined,
        approvalPending: item.ApprovalPending as 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled' | undefined,
        productionDelayed: item.ProductionOnTimeDelayed,  // Assume this is the delayed string
        expectedProductionReadyDate: parseDate(item.expectedProduction),
        reasonDelay: item.ReasonDelay,
        marketingPictures: item.Marketingpictures ? item.Marketingpictures.split(',') : undefined,  // To array
        samplesDispatchReport: item.sampleDispatchReport,
        inspectionReport: item.inspectionReport,
        // cbmSheet: omit or map if needed
        type: item.cargoType as 'Ocean' | 'Rail' | 'Air' | 'LCL' | 'Road' | undefined,  // Assume cargoType maps to type
        cbm: item.CBM ? parseFloat(item.CBM) : undefined,
        googleDriveLinkETDProduction: item.googledriveproduction,
        googleDriveLinkDocuments: item.googledrivedocument,
        seaFreight: item.seaFreight ? parseFloat(item.seaFreight) : undefined,
        deposit: item.deposit ? parseFloat(item.deposit) : undefined,
        balanceValue: item.balancevalue ? parseFloat(item.balancevalue) : undefined,
        originalValue: item.originalValue ? parseFloat(item.originalValue) : undefined,
        paymentTerm: item.PaymentTerm,
        maturityDate: parseDate(item.MaturityDate),
        paymentReceived: item.paymentReceived === 'Received' ? 'Received' : (item.paymentReceived === 'Not Received' ? 'Not Received' : undefined),
        etd: parseDate(item.etd),
        eta: parseDate(item.eta),
        daysETA: item.dayseta ? parseInt(item.dayseta, 10) : undefined,
        transitTime: item.transitTime ? parseInt(item.transitTime, 10) : undefined,
        departurePort: item.departurePort,
        destinationPort: item.destinationport,
        trackingLink: item.TrackingLink,
        shippingLine: item.ShippingLineCarrier,
        telexArranged: item.TelexArranged === 'ARRANGED' ? true : (item.TelexArranged === 'NOT ARRANGED' ? false : undefined),
        containerNumber: item.ContainerNumber,
        blNumber: item.BLNumber,
        vessel: item.Vessel,
        updatedInERP: item.UpdatedinERP === 'Yes' ? true : (item.UpdatedinERP === 'No' ? false : undefined),
        scheduledForDelivery: item.Scheduledfordelivery === 'Yes' ? true : (item.Scheduledfordelivery === 'No' ? false : undefined),
        deliveredForStorage: item.Deliveredforstorage === 'Yes' ? true : (item.Deliveredforstorage === 'No' ? false : undefined),
        deliveredOrHandedOverFinalDestination: item.DeliveredorHandedoverFinalDestination === 'Yes' ? true : (item.DeliveredorHandedoverFinalDestination === 'No' ? false : undefined),
        deliveryScheduleFinalDestinationDate: item.Deliveryschedulefinaldestinationdatetime ? parseDate(item.Deliveryschedulefinaldestinationdatetime.split(' ')[0]) : undefined,
        deliveryScheduleFinalDestinationTime: item.Deliveryschedulefinaldestinationdatetime ? item.Deliveryschedulefinaldestinationdatetime.split(' ')[1] : undefined,
        deliveryScheduleStorageDate: item.Deliveryschedulestorageifapplydatetime ? parseDate(item.Deliveryschedulestorageifapplydatetime.split(' ')[0]) : undefined,
        deliveryScheduleStorageTime: item.Deliveryschedulestorageifapplydatetime ? item.Deliveryschedulestorageifapplydatetime.split(' ')[1] : undefined,
        packingslipMade: item.Packingslipmade === 'Yes' ? true : (item.Packingslipmade === 'No' ? false : undefined),
        destinationPaymentReceived: item.DestinationPaymentReceived === 'Received' ? true : (item.DestinationPaymentReceived === 'Not Received' ? false : undefined),
        invoiceNumber: item.invoiceNR,
        bcProcessed: item.bcprocessed === 'Yes' ? true : (item.bcprocessed === 'No' ? false : undefined),
        // Add other mappings if needed (e.g., status if editable, etc.)
        // Omit non-matching like _id, description, product
      };
      try {
        await dispatch(updateShipmentAsync({ id: editingRow.item._id, payload })).unwrap();
        toast.success('Shipment updated successfully.', {
          position: 'top-right',
          autoClose: 1500,
        });
        await dispatch(getShipmentsAsync({ page: 1, limit: 100 }));
        console.log('Shipment updated via API');
      } catch (error) {
        toast.error(`Update Failed Due to ${error}`, {
          position: 'top-right',
          autoClose: 1500,
        });
        console.error('API update failed:', error);
        // Optional: Add toast.error if you have toast setup like in sample
      }

      setEditingRow(null);
    }
  };
  const formatToDateInput = (dateStr: string): string => {
    if (!dateStr || dateStr.trim() === '' || dateStr === ' ') return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`; // Convert dd-mm-yyyy to yyyy-mm-dd
    }
    return '';
  };

  const formatFromDateInput = (dateStr: string): string => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`; // Convert yyyy-mm-dd back to dd-mm-yyyy for storage/display consistency
    }
    return dateStr;
  };

  const parseDate = (dateStr: string | undefined): string | undefined => {
    if (!dateStr || dateStr.trim() === '' || dateStr === 'N/A') {
      return undefined; // Or null - backend will handle it as no update
    }
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      console.warn(`Invalid date: ${dateStr}`); // Optional logging
      return undefined; // Invalid, skip update
    }
    return date.toISOString(); // Valid, convert to ISO for backend
  };
  // Handle row edit field change
  const handleRowEditChange = (key: keyof ShipmentItem, value: string) => {
    if (editingRow) {
      let formattedValue = value;
      // Format dates back to dd-mm-yyyy for consistency with sample data
      if (['expectedProduction', 'etd', 'eta', 'MaturityDate'].includes(key)) { // Add more date keys if you add fields
        formattedValue = formatFromDateInput(value);
      }
      setEditingRow({
        ...editingRow,
        item: {
          ...editingRow.item,
          [key]: formattedValue
        }
      })
    }
  }

  // Handle key press in cell edit
  const handleCellKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCellEditSave()
    } else if (e.key === 'Escape') {
      handleCellEditCancel()
    }
  }

  // Render cell content
  const renderCellContent = (
    item: ShipmentItem,
    key: keyof ShipmentItem,
    rowIndex: number
  ) => {
    const value = item[key]

    if (
      editingCell &&
      editingCell.rowIndex === rowIndex &&
      editingCell.columnKey === key
    ) {
      return (
        <div className='flex items-center'>
          <input
            ref={inputRef}
            type='text'
            value={editingCell.value}
            onChange={e =>
              setEditingCell({ ...editingCell, value: e.target.value })
            }
            onKeyDown={handleCellKeyPress}
            onBlur={handleCellEditSave}
            className='w-full rounded-md border border-blue-500 p-1'
          />
          <div className='ml-1 flex'>
            <button
              onClick={handleCellEditSave}
              className='p-1 text-green-600 hover:text-green-800'
            >
              <Check className='h-4 w-4' />
            </button>
            <button
              onClick={handleCellEditCancel}
              className='p-1 text-red-600 hover:text-red-800'
            >
              <X className='h-4 w-4' />
            </button>
          </div>
        </div>
      )
    }

    return (
      <div
        onDoubleClick={() =>
          handleCellDoubleClick(rowIndex, key, value as string)
        }
        className='cursor-pointer rounded p-1 transition-colors hover:bg-blue-50'
      >
        {value as string}
      </div>
    )
  }

  return (
    <div className='overflow-x-scroll'>
      <h2 className='mb-1 mt-4 pl-4 font-bold text-blue-900'>{title}</h2>
      <div className='w-fit rounded-lg'>
        <div className='relative rounded-xl bg-gray-100'>
          <ScrollArea className='h-fit border border-gray-100'>
            <Table>
              <TableHeader className='sideBar sticky top-0 text-white'>
                <TableRow>
                  <TableHead className='rounded-l-2xl py-4 text-sm'>
                    <Button
                      variant='ghost'
                      size='sm'
                      className='button flex h-8 items-center gap-2 rounded-md bg-white text-blue-900'
                    >
                      Reference 1
                      <ArrowRightLeft className='h-3 w-3' />
                    </Button>
                  </TableHead>
                  <TableHead className='py-4 text-sm'>
                    <Button
                      variant='ghost'
                      size='sm'
                      className='ml-3 h-8 text-white hover:bg-blue-300'
                    >
                      Reference 2
                    </Button>
                  </TableHead>
                  <TableHead className='py-4 text-sm text-white'>
                    Products
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Brand + Brand Country
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Production Stage
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Approval Pending
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Production On Time/Delayed
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Expected Production Ready Date if Delayed
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Reason Delay
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Marketing Pictures
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Samples Dispatch Report
                  </TableHead>

                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Inspection report + CBM Sheet
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Cargo Type
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    CBM
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Google drive link ETD Production
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Google drive link Documents
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Sea freight
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Deposit
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Balance Value
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Original Value
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Payment Term
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Maturity Date
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Payment received
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    ETD
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    ETA
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Days ETA
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Transit Time
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Departure Port
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Destination Port
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Tracking Link
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Shipping Line/Carrier
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Telex Arranged
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Container Number
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    BL Number
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Vessel
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Updated in ERP
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Scheduled for delivery
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivered for storage
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivered or Handed over Final Destination
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivery schedule final destination date + time
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivery schedule storage if apply date + time
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Packingslip made
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Destination Payment Received
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Invoice NR
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    BC Processed
                  </TableHead>
                  <TableHead className='rounded-r-2xl py-4 text-sm text-white'>
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className=''>
                {items.map((item, rowIndex) => (
                  <TableRow
                    key={`${item.referenceNumber}-${rowIndex}`}
                    className='statusColor mx-3 mb-2 mt-2 whitespace-nowrap text-blue-950 transition-colors hover:cursor-pointer'
                  >
                    <TableCell className='w-36 p-4 text-sm font-medium'>
                      {renderCellContent(item, 'referenceNumber', rowIndex)}
                    </TableCell>
                    <TableCell className='flex-1 p-4 text-sm'>
                      {renderCellContent(item, 'description', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'product', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'BrandBrandCountry', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ProductionStage', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ApprovalPending', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'ProductionOnTimeDelayed',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-96 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'expectedProduction', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ReasonDelay', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Marketingpictures', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'sampleDispatchReport',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'inspectionReport', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'cargoType', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'CBM', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'googledriveproduction',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'googledrivedocument', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'seaFreight', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'deposit', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'balancevalue', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'originalValue', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'PaymentTerm', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'MaturityDate', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'paymentReceived', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'etd', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'eta', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'dayseta', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'transitTime', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'departurePort', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'destinationport', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'TrackingLink', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ShippingLineCarrier', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'TelexArranged', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ContainerNumber', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'BLNumber', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Vessel', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'UpdatedinERP', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'Scheduledfordelivery',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Deliveredforstorage', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'DeliveredorHandedoverFinalDestination',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'Deliveryschedulefinaldestinationdatetime',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'Deliveryschedulestorageifapplydatetime',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Packingslipmade', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'DestinationPaymentReceived',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'invoiceNR', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'bcprocessed', rowIndex)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='mr-2 hover:bg-transparent'
                        onClick={() => handleEditButtonClick(rowIndex)}
                      >
                        <Edit className='h-4 w-4' />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
      </div>

      {/* Edit Row Dialog */}
      <Dialog
        open={editingRow !== null}
        onOpenChange={open => !open && setEditingRow(null)}
      >
        <DialogContent className='max-w-[90vw] sm:max-w-[1000px] max-h-[80vh] flex flex-col overflow-y-auto rounded-[32px] px-2 p-0 border-none bg-white'>
          <div className="bg-primary py-4 px-6 rounded-t-[32px] shadow-md relative">
            <DialogHeader>
              <DialogTitle className="text-lg text-white font-medium">Edit Shipment Details</DialogTitle>
            </DialogHeader>
            {/* <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-3 text-white hover:text-gray-300"
        onClick={() => setEditingRow(null)}
      >
        <CloseIcon className="h-5 w-5" />
      </Button> */}
          </div>
          <div className="flex-1 p-5 overflow-y-auto">
            {editingRow && (
              <div className='grid grid-cols-3 gap-4 py-4'>
                <div className='space-y-2'>
                  <Label htmlFor='referenceNumber'>Reference Number</Label>
                  <input
                    id='referenceNumber'
                    value={editingRow.item.referenceNumber}
                    onChange={e => handleRowEditChange('referenceNumber', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='product'>Product</Label>
                  <input
                    id='product'
                    value={editingRow.item.product}
                    onChange={e => handleRowEditChange('product', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='BrandBrandCountry'>Brand + Brand Country</Label>
                  <input
                    id='BrandBrandCountry'
                    value={editingRow.item.BrandBrandCountry}
                    onChange={e => handleRowEditChange('BrandBrandCountry', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='col-span-3 space-y-2'>
                  <Label htmlFor='description'>Description</Label>
                  <input
                    id='description'
                    value={editingRow.item.description}
                    onChange={e => handleRowEditChange('description', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='ProductionStage'>Production Stage</Label>
                  <Select value={editingRow.item.ProductionStage} onValueChange={value => handleRowEditChange('ProductionStage', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="On Hold">On Hold</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='ApprovalPending'>Approval Pending</Label>
                  <Select value={editingRow.item.ApprovalPending} onValueChange={value => handleRowEditChange('ApprovalPending', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="On Hold">On Hold</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='ProductionOnTimeDelayed'>Production On Time/Delayed</Label>
                  <input
                    id='ProductionOnTimeDelayed'
                    value={editingRow.item.ProductionOnTimeDelayed}
                    onChange={e => handleRowEditChange('ProductionOnTimeDelayed', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='expectedProduction'>Expected Production Ready Date</Label>
                  <input
                    type='date'
                    id='expectedProduction'
                    value={formatToDateInput(editingRow.item.expectedProduction)}
                    onChange={e => handleRowEditChange('expectedProduction', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='ReasonDelay'>Reason Delay</Label>
                  <input
                    id='ReasonDelay'
                    value={editingRow.item.ReasonDelay}
                    onChange={e => handleRowEditChange('ReasonDelay', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='Marketingpictures'>Marketing Pictures</Label>
                  <input
                    id='Marketingpictures'
                    value={editingRow.item.Marketingpictures}
                    onChange={e => handleRowEditChange('Marketingpictures', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='sampleDispatchReport'>Sample Dispatch Report</Label>
                  <input
                    id='sampleDispatchReport'
                    value={editingRow.item.sampleDispatchReport}
                    onChange={e => handleRowEditChange('sampleDispatchReport', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='inspectionReport'>Inspection Report</Label>
                  <input
                    id='inspectionReport'
                    value={editingRow.item.inspectionReport}
                    onChange={e => handleRowEditChange('inspectionReport', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='cargoType'>Cargo Type</Label>
                  <Select value={editingRow.item.cargoType} onValueChange={value => handleRowEditChange('cargoType', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ocean">Ocean</SelectItem>
                      <SelectItem value="Rail">Rail</SelectItem>
                      <SelectItem value="Air">Air</SelectItem>
                      <SelectItem value="LCL">LCL</SelectItem>
                      <SelectItem value="Road">Road</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='CBM'>CBM</Label>
                  <input
                    type="number"
                    id='CBM'
                    value={editingRow.item.CBM}
                    onChange={e => handleRowEditChange('CBM', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='seaFreight'>Sea Freight</Label>
                  <input
                    type="number"
                    id='seaFreight'
                    value={editingRow.item.seaFreight}
                    onChange={e => handleRowEditChange('seaFreight', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='deposit'>Deposit</Label>
                  <input
                    type="number"
                    id='deposit'
                    value={editingRow.item.deposit}
                    onChange={e => handleRowEditChange('deposit', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='balancevalue'>Balance Value</Label>
                  <input
                    type="number"
                    id='balancevalue'
                    value={editingRow.item.balancevalue}
                    onChange={e => handleRowEditChange('balancevalue', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='originalValue'>Original Value</Label>
                  <input
                    type="number"
                    id='originalValue'
                    value={editingRow.item.originalValue}
                    onChange={e => handleRowEditChange('originalValue', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='PaymentTerm'>Payment Term</Label>
                  <input
                    id='PaymentTerm'
                    value={editingRow.item.PaymentTerm}
                    onChange={e => handleRowEditChange('PaymentTerm', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='paymentReceived'>Payment Received</Label>
                  <Select value={editingRow.item.paymentReceived} onValueChange={value => handleRowEditChange('paymentReceived', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Received">Received</SelectItem>
                      <SelectItem value="Not Received">Not Received</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='etd'>ETD</Label>
                  <input
                    type='date'
                    id='etd'
                    value={formatToDateInput(editingRow.item.etd)}
                    onChange={e => handleRowEditChange('etd', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='eta'>ETA</Label>
                  <input
                    type='date'
                    id='eta'
                    value={formatToDateInput(editingRow.item.eta)}
                    onChange={e => handleRowEditChange('eta', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='departurePort'>Departure Port</Label>
                  <input
                    id='departurePort'
                    value={editingRow.item.departurePort}
                    onChange={e => handleRowEditChange('departurePort', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='destinationport'>Destination Port</Label>
                  <input
                    id='destinationport'
                    value={editingRow.item.destinationport}
                    onChange={e => handleRowEditChange('destinationport', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='ShippingLineCarrier'>Shipping Line/Carrier</Label>
                  <input
                    id='ShippingLineCarrier'
                    value={editingRow.item.ShippingLineCarrier}
                    onChange={e => handleRowEditChange('ShippingLineCarrier', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='ContainerNumber'>Container Number</Label>
                  <input
                    id='ContainerNumber'
                    value={editingRow.item.ContainerNumber}
                    onChange={e => handleRowEditChange('ContainerNumber', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='BLNumber'>BL Number</Label>
                  <input
                    id='BLNumber'
                    value={editingRow.item.BLNumber}
                    onChange={e => handleRowEditChange('BLNumber', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='Vessel'>Vessel</Label>
                  <input
                    id='Vessel'
                    value={editingRow.item.Vessel}
                    onChange={e => handleRowEditChange('Vessel', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='MaturityDate'>Maturity Date</Label>
                  <input
                    type='date'
                    id='MaturityDate'
                    value={formatToDateInput(editingRow.item.MaturityDate)}
                    onChange={e => handleRowEditChange('MaturityDate', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='TelexArranged'>Telex Arranged</Label>
                  <Select value={editingRow.item.TelexArranged === 'ARRANGED' ? 'Yes' : 'No'} onValueChange={value => handleRowEditChange('TelexArranged', value === 'Yes' ? 'ARRANGED' : 'NOT ARRANGED')}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='UpdatedinERP'>Updated in ERP</Label>
                  <Select value={editingRow.item.UpdatedinERP === 'Yes' ? 'Yes' : 'No'} onValueChange={value => handleRowEditChange('UpdatedinERP', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='Scheduledfordelivery'>Scheduled for Delivery</Label>
                  <Select value={editingRow.item.Scheduledfordelivery === 'Yes' ? 'Yes' : 'No'} onValueChange={value => handleRowEditChange('Scheduledfordelivery', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='Deliveredforstorage'>Delivered for Storage</Label>
                  <Select value={editingRow.item.Deliveredforstorage === 'Yes' ? 'Yes' : 'No'} onValueChange={value => handleRowEditChange('Deliveredforstorage', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='bcprocessed'>BC Processed</Label>
                  <Select value={editingRow.item.bcprocessed === 'Yes' ? 'Yes' : 'No'} onValueChange={value => handleRowEditChange('bcprocessed', value)}>
                    <SelectTrigger className='w-full rounded-md border p-2'>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='googledriveproduction'>Google Drive Production</Label>
                  <input
                    id='googledriveproduction'
                    value={editingRow.item.googledriveproduction}
                    onChange={e => handleRowEditChange('googledriveproduction', e.target.value)}
                    className='w-full rounded-md border p-2'
                  />
                </div>




              </div>
            )}
          </div>

          <div className="p-4 border-t flex justify-end space-x-2">
            <Button variant='outline' onClick={() => setEditingRow(null)}>
              Cancel
            </Button>
            <Button onClick={handleRowEditSave}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
