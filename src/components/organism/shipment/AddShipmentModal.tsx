'use client';
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useAppDispatch } from '@/store/hooks';
import { toast } from 'react-toastify';
import { CreateShipmentPayload } from '@/store/modules/shipments/types';
import { createShipmentAsync, addShipmentDocumentAsync } from '@/store/modules/shipments/thunks';
import { CirclePlus, Trash2 } from 'lucide-react';
import SelectOrderModal from './modals/SelectOrderModal';
import SelectLineModal from './modals/SelectLineModal';
import { PurchaseOrder, Line } from '@/store/modules/purchaseorder/types';

type Errors = Partial<Record<keyof CreateShipmentPayload, string>>;
type DocError = Partial<Record<'name' | 'type' | 'url' | 'description', string>>;

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface AddShipmentModalProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    onAddSuccess: () => void;
}

const AddShipmentModal: React.FC<AddShipmentModalProps> = ({ isOpen, setIsOpen, onAddSuccess }) => {
    const dispatch = useAppDispatch();
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isSelectOrderOpen, setIsSelectOrderOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(null);
    const [isSelectLineOpen, setIsSelectLineOpen] = useState(false);
    const [errors, setErrors] = useState<Errors>({});
    const [documentErrors, setDocumentErrors] = useState<DocError[]>([]);
    const [shipmentData, setShipmentData] = useState<CreateShipmentPayload>({
        purchaseOrder: '',
        lineId: '',
        shipmentNumber: '',
        departureFrom: '',
        dispatchedAt: '',
        nextDestination: '',
        finalDestination: '',
        scheduledDeliveryDate: '',
        process: '',
        carrier: '',
        type: 'Ocean',
        blNumber: '',
        airWaybill: '',
        numberOfPieces: 0,
        forwarder: '',
        cargo: '',
        cbm: 0,
        items: [],
        documents: []
    });

    const handleChange = (field: keyof CreateShipmentPayload, value: string | number) => {
        setShipmentData((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

    const addItem = () => {
        setShipmentData((prev) => ({
            ...prev,
            items: [...prev.items, { itemId: '', quantity: 0, description: '' }]
        }));
    };

    const updateItem = (index: number, field: 'itemId' | 'quantity' | 'description', value: string | number) => {
        setShipmentData((prev) => {
            const newItems = [...prev.items];
            newItems[index] = { ...newItems[index], [field]: value };
            return { ...prev, items: newItems };
        });
    };

    const removeItem = (index: number) => {
        setShipmentData((prev) => ({
            ...prev,
            items: prev.items.filter((_, i) => i !== index)
        }));
    };

    const addDocument = () => {
        setShipmentData((prev) => ({
            ...prev,
            documents: [...(prev.documents || []), { name: '', url: '', type: 'General', date: new Date().toISOString(), description: '', file: undefined }]
        }));
        setDocumentErrors((prev) => [...prev, {}]);
    };

    const updateDocument = (index: number, field: 'name' | 'url' | 'type' | 'description', value: string | File) => {
        setShipmentData((prev) => {
            const newDocuments = [...(prev.documents || [])];
            if (field === 'url' && value instanceof File) {
                console.log('Selected file:', value);
                newDocuments[index] = { ...newDocuments[index], file: value, url: value.name };
            } else if (typeof value === 'string') {
                newDocuments[index] = { ...newDocuments[index], [field]: value };
            }
            return { ...prev, documents: newDocuments };
        });
        setDocumentErrors((prev) => {
            const newDocErrors = [...prev];
            newDocErrors[index] = { ...newDocErrors[index], [field]: undefined }; // Clear error for this field
            return newDocErrors;
        });
    };

    const removeDocument = (index: number) => {
        setShipmentData((prev) => ({
            ...prev,
            documents: (prev.documents || []).filter((_, i) => i !== index)
        }));
        setDocumentErrors((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        const validTypes = ['Ocean', 'Rail', 'Air', 'LCL', 'Road'];
        const newErrors: Errors = {};
        const newDocumentErrors: DocError[] = Array(shipmentData.documents?.length || 0).fill({});

        // Validate main fields (add checks for all required strings and numbers)
        if (!shipmentData.purchaseOrder) newErrors.purchaseOrder = 'Required';
        if (!shipmentData.lineId) newErrors.lineId = 'Required';
        if (!shipmentData.shipmentNumber) newErrors.shipmentNumber = 'Required';
        if (!shipmentData.departureFrom) newErrors.departureFrom = 'Required';
        if (!shipmentData.dispatchedAt) newErrors.dispatchedAt = 'Required';
        if (!shipmentData.nextDestination) newErrors.nextDestination = 'Required';
        if (!shipmentData.finalDestination) newErrors.finalDestination = 'Required';
        if (!shipmentData.scheduledDeliveryDate) newErrors.scheduledDeliveryDate = 'Required';
        if (!shipmentData.process) newErrors.process = 'Required';
        if (!shipmentData.carrier) newErrors.carrier = 'Required';
        if (!validTypes.includes(shipmentData.type ?? '')) newErrors.type = 'Invalid type';
        if (!shipmentData.blNumber && shipmentData.type === 'Ocean') newErrors.blNumber = 'Required for Ocean';  // Conditional
        if (!shipmentData.airWaybill && shipmentData.type === 'Air') newErrors.airWaybill = 'Required for Air';  // Conditional
        if ((shipmentData.numberOfPieces ?? 0) <= 0) newErrors.numberOfPieces = 'Must be greater than 0';
        if (!shipmentData.forwarder) newErrors.forwarder = 'Required';
        if (!shipmentData.cargo) newErrors.cargo = 'Required';
        if ((shipmentData.cbm ?? 0) <= 0) newErrors.cbm = 'Must be greater than 0';

        // Validate documents (if any)
        if (shipmentData.documents && shipmentData.documents.length > 0) {
            shipmentData.documents.forEach((doc, index) => {
                if (!doc.name) {
                    newDocumentErrors[index] = { ...newDocumentErrors[index], name: 'Required' };
                }
                if (!doc.type) {
                    newDocumentErrors[index] = { ...newDocumentErrors[index], type: 'Required' };
                }
                if (!doc.file) {
                    newDocumentErrors[index] = { ...newDocumentErrors[index], url: 'Required' };
                }
            });
        }

        // Set errors and check if any exist
        setErrors(newErrors);
        setDocumentErrors(newDocumentErrors);

        const hasMainErrors = Object.keys(newErrors).length > 0;
        const hasDocErrors = newDocumentErrors.some((docErr) => Object.keys(docErr).length > 0);

        if (hasMainErrors || hasDocErrors || !acceptTerms) {
            if (!acceptTerms) toast.error('Please accept terms and conditions');
            if (hasMainErrors || hasDocErrors) toast.error('Please fill all required fields');
            return;
        }

        setLoading(true);
        try {
            const creationPayload = { ...shipmentData, documents: [] };
            const createResponse = await dispatch(createShipmentAsync(creationPayload)).unwrap();
            const shipmentId = createResponse.shipment?._id || createResponse._id;

            if (!shipmentId) {
                throw new Error('Shipment ID not found in response');
            }

            if (shipmentData.documents && shipmentData.documents.length > 0) {
                for (const doc of shipmentData.documents) {
                    await dispatch(addShipmentDocumentAsync({ id: shipmentId, document: doc })).unwrap();
                }
                toast.success('Documents uploaded successfully!');
            }

            toast.success('New shipment added!');
            setShipmentData({
                purchaseOrder: '',
                lineId: '',
                shipmentNumber: '',
                departureFrom: '',
                dispatchedAt: '',
                nextDestination: '',
                finalDestination: '',
                scheduledDeliveryDate: '',
                process: '',
                carrier: '',
                type: 'Ocean',
                blNumber: '',
                airWaybill: '',
                numberOfPieces: 0,
                forwarder: '',
                cargo: '',
                cbm: 0,
                items: [],
                documents: []
            });
            setSelectedOrder(null);
            setAcceptTerms(false);
            setErrors({});  // Clear errors on success
            setDocumentErrors([]);  // Clear document errors
            onAddSuccess();
            setIsOpen(false);
        } catch (error) {
            toast.error(String(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="max-w-[90vw] sm:max-w-[1000px] max-h-[80vh] flex flex-col overflow-y-auto rounded-[32px] px-2 p-0 border-none bg-white">
                <div className="bg-primary py-4 px-6 rounded-t-[32px] shadow-md relative">
                    <DialogHeader>
                        <DialogTitle className="text-lg text-white font-medium">SHIPMENT</DialogTitle>
                    </DialogHeader>
                </div>
                <div className="flex-1 p-5 overflow-y-auto">
                    <p className="text-sm text-gray-600 mb-4">Put your data according to these fields</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Purchase Order</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 relative ${errors.purchaseOrder ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1 pr-8"
                                        value={shipmentData.purchaseOrder}
                                        onChange={(e) => handleChange('purchaseOrder', e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-2 top-[40%] -translate-y-1/2 text-gray-500 text-xl"
                                        onClick={() => setIsSelectOrderOpen(true)}
                                    >
                                        ...
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Line ID</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 relative ${errors.lineId ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1 pr-8"
                                        value={shipmentData.lineId}
                                        onChange={(e) => handleChange('lineId', e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-2 top-[40%] -translate-y-1/2 text-gray-500 text-xl"
                                        onClick={() => {
                                            if (selectedOrder) {
                                                setIsSelectLineOpen(true);
                                            } else {
                                                toast.error('Please select a Purchase Order first');
                                            }
                                        }}
                                    >
                                        ...
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Shipment Number</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.shipmentNumber ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.shipmentNumber}
                                        onChange={(e) => handleChange('shipmentNumber', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Departure From</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.departureFrom ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.departureFrom}
                                        onChange={(e) => handleChange('departureFrom', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Dispatched At</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.dispatchedAt ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="date"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.dispatchedAt}
                                        onChange={(e) => handleChange('dispatchedAt', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Next Destination</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.nextDestination ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.nextDestination}
                                        onChange={(e) => handleChange('nextDestination', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Final Destination</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.finalDestination ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.finalDestination}
                                        onChange={(e) => handleChange('finalDestination', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Scheduled Delivery Date</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.scheduledDeliveryDate ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="date"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.scheduledDeliveryDate}
                                        onChange={(e) => handleChange('scheduledDeliveryDate', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Process</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.process ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.process}
                                        onChange={(e) => handleChange('process', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Carrier</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.carrier ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.carrier}
                                        onChange={(e) => handleChange('carrier', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Type</p>
                                <div className={`bg-gray-100 rounded-md px-3 ${errors.type ? 'border border-red-500' : ''}`}>
                                    <Select
                                        value={shipmentData.type}
                                        onValueChange={(value) => handleChange('type', value)}
                                    >
                                        <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                                            <SelectValue />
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
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">BL Number</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.blNumber ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.blNumber}
                                        onChange={(e) => handleChange('blNumber', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Air Waybill</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.airWaybill ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.airWaybill}
                                        onChange={(e) => handleChange('airWaybill', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Number of Pieces</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.numberOfPieces ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="number"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.numberOfPieces !== undefined ? shipmentData.numberOfPieces.toString() : '0'}
                                        onChange={(e) => handleChange('numberOfPieces', e.target.value === '' ? 0 : Number(e.target.value))}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Forwarder</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.forwarder ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.forwarder}
                                        onChange={(e) => handleChange('forwarder', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Cargo</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.cargo ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.cargo}
                                        onChange={(e) => handleChange('cargo', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">CBM</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.cbm ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="number"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={shipmentData.cbm !== undefined ? shipmentData.cbm.toString() : '0'}
                                        onChange={(e) => handleChange('cbm', e.target.value === '' ? 0 : Number(e.target.value))}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-sm font-medium">Items</p>
                            <Button onClick={addItem} className="rounded-full">
                                <CirclePlus className="mr-2 h-4 w-4" /> Add Item
                            </Button>
                        </div>
                        {shipmentData.items.map((item, index) => (
                            <div key={index} className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4 items-end">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">Item ID</p>
                                    <div className="bg-gray-100 rounded-md px-3 py-2">
                                        <input
                                            type="text"
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            value={item.itemId}
                                            onChange={(e) => updateItem(index, 'itemId', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">Quantity</p>
                                    <div className="bg-gray-100 rounded-md px-3 py-2">
                                        <input
                                            type="number"
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            value={item.quantity.toString()}
                                            onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))}
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">Description</p>
                                    <div className="bg-gray-100 rounded-md px-3 py-2">
                                        <input
                                            type="text"
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            value={item.description}
                                            onChange={(e) => updateItem(index, 'description', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <Button
                                    variant="destructive"
                                    onClick={() => removeItem(index)}
                                    className="w-10 h-10 p-0 flex items-center justify-center"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8">
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-sm font-medium">Documents</p>
                            <Button onClick={addDocument} className="rounded-full">
                                <CirclePlus className="mr-2 h-4 w-4" /> Add Document
                            </Button>
                        </div>
                        {shipmentData.documents?.map((doc, index) => (
                            <div key={index} className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-4 items-end">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">Name</p>
                                    <div className={`bg-gray-100 rounded-md px-3 py-2 ${documentErrors[index]?.name ? 'border border-red-500' : ''}`}>
                                        <input
                                            type="text"
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            value={doc.name}
                                            onChange={(e) => updateDocument(index, 'name', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">URL</p>
                                    <div className={`bg-gray-100 rounded-md px-3 py-2 ${documentErrors[index]?.url ? 'border border-red-500' : ''}`}>
                                        <input
                                            type="file"
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    updateDocument(index, 'url', file);
                                                }
                                            }}
                                        />
                                        {doc.url && <span className="text-xs text-gray-500">{doc.url}</span>}
                                    </div>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">Type</p>
                                    <div className={`bg-gray-100 rounded-md px-3 py-2 ${documentErrors[index]?.type ? 'border border-red-500' : ''}`}>
                                        <select
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            value={doc.type}
                                            onChange={(e) => updateDocument(index, 'type', e.target.value as 'Invoice' | 'Shipping' | 'Contract' | 'General' | 'Custom Clearance')}
                                        >
                                            <option value="Invoice">Invoice</option>
                                            <option value="Shipping">Shipping</option>
                                            <option value="Contract">Contract</option>
                                            <option value="General">General</option>
                                            <option value="Custom Clearance">Custom Clearance</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">Description</p>
                                    <div className={`bg-gray-100 rounded-md px-3 py-2 ${documentErrors[index]?.description ? 'border border-red-500' : ''}`}>
                                        <input
                                            type="text"
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            value={doc.description || ''}
                                            onChange={(e) => updateDocument(index, 'description', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <Button
                                    variant="destructive"
                                    onClick={() => removeDocument(index)}
                                    className="w-10 h-10 p-0 flex items-center justify-center"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-4 ml-5 border-t flex justify-between items-center">
                    <div className="flex items-center -ml-4">
                        <Checkbox id="terms" checked={acceptTerms} onCheckedChange={(checked) => setAcceptTerms(!!checked)} />
                        <label htmlFor="terms" className="ml-2 text-sm text-gray-600">Accept terms and condition</label>
                    </div>
                    <div className="flex space-x-2">
                        <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                        <Button onClick={handleSubmit} disabled={loading || !acceptTerms}>
                            {loading ? 'Sending...' : 'Send'}
                        </Button>
                    </div>
                </div>
            </DialogContent>
            <SelectOrderModal
                isOpen={isSelectOrderOpen}
                onOpenChange={setIsSelectOrderOpen}
                onSelectOrder={(order: PurchaseOrder) => {
                    setSelectedOrder(order);
                    handleChange('purchaseOrder', order._id);
                    setIsSelectOrderOpen(false);
                }}
            />
            <SelectLineModal
                isOpen={isSelectLineOpen}
                onOpenChange={setIsSelectLineOpen}
                lines={selectedOrder?.lines || []}
                onSelectLine={(line: Line) => {
                    handleChange('lineId', line._id || line.position);
                    setIsSelectLineOpen(false);
                }}
            />
        </Dialog>
    );
};

export default AddShipmentModal;