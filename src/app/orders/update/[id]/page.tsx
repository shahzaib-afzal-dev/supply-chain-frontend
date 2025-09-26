'use client'

import { Fragment, useState, useEffect, useCallback } from 'react'
import {
  Calendar,
  ChevronDown,
  Info,
  Maximize2,
  Minimize2,
  Plus,
  Search,
  X,
  Upload,
  Trash2
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { convertFormDataToPurchaseOrder } from '@/utils/orderConversion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import OrderLineTable from '@/components/organism/orders/create/orderSlug/OrderLineTable'
import PaymentForm from '@/components/organism/orders/create/orderSlug/PrePayment'
import VendorHistory from '@/components/organism/orders/create/orderSlug/VendorHistory'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { getPurchaseOrderByIdAsync, addPurchaseOrderDocumentAsync, addLineDocumentAsync, updatePurchaseOrderAsync } from '@/store/modules/purchaseorder/thunks'
import { useDebounce } from '@/hooks/useDebounce'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { Company } from '@/store/modules/company/types'
import { searchCompaniesAsync } from '@/store/modules/connections/thunks'
import {
  selectSearchResults,
  selectSearchLoading,
  selectSearchError
} from '@/store/modules/connections/selectors'
import CustomFieldManager from '@/components/organism/orders/create/orderSlug/CustomFieldManager'
import { getCountries, getStates, getCities } from '@/utils/locationData'
import { selectUser } from '@/store/modules/user/selectors'
import { OrderFormData, OrderLine, CustomField, DocumentUpload, Document } from '@/types/order';
import DocumentUploadDialog from '@/components/organism/orders/create/orderSlug/DocumentUploadDialog';
import { toast } from 'react-toastify'
import { filterToDocuments } from '@/utils/orderConversion';
import { useParams } from 'next/navigation'
import { selectCurrentPurchaseOrder } from '@/store/modules/purchaseorder/selectors'
import { PurchaseOrder, Party } from '@/store/modules/purchaseorder/types'

const purchaseOrderToFormData = (order: PurchaseOrder): OrderFormData => {
  const supplierParty: Partial<Party> = typeof order.supplierParty === 'object' && order.supplierParty !== null ? order.supplierParty : {};
  const buyerParty: Partial<Party> = typeof order.buyerParty === 'object' && order.buyerParty !== null ? order.buyerParty : {};

  console.log("buyerParty:", buyerParty);
  console.log("supplierParty:", supplierParty);


  const mappedLines: OrderLine[] = order.lines.map((line, index) => {
    const firstDelivery = line.deliverySchedule?.[0] || {};
    return {
      id: index + 1,
      selected: true,
      type: '',
      no: line.item.number,
      hasError: false,
      description: line.description,
      locationCode: '',
      binCode1: '',
      binCode2: '',
      quantity: line.deliverySchedule.reduce((sum, ds) => sum + ds.quantity, 0).toString(),
      reservedQuantity: '',
      unitOfMeasureCode: line.item.purchaseUnitOfMeasureIso,
      directUnitCost: line.prices.netPrice.toString(),
      lineAmount: (line.prices.netPrice * line.deliverySchedule.reduce((sum, ds) => sum + ds.quantity, 0)).toString(),
      qtyToReceive: '',
      qtyToInvoice: '',
      documents: line.documents || [],
      customFields: line.customFields?.map(cf => ({
        label: cf.fieldName,
        fieldName: cf.fieldName,
        value: cf.fieldValue,
        type: isNaN(parseFloat(cf.fieldValue)) ? 'text' : 'number'
      })) || [],
      scheduledDate: firstDelivery.date ? new Date(firstDelivery.date).toISOString().split('T')[0] : '',
      scheduledLocation: firstDelivery.location || '',
      grossWeight: line.itemDetails.netWeight.toString(),
      _id: line._id // Include _id if available
    }
  });

  const emptyLines = Array(Math.max(0, 11 - mappedLines.length)).fill(0).map((_, i) => ({
    id: mappedLines.length + i + 1,
    selected: false,
    type: '',
    no: '',
    hasError: false,
    description: '',
    locationCode: '',
    binCode1: '',
    binCode2: '',
    quantity: '',
    reservedQuantity: '',
    unitOfMeasureCode: '',
    directUnitCost: '',
    lineAmount: '',
    qtyToReceive: '',
    qtyToInvoice: '',
    documents: [],
    customFields: [],
    scheduledDate: '',
    scheduledLocation: '',
    grossWeight: ''
  }));

  return {
    vendorName: supplierParty.names?.[0] || '',
    contact: order.supplierContactEmail || '',
    documentDate: order.erpIssueDateTime ? new Date(order.erpIssueDateTime).toLocaleDateString() : '',
    buyFrom: '',
    address: supplierParty.address?.addressLines?.[0] || '',
    address2: supplierParty.address?.addressLines?.[1] || '',
    contactNo: '',
    contactPerson: '',
    postingDate: new Date().toLocaleDateString(),
    dueDate: '',
    vendorInvoiceNo: order.reference1 || '',
    purchaserCode: '',
    noOfArchivedVersions: '',
    orderDate: order.erpIssueDateTime ? new Date(order.erpIssueDateTime).toLocaleDateString() : '',
    quoteNo: order.reference2 || '',
    vendorOrderNo: order.purchaseOrderNumber || '',
    vendorShipmentNo: '',
    alternateVendorAddress: '',
    responsibilityCenter: '',
    assignedUserId: '',
    status: order.status,
    priority: order.priority || '',

    orderLines: [...mappedLines, ...emptyLines],

    shipTo: 'Default(Company Address)',
    remitToCode: '',
    payTo: 'Default(Vendor)',
    transactionSpecial: 'Default(Vendor)',
    transactionType: '',
    entryPoint: '',
    transportMethod: '',
    area: '',
    prepaymentPercent: '',
    compressPrePay: true,
    prepmtPayment: '30 DAGEN',
    prepaymentDue: '',

    supplierCompany: order.supplierCompany,
    supplierId: typeof order.supplierId === 'string' ? order.supplierId : order.supplierId?._id || '',
    supplierAccountNumber: order.supplierAccountNumber,
    supplierCountry: supplierParty.address?.countryCodeIso2 || '',
    supplierState: '',
    supplierCity: supplierParty.address?.city || '',
    supplierZipCode: supplierParty.address?.postalCode || '',

    buyerName: buyerParty.names?.[0] || '',
    buyerAddress: buyerParty.address?.addressLines?.[0] || '',
    buyerAddress2: buyerParty.address?.addressLines?.[1] || '',
    buyerCity: buyerParty.address?.city || '',
    buyerState: '',
    buyerZipCode: buyerParty.address?.postalCode || '',
    buyerCountry: buyerParty.address?.countryCodeIso2 || '',
    buyerContactNo: '',
    buyerContactPerson: order.contactEmail || '',

    customFields: order.customFields?.map(cf => ({
      label: cf.fieldName,
      fieldName: cf.fieldName,
      value: cf.fieldValue,
      type: isNaN(parseFloat(cf.fieldValue)) ? 'text' : 'number'
    })) || [],
    brand: order.brand,
    carrier: order.carrier,
    documents: order.documents || [],
  };
};

export default function UpdateOrder() {
  const dispatch = useAppDispatch()
  const { id } = useParams<{ id: string }>()
  const currentUser = useAppSelector(selectUser);
  const currentOrder = useAppSelector(selectCurrentPurchaseOrder);
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [showDetails, setShowDetails] = useState(true)

  const [vendorSearchQuery, setVendorSearchQuery] = useState('')
  const debouncedVendorSearchQuery = useDebounce(vendorSearchQuery, 500)
  const [showVendorSearchResults, setShowVendorSearchResults] = useState(false)

  const companySearchResults = useAppSelector(selectSearchResults)
  const companySearchLoading = useAppSelector(selectSearchLoading)
  const companySearchError = useAppSelector(selectSearchError)

  const [availableBuyerCountries, setAvailableBuyerCountries] = useState<{ id: string; name: string }[]>([]);
  const [availableBuyerStates, setAvailableBuyerStates] = useState<{ id: string; name: string }[]>([]);
  const [availableBuyerCities, setAvailableBuyerCities] = useState<{ id: string; name: string }[]>([]);

  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'order' | 'line'>('order');
  const [currentLineIndex, setCurrentLineIndex] = useState<number | null>(null);
  const [currentLineForCustom, setCurrentLineForCustom] = useState<number | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [formData, setFormData] = useState<OrderFormData>({
    vendorName: '',
    contact: '',
    documentDate: '',
    buyFrom: '',
    address: '',
    address2: '',
    contactNo: '',
    contactPerson: '',
    postingDate: new Date().toLocaleDateString(),
    dueDate: '',
    vendorInvoiceNo: '',
    purchaserCode: '',
    noOfArchivedVersions: '',
    orderDate: new Date().toLocaleDateString(),
    quoteNo: '',
    vendorOrderNo: '',
    vendorShipmentNo: '',
    alternateVendorAddress: '',
    responsibilityCenter: '',
    assignedUserId: '',
    status: 'Open',
    priority: '',

    orderLines: [
      {
        id: 1,
        selected: false,
        type: '',
        no: '',
        hasError: true,
        description: '',
        locationCode: '',
        binCode1: '',
        binCode2: '',
        quantity: '',
        reservedQuantity: '',
        unitOfMeasureCode: '',
        directUnitCost: '',
        lineAmount: '',
        qtyToReceive: '',
        qtyToInvoice: '',
        documents: [],
        customFields: [],
        scheduledDate: '',
        scheduledLocation: '',
        grossWeight: ''
      },
      ...Array(10).fill(0).map((_, i) => ({
        id: i + 2,
        selected: false,
        type: '',
        no: '',
        hasError: false,
        description: '',
        locationCode: '',
        binCode1: '',
        binCode2: '',
        quantity: '',
        reservedQuantity: '',
        unitOfMeasureCode: '',
        directUnitCost: '',
        lineAmount: '',
        qtyToReceive: '',
        qtyToInvoice: '',
        documents: [],
        customFields: [],
        scheduledDate: '',
        scheduledLocation: '',
        grossWeight: ''
      }))
    ],

    shipTo: 'Default(Company Address)',
    remitToCode: '',
    payTo: 'Default(Vendor)',
    transactionSpecial: 'Default(Vendor)',
    transactionType: '',
    entryPoint: '',
    transportMethod: '',
    area: '',
    prepaymentPercent: '',
    compressPrePay: true,
    prepmtPayment: '30 DAGEN',
    prepaymentDue: '',

    supplierCompany: '',
    supplierId: '',
    supplierAccountNumber: 'DEFAULT-ACCT-001',
    supplierCountry: '',
    supplierState: '',
    supplierCity: '',
    supplierZipCode: '',

    buyerName: currentUser?.name || '',
    buyerAddress: '',
    buyerAddress2: '',
    buyerCity: '',
    buyerState: '',
    buyerZipCode: '',
    buyerCountry: '',
    buyerContactNo: '',
    buyerContactPerson: currentUser?.name || '',

    customFields: [],
    brand: '',
    carrier: '',
    documents: [],
  });

  useEffect(() => {
    if (id) {
      dispatch(getPurchaseOrderByIdAsync(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (currentOrder) {
      setFormData(purchaseOrderToFormData(currentOrder));
    }
  }, [currentOrder]);

  const handleCustomFieldsChange = useCallback((customFields: CustomField[]) => {
    setFormData((prev: OrderFormData) => ({
      ...prev,
      customFields
    }));
  }, []);

  const handleInputChange = useCallback(
    (field: keyof OrderFormData, value: string) => {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    },
    []
  )

  useEffect(() => {
    const countries = getCountries();
    setAvailableBuyerCountries(countries);
  }, []);

  useEffect(() => {
    if (formData.buyerCountry) {
      const states = getStates(formData.buyerCountry);
      setAvailableBuyerStates(states);
      if (formData.buyerState && !states.some(state => state.id === formData.buyerState)) {
        handleInputChange('buyerState', '');
        handleInputChange('buyerCity', '');
      }
    } else {
      setAvailableBuyerStates([]);
      setAvailableBuyerCities([]);
    }
  }, [formData.buyerCountry, formData.buyerState, handleInputChange]);

  useEffect(() => {
    if (formData.buyerCountry && formData.buyerState) {
      const cities = getCities(formData.buyerCountry, formData.buyerState);
      setAvailableBuyerCities(cities);
      handleInputChange('buyerCity', '');
    } else {
      setAvailableBuyerCities([]);
    }
  }, [formData.buyerCountry, formData.buyerState, handleInputChange]);

  useEffect(() => {
    if (!formData.buyerCountry) {
      setAvailableBuyerStates([]);
      setAvailableBuyerCities([]);
    }
    if (!formData.buyerState) {
      setAvailableBuyerCities([]);
    }
  }, [formData.buyerCountry, formData.buyerState]);

  const handleOrderLinesUpdate = useCallback((orderLines: OrderLine[]) => {
    setFormData(prev => ({
      ...prev,
      orderLines
    }))
  }, [])

  const handlePaymentFormUpdate = useCallback(
    (paymentData: Partial<OrderFormData>) => {
      setFormData(prev => ({
        ...prev,
        ...paymentData
      }))
    },
    []
  )

  const validateForm = (): { [key: string]: string } => {
    const errors: { [key: string]: string } = {};

    // Vendor/buyer validations
    if (!formData.vendorName) errors.vendorName = 'Vendor name is required';
    if (!formData.contact) errors.contact = 'Contact is required';
    if (!formData.buyerName) errors.buyerName = 'Buyer name is required';
    if (!formData.buyerCity) errors.buyerCity = 'Buyer city is required';
    if (!formData.buyerCountry) errors.buyerCountry = 'Buyer country is required';
    if (!formData.buyerZipCode) errors.buyerZipCode = 'Buyer ZIP code is required';
    if (!formData.supplierCompany) errors.supplierCompany = 'Supplier company is required';
    if (!formData.supplierId) errors.supplierId = 'Supplier ID is required';

    // Order line validations
    const requiredLineFields = [
      'type', 'locationCode', 'quantity', 'reservedQuantity', 'unitOfMeasureCode',
      'directUnitCost', 'lineAmount', 'qtyToReceive', 'qtyToInvoice',
      'grossWeight', 'scheduledDate', 'scheduledLocation'
    ] as const;

    let hasSelectedLine = false;

    console.log('=== Starting validation on orderLines ===', JSON.stringify(formData.orderLines, null, 2));

    formData.orderLines.forEach((line) => {
      if (line.selected) {
        hasSelectedLine = true;
        // Validate required fields for selected lines
        requiredLineFields.forEach((field) => {
          const value = line[field as keyof OrderLine];
          const isInvalid = !value || (typeof value === 'string' && value.trim() === '');
          console.log(`Line ${line.id}, Field ${field}: "${value}" -> invalid: ${isInvalid}`);
          if (isInvalid) {
            const errorKey = `line${line.id}.${field}`;
            errors[errorKey] = `${field.replace(/([A-Z])/g, ' $1').trim()} is required for selected line ${line.id}`;
            console.log(`  Added error: ${errorKey}`);
          }
        });
      }
    });

    if (!hasSelectedLine) {
      errors.orderLines = 'At least one order line must be selected';
      console.log('Added "no selected lines" error');
    }

    console.log('Final validationErrors:', JSON.stringify(errors, null, 2));
    console.log('Number of errors:', Object.keys(errors).length);

    return errors;
  };

  const isDocumentUpload = (doc: Document | DocumentUpload): doc is DocumentUpload =>
    'file' in doc && doc.file instanceof File;


  const handleUpdateOrder = async () => {
    const validationErrors = validateForm();
    console.log('handleUpdateOrder - validationErrors received:', JSON.stringify(validationErrors, null, 2), 'Count:', Object.keys(validationErrors).length);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const hasLineErrors = Object.keys(validationErrors).some(key => key.startsWith('line') || key === 'orderLines');
      toast.error(hasLineErrors ? 'Please complete all required fields in selected order lines or unselect incomplete lines' : 'Please fill all required fields', {
        autoClose: 3000,
        position: 'top-right'
      });
      console.log('Blocked submission due to errors');
      return;
    }
    setErrors({});
    if (currentUser) {
      console.log("currentUser:", currentUser);
    }

    if (!currentUser) {
      toast.error('User information is missing. Please log in and try again.', {
        autoClose: 3000,
        position: 'top-right',
      });
      return;
    }

    if (!id) {
      toast.error('Order ID is missing.', {
        autoClose: 3000,
        position: 'top-right',
      });
      return;
    }

    try {
      // Filter only selected lines
      const selectedLines = formData.orderLines.filter(line => line.selected);
      console.log('Selected Order Lines:', JSON.stringify(selectedLines, null, 2));

      if (selectedLines.length === 0) {
        toast.error('No lines selected. Please select at least one line to update the order.', {
          autoClose: 3000,
          position: 'top-right'
        });
        return;
      }

      // Create a new formData object with only selected lines
      const filteredFormData = {
        ...formData,
        orderLines: selectedLines
      };

      const apiData = convertFormDataToPurchaseOrder(filteredFormData, currentUser);
      console.log('API Data:', JSON.stringify(apiData, null, 2));

      await dispatch(updatePurchaseOrderAsync({ id, updateData: apiData })).unwrap();

      const fullOrder = await dispatch(getPurchaseOrderByIdAsync(id)).unwrap();

      // Upload order-level documents (only DocumentUploads)
      const orderUploads = formData.documents.filter(isDocumentUpload);
      for (const doc of orderUploads) {
        const docFormData = new FormData();
        docFormData.append('document', doc.file);
        docFormData.append('type', doc.type);
        docFormData.append('name', doc.name);
        docFormData.append('description', doc.description);
        await dispatch(addPurchaseOrderDocumentAsync({ id, formData: docFormData })).unwrap();
      }

      // Upload line-level documents (only for selected lines)
      for (let i = 0; i < selectedLines.length; i++) {
        const line = selectedLines[i];
        if (line.documents && line.documents.length > 0) {
          const createdLine = fullOrder.lines.find(l => l.position === (i + 1).toString());
          if (!createdLine?._id) {
            console.warn(`Line ${i + 1} not found in updated order`);
            continue;
          }
          const lineId = createdLine._id;
          const lineUploads = line.documents.filter(isDocumentUpload);
          for (const doc of lineUploads) {
            const docFormData = new FormData();
            docFormData.append('document', doc.file);
            docFormData.append('type', doc.type);
            docFormData.append('name', doc.name);
            docFormData.append('description', doc.description);
            await dispatch(addLineDocumentAsync({ orderId: id, lineId, formData: docFormData })).unwrap();
          }
        }
      }

      // Clean up state: Keep only server-returned Documents, remove DocumentUploads
      setFormData(prev => ({
        ...prev,
        documents: filterToDocuments(prev.documents),
        orderLines: prev.orderLines.map(line => ({
          ...line,
          documents: filterToDocuments(line.documents)
        }))
      }));

      console.log('Order Custom Fields:', filteredFormData.customFields);
      console.log('Line Custom Fields:', selectedLines.map(l => l.customFields));
      console.log('Line Documents:', selectedLines.map(l => l.documents?.length || 0));

      toast.success('Order updated and documents uploaded successfully!');
    } catch (error: unknown) {
      console.error('Order update error:', error);
      toast.error(String(error), { autoClose: 3000, position: 'top-right' });
    }
  };
  // Submit callback for dialog
  // Submit callback for dialog
  const handleDialogSubmit = (newDoc: DocumentUpload) => {
    setFormData(prev => {
      if (uploadMode === 'order') {
        return { ...prev, documents: [...prev.documents, newDoc] };
      } else if (currentLineIndex !== null) {
        return {
          ...prev,
          orderLines: prev.orderLines.map((line, i) =>
            i === currentLineIndex ? { ...line, documents: [...(line.documents || []), newDoc] } : line
          )
        };
      }
      return prev;
    });
    setIsUploadOpen(false);
    setCurrentLineIndex(null);
  };


  // Remove order doc
  const removeOrderDoc = (index: number) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  };

  // Remove line doc
  // const removeLineDoc = (lineIndex: number, docIndex: number) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     orderLines: prev.orderLines.map((line, i) =>
  //       i === lineIndex ? { ...line, documents: (line.documents || []).filter((_, j) => j !== docIndex) } : line
  //     )
  //   }));
  // };

  useEffect(() => {
    if (debouncedVendorSearchQuery && isDialogOpen) {
      dispatch(searchCompaniesAsync(debouncedVendorSearchQuery))
      setShowVendorSearchResults(true)
    } else {
      setShowVendorSearchResults(false)
    }
  }, [debouncedVendorSearchQuery, isDialogOpen, dispatch])

  const handleVendorSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVendorSearchQuery(e.target.value)
  }

  const clearVendorSearch = () => {
    setVendorSearchQuery('')
    setShowVendorSearchResults(false)
  }

  const handleSelectVendor = (company: Company) => {
    const supplierUser = company.users?.find(u => u.role === 'supplier')
    if (!supplierUser) {
      alert('Selected company has no supplier user. Cannot select.')
      return
    }

    handleInputChange('vendorName', supplierUser.name)
    handleInputChange('contact', supplierUser.email || '')
    handleInputChange('supplierCompany', company._id)
    handleInputChange('supplierId', supplierUser._id)

    if (company.address) handleInputChange('address', company.address)

    setIsDialogOpen(false)
  }

  return (
    <div className='relative'>
      <div className='max-h-screen rounded-lg bg-white'>
        <div className=''>
          <h1 className='mb-4 p-2 text-2xl font-bold text-[#003366]'>
            Royal Home
          </h1>

          <div className='overflow-hidden rounded-xl border-gray-200 p-2'>
            <div className='element sideBar mb-4 flex space-x-4 overflow-x-scroll rounded-xl p-2 text-white'>
              <Button
                variant='ghost'
                className='rounded-lg bg-white px-6 text-blue-950 hover:bg-white/90'
              >
                Process
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Release
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Posting
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Order
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Request to approval
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Print
              </Button>
            </div>

            <div className='mb-4 flex flex-col p-6 pb-4 md:flex-row'>
              <div className='flex-1 pr-0 md:pl-2 md:pr-4'>
                <div className='mb-4 flex items-center justify-between border-b'>
                  <h2 className='text-lg font-semibold text-[#002b49]'>
                    General
                  </h2>
                  <button
                    className='text-sm text-[#002b49]'
                    onClick={() => {
                      setShowDetails(!showDetails)
                    }}
                  >
                    Show {showDetails ? 'less' : 'more'}
                  </button>
                </div>

                {showDetails && (
                  <div className='grid h-[700px] grid-cols-1 gap-4 overflow-y-scroll md:grid-cols-2'>
                    <div className='space-y-4'>
                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>Vendor Name</label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.vendorName}
                            onChange={e => handleInputChange('vendorName', e.target.value)}
                            className={`w-full rounded-lg text-gray-400 border p-2 pr-8 ${errors.vendorName ? 'border-red-500' : 'border-gray-200 bg-gray-100'}`}
                            readOnly
                          />
                          <button
                            className='absolute -top-1 right-2 text-3xl text-gray-500'
                            onClick={() => setIsDialogOpen(true)}
                          >
                            ...
                          </button>
                        </div>
                      </div>

                      <input
                        type='hidden'
                        value={formData.supplierCompany}
                        onChange={e =>
                          handleInputChange('supplierCompany', e.target.value)
                        }
                      />
                      <input
                        type='hidden'
                        value={formData.supplierId}
                        onChange={e =>
                          handleInputChange('supplierId', e.target.value)
                        }
                      />
                      <input
                        type='hidden'
                        value={formData.supplierAccountNumber}
                        onChange={e =>
                          handleInputChange(
                            'supplierAccountNumber',
                            e.target.value
                          )
                        }
                      />

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact
                        </label>
                        <input
                          type='text'
                          value={formData.contact}
                          onChange={e =>
                            handleInputChange('contact', e.target.value)
                          }
                          className={`w-full rounded-lg text-gray-400 border p-2 ${errors.contact ? 'border-red-500' : 'border-gray-200 bg-gray-100'}`}
                        />

                      </div>

                      <div className="space-y-1">
                        <label className="text-sm text-[#002b49]">Country/Region</label>
                        <Select
                          value={formData.buyerCountry}
                          onValueChange={(value) => handleInputChange("buyerCountry", value)}
                        >
                          <SelectTrigger className={`w-full rounded-lg text-gray-400 p-2 pr-8 ${errors.buyerCountry ? 'border-red-500' : 'border-gray-200 bg-gray-100'}`}>
                            <SelectValue placeholder="Select Country" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableBuyerCountries.map((country) => (
                              <SelectItem key={country.id} value={country.id}>
                                {country.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-sm text-[#002b49]">State</label>
                        <Select
                          value={formData.buyerState}
                          onValueChange={(value) => handleInputChange("buyerState", value)}
                          disabled={!formData.buyerCountry}
                        >
                          <SelectTrigger className={`w-full rounded-lg text-gray-400 p-2 pr-8 ${errors.buyerState ? 'border-red-500' : 'border-gray-200 bg-gray-100'}`}>
                            <SelectValue placeholder="Select State" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableBuyerStates.map((state) => (
                              <SelectItem key={state.id} value={state.id}>
                                {state.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-sm text-[#002b49]">City</label>
                        <Select
                          value={formData.buyerCity}
                          onValueChange={(value) => handleInputChange("buyerCity", value)}
                          disabled={!formData.buyerState}
                        >
                          <SelectTrigger className={`w-full rounded-lg text-gray-400 p-2 pr-8 ${errors.buyerCity ? 'border-red-500' : 'border-gray-200 bg-gray-100'}`}>
                            <SelectValue placeholder="Select City" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableBuyerCities.map((city) => (
                              <SelectItem key={city.id} value={city.name}>
                                {city.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Address
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.address}
                            onChange={e =>
                              handleInputChange('address', e.target.value)
                            }
                            className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button className='absolute -top-1.5 right-2 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Address 2
                        </label>
                        <input
                          type='text'
                          value={formData.address2}
                          onChange={e =>
                            handleInputChange('address2', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          ZIP Code
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.buyerZipCode}
                            onChange={e =>
                              handleInputChange('buyerZipCode', e.target.value)
                            }
                            className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button className='absolute -top-1.5 right-2 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact No.
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.contactNo}
                            onChange={e =>
                              handleInputChange('contactNo', e.target.value)
                            }
                            className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button className='absolute -top-1.5 right-2 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Document Date
                        </label>
                        <div className='relative'>
                          <input
                            type="date"
                            value={formData.documentDate}
                            onChange={e => handleInputChange('documentDate', e.target.value)}
                            className="w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8 
             [&::-webkit-calendar-picker-indicator]:opacity-0 
             [&::-webkit-calendar-picker-indicator]:absolute 
             [&::-webkit-calendar-picker-indicator]:w-full 
             [&::-webkit-calendar-picker-indicator]:h-full 
             cursor-pointer"
                          />

                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Posting Date
                        </label>
                        <div className='relative'>
                          <input
                            type='date'
                            value={formData.postingDate}
                            onChange={e =>
                              handleInputChange('postingDate', e.target.value)
                            }
                            className="w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8 
             [&::-webkit-calendar-picker-indicator]:opacity-0 
             [&::-webkit-calendar-picker-indicator]:absolute 
             [&::-webkit-calendar-picker-indicator]:w-full 
             [&::-webkit-calendar-picker-indicator]:h-full 
             cursor-pointer"
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>
                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Brand
                        </label>
                        <input
                          type='text'
                          value={formData.brand}
                          onChange={e =>
                            handleInputChange('brand', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>


                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Carrier
                        </label>
                        <input
                          type='text'
                          value={formData.carrier}
                          onChange={e =>
                            handleInputChange('carrier', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>
                    </div>

                    <div className='space-y-4'>
                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Due Date
                        </label>
                        <div className='relative'>
                          <input
                            type='date'
                            value={formData.dueDate}
                            onChange={e =>
                              handleInputChange('dueDate', e.target.value)
                            }
                            className="w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8 
             [&::-webkit-calendar-picker-indicator]:opacity-0 
             [&::-webkit-calendar-picker-indicator]:absolute 
             [&::-webkit-calendar-picker-indicator]:w-full 
             [&::-webkit-calendar-picker-indicator]:h-full 
             cursor-pointer"
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Invoice No.
                        </label>
                        <input
                          type='text'
                          value={formData.vendorInvoiceNo}
                          onChange={e =>
                            handleInputChange('vendorInvoiceNo', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Purchaser Code
                        </label>
                        <input
                          type='text'
                          value={formData.purchaserCode}
                          onChange={e =>
                            handleInputChange('purchaserCode', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          No. of Archived Versions
                        </label>
                        <input
                          type='text'
                          value={formData.noOfArchivedVersions}
                          onChange={e =>
                            handleInputChange(
                              'noOfArchivedVersions',
                              e.target.value
                            )
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Order Date
                        </label>
                        <div className='relative'>
                          <input
                            type='date'
                            value={formData.orderDate}
                            onChange={e =>
                              handleInputChange('orderDate', e.target.value)
                            }
                            className="w-full rounded-lg text-gray-400 border  border-gray-200 bg-gray-100 p-2 pr-8 
             [&::-webkit-calendar-picker-indicator]:opacity-0 
             [&::-webkit-calendar-picker-indicator]:absolute 
             [&::-webkit-calendar-picker-indicator]:w-full 
             [&::-webkit-calendar-picker-indicator]:h-full 
             cursor-pointer"
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Quote No.
                        </label>
                        <input
                          type='text'
                          value={formData.quoteNo}
                          onChange={e =>
                            handleInputChange('quoteNo', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Order No.
                        </label>
                        <input
                          type='text'
                          value={formData.vendorOrderNo}
                          onChange={e =>
                            handleInputChange('vendorOrderNo', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Shipment No.
                        </label>
                        <input
                          type='text'
                          value={formData.vendorShipmentNo}
                          onChange={e =>
                            handleInputChange(
                              'vendorShipmentNo',
                              e.target.value
                            )
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Alternate Vendor Address
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.alternateVendorAddress}
                            onChange={e =>
                              handleInputChange(
                                'alternateVendorAddress',
                                e.target.value
                              )
                            }
                            className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Responsibility Center
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.responsibilityCenter}
                            onChange={e =>
                              handleInputChange(
                                'responsibilityCenter',
                                e.target.value
                              )
                            }
                            className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Assigned User ID
                        </label>
                        <input
                          type='text'
                          value={formData.assignedUserId}
                          onChange={e =>
                            handleInputChange('assignedUserId', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>Status</label>
                        <input
                          type='text'
                          value={formData.status}
                          onChange={e =>
                            handleInputChange('status', e.target.value)
                          }
                          className='w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-sm text-[#002b49]">Priority</label>
                        <Select
                          value={formData.priority}
                          onValueChange={(value) => handleInputChange("priority", value)}
                        >
                          <SelectTrigger className="w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2 pr-8">
                            <SelectValue placeholder="Select Priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="P1">High</SelectItem>
                            <SelectItem value="P2">Medium</SelectItem>
                            <SelectItem value="P3">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {formData.customFields.length > 0 && (
                        <div className="space-y-4 mt-4">
                          <h3 className="text-sm font-medium text-[#002b49]">Custom Fields</h3>
                          {formData.customFields.map((field, index) => (
                            <div key={index} className="space-y-1">
                              <label className="text-sm text-[#002b49]">{field.label || 'Unnamed Field'}</label>
                              <input
                                type={field.type}
                                value={field.value.toString()}
                                onChange={(e) => {
                                  const updatedFields = [...formData.customFields];
                                  updatedFields[index].value = field.type === 'number' ? (parseFloat(e.target.value) || 0) : e.target.value;
                                  handleCustomFieldsChange(updatedFields);
                                }}
                                className="w-full rounded-lg text-gray-400 border border-gray-200 bg-gray-100 p-2"
                                placeholder={field.type === 'number' ? 'Enter a number' : 'Enter text'}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                      <CustomFieldManager
                        fields={formData.customFields}
                        onFieldsChange={handleCustomFieldsChange}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className='purchaseorderPopoverRightside h-fit w-80 rounded-xl border-l p-4 pb-44'>
                <Tabs defaultValue='details'>
                  <TabsList className='grid grid-cols-2'>
                    <TabsTrigger
                      value='details'
                      className='flex items-center gap-1'
                    >
                      <Info className='h-4 w-4' />
                      <span>Details</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value='attachment'
                      className='flex items-center gap-1'
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        className='h-4 w-4'
                      >
                        <path d='M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48' />
                      </svg>
                      <span>Attachment</span>
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value='details' className='mt-4'>
                    <div className='space-y-4 whitespace-nowrap'>
                      <h3 className='font-medium text-[#003366]'>
                        Vendor Statistics
                      </h3>
                      <div className='grid grid-cols-2 gap-1 text-sm'>
                        <div className='text-blue-950'>Vendor No.</div>
                        <div className='text-right font-medium'>{formData.vendorName}</div>
                        <div className='text-blue-950'>Balance ($)</div>
                        <div className='text-right font-medium'>6,979.57</div>
                        <div className='text-blue-950'>
                          Outstanding Orders ($)
                        </div>
                        <div className='text-right font-medium'>3,880.45</div>
                        <div className='text-blue-950'>
                          Amt. Rcd. Not Invd. ($)
                        </div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>
                          Outstanding Invoices ($)
                        </div>
                        <div className='text-right font-medium'>4,508.39</div>
                        <div className='text-blue-950'>Total ($)</div>
                        <div className='text-right font-medium'>15,368.41</div>
                        <div className='text-blue-950'>
                          Overdue Amounts ($) as of 0
                        </div>
                        <div className='text-right font-medium'>6,979.57</div>
                        <div className='text-blue-950'>
                          Invoiced Prepayment Amoun
                        </div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>Payments ($)</div>
                        <div className='text-right font-medium'>76,172.85</div>
                        <div className='text-blue-950'>Refunds ($)</div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>Last Payment Date</div>
                        <div className='text-right font-medium'>2/14/2019</div>
                      </div>

                      <Separator className='my-4' />
                    </div>
                  </TabsContent>
                  <TabsContent value='attachment' className='mt-4'>
                    <div className='space-y-6'>
                      {/* Order Documents */}
                      <div>
                        <h3 className='font-medium text-[#003366] mb-2'>Order Documents</h3>
                        <div className='space-y-2 mb-4'>
                          {formData.documents.length === 0 ? (
                            <p className='text-gray-500 text-sm'>No order documents uploaded</p>
                          ) : (
                            formData.documents.map((doc, i) => (
                              <div key={i} className='flex justify-between items-center p-3 bg-gray-100 rounded-lg'>
                                <span className='text-sm'>{doc.name} ({doc.type})</span>
                                <Button
                                  variant='ghost'
                                  size='sm'
                                  onClick={() => removeOrderDoc(i)}
                                  className='text-red-500 hover:text-red-700'
                                >
                                  <Trash2 className='h-4 w-4' />
                                </Button>
                              </div>
                            ))
                          )}
                        </div>
                        <Button
                          onClick={() => {
                            setUploadMode('order');
                            setCurrentLineIndex(null);
                            setIsUploadOpen(true);
                          }}
                          className='bg-[#00264c] text-white hover:bg-[#003a63] flex items-center gap-2'
                        >
                          <Upload className='h-4 w-4' />
                          Upload Order Document
                        </Button>
                      </div>

                      <Separator className='my-6' />

                      {/* Line Documents */}
                      {/* <div>
                        <h3 className='font-medium text-[#003366] mb-2'>Line Documents (First 8 Lines)</h3>
                        <div className='space-y-4'>
                          {formData.orderLines.slice(0, 8).map((line, index) => (
                            <div key={index} className='border border-gray-200 p-4 rounded-lg'>
                              <h4 className='font-medium mb-2'>Line {index + 1}</h4>
                              <div className='space-y-2 mb-4'>
                                {(line.documents?.length || 0) === 0 ? (
                                  <p className='text-gray-500 text-sm'>No documents for this line</p>
                                ) : (
                                  line.documents?.map((doc, i) => (
                                    <div key={i} className='flex justify-between items-center p-3 bg-gray-100 rounded'>
                                      <span className='text-sm'>{doc.name} ({doc.type})</span>
                                      <Button
                                        variant='ghost'
                                        size='sm'
                                        onClick={() => removeLineDoc(index, i)}
                                        className='text-red-500 hover:text-red-700'
                                      >
                                        <Trash2 className='h-4 w-4' />
                                      </Button>
                                    </div>
                                  ))
                                )}
                              </div>
                              <Button
                                onClick={() => {
                                  setUploadMode('line');
                                  setCurrentLineIndex(index);
                                  setIsUploadOpen(true);
                                }}
                                variant='outline'
                                className='w-full flex items-center gap-2'
                              >
                                <Upload className='h-4 w-4' />
                                Upload for Line {index + 1}
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div> */}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
            <OrderLineTable
              onOrderLinesUpdate={handleOrderLinesUpdate}
              initialLines={formData.orderLines}
              onOpenUploadDialog={(lineIndex: number) => {
                setUploadMode('line');
                setCurrentLineIndex(lineIndex);
                setIsUploadOpen(true);
              }}
              onOpenLineCustomManager={(lineIndex: number) => {
                setCurrentLineForCustom(lineIndex);
              }}
              errors={errors}
            />
            <div className='mt-4 flex flex-col gap-6 rounded-lg bg-white p-4 md:flex-row'>
              <div className='w-full md:w-3/5'>
                <PaymentForm
                  onPaymentFormUpdate={handlePaymentFormUpdate}
                  initialData={formData}
                />
              </div>
              <div className='mt-4 w-full md:mt-0 md:w-2/5'>
                <VendorHistory />
              </div>
            </div>
            <div className='mt-6 flex justify-end p-4'>
              <Button
                onClick={handleUpdateOrder}
                className='bg-[#00264c] px-6 py-2 text-white hover:bg-[#003a63]'
              >
                Update Order
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='max-w-4xl rounded-none p-0 px-2'>
          <DialogTitle className='sr-only'>Select Vendors</DialogTitle>
          <div className='mt-2 flex items-center justify-between rounded-xl px-4 py-2 text-blue-950'>
            <div className='flex items-center gap-4'>
              <h2 className='text-lg font-medium'>Suppliers</h2>{' '}
              <div className='flex items-center rounded-md border-none px-2 py-1 hover:cursor-pointer'>
                <Search className='mr-1 h-4 w-4 text-blue-950' />
                <ChevronDown className='h-4 w-4 text-blue-950' />
              </div>
              <Button
                variant='outline'
                size='sm'
                className='flex items-center gap-1 border-none bg-transparent text-blue-950 hover:bg-[#003a63] hover:text-white'
              >
                <Plus className='h-3 w-3' />
                <span>New</span>
              </Button>
            </div>
            <div className='-mt-4 mr-4 flex items-center gap-2'>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Maximize2 className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Minimize2 className='h-3 w-3' />
              </Button>
            </div>
          </div>

          <div className='px-4 py-2'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <input
                type='text'
                placeholder='Search suppliers by name or other details'
                value={vendorSearchQuery}
                onChange={handleVendorSearchChange}
                className='w-full rounded-lg border border-gray-300 py-2 pl-10 pr-10'
              />
              {vendorSearchQuery && (
                <X
                  className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-400'
                  onClick={clearVendorSearch}
                />
              )}
            </div>
          </div>

          <div className='overflow-x-auto'>
            <div className='max-h-[400px] overflow-auto'>
              <Table className='min-w-[800px]'>
                <TableHeader>
                  <TableRow className='bg-white hover:bg-gray-100'>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      NO.
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Name
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Location Code
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Address
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      City
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {showVendorSearchResults ? (
                    companySearchLoading ? (
                      <TableRow>
                        <TableCell colSpan={5} className='p-4 text-center'>
                          Loading...
                        </TableCell>
                      </TableRow>
                    ) : companySearchError ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className='p-4 text-center text-red-500'
                        >
                          {companySearchError}
                        </TableCell>
                      </TableRow>
                    ) : companySearchResults.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className='p-4 text-center'>
                          No suppliers found
                        </TableCell>
                      </TableRow>
                    ) : (
                      (() => {
                        const filteredCompanies = companySearchResults.filter(
                          company =>
                            company.users?.some(u => u.role === 'supplier')
                        )
                        return filteredCompanies.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className='p-4 text-center'>
                              No suppliers found
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredCompanies.map((company, index) => (
                            <Fragment key={index}>
                              <TableRow
                                onClick={() => handleSelectVendor(company)}
                                className='bg-[#EEEEEE] hover:cursor-pointer hover:bg-[#e5f0ff]'
                              >
                                <TableCell className='rounded-l-xl px-2 py-3 text-sm'>
                                  {company._id}
                                </TableCell>
                                <TableCell className='px-2 py-3 text-sm'>
                                  {company.name}
                                </TableCell>
                                <TableCell className='px-2 py-3 text-sm'>
                                  {''}
                                </TableCell>
                                <TableCell className='px-2 py-3 text-sm'>
                                  {''}
                                </TableCell>
                                <TableCell className='rounded-r-xl px-2 py-3 text-sm'>
                                  {''}
                                </TableCell>
                              </TableRow>
                              <tr>
                                <td
                                  colSpan={5}
                                  className='h-2 bg-transparent'
                                ></td>
                              </tr>
                            </Fragment>
                          ))
                        )
                      })()
                    )
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className='p-4 text-center'>
                        Start searching for suppliers
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <DialogFooter className='flex justify-end gap-2 border-t p-4'>
            <Button variant='outline' onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className='bg-[#00264c] hover:bg-[#003a63]'
              onClick={() => setIsDialogOpen(false)}
            >
              Ok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DocumentUploadDialog
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onSubmit={handleDialogSubmit}
        mode={uploadMode}
        lineIndex={currentLineIndex}
      />
      {currentLineForCustom !== null && (
        <Dialog open={currentLineForCustom !== null} onOpenChange={() => setCurrentLineForCustom(null)}>
          <DialogContent>
            <DialogTitle>Manage Custom Fields for Line {currentLineForCustom + 1}</DialogTitle>
            <CustomFieldManager
              fields={formData.orderLines[currentLineForCustom].customFields}
              onFieldsChange={(newFields) => {
                const updatedLines = [...formData.orderLines];
                updatedLines[currentLineForCustom].customFields = newFields;
                setFormData({ ...formData, orderLines: updatedLines });
              }}
            />
            <Button onClick={() => setCurrentLineForCustom(null)}>Close</Button>
          </DialogContent>
        </Dialog>
      )}

    </div>
  )
}