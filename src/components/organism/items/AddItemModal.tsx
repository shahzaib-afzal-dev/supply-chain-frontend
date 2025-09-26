'use client';
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import Image from 'next/image';
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg';
import { useAppDispatch } from '@/store/hooks';
import { toast } from 'react-toastify';
import { CreateMaterialPayload, CreateAttributesPayload, CreateSupplierPayload } from '@/store/modules/items/types';
import { createMaterialAsync, createAttributesAsync, createSupplierAsync } from '@/store/modules/items/thunks';
import { CirclePlus } from 'lucide-react';
import { Material, Attributes, Supplier } from '@/store/modules/items/types';
type TransportType = 'Material' | 'Attributes' | 'Supplier';
interface AddItemModalProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    onAddSuccess: () => void;
    initialType?: TransportType;
}
const AddItemModal: React.FC<AddItemModalProps> = ({ isOpen, setIsOpen, onAddSuccess, initialType = 'Material' }) => {
    const dispatch = useAppDispatch();
    const [activeType, setActiveType] = useState<TransportType>(initialType);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [loading, setLoading] = useState(false);
    const [materialData, setMaterialData] = useState<CreateMaterialPayload>({
        itemNumber: '',
        name: '',
        category: '',
        brand: '',
        unitOfMeasure: '',
        countryOfOrigin: '',
        netWeight: 0,
        weightUnit: '',
        material: {
            MATNR: '',
            LAEDA: '',
            LVORM: '',
            MTART: '',
            MATKL: '',
            BISMT: '',
            MEINS: '',
            BRGEW: 0,
            NTGEW: 0,
            GEWEI: '',
            VOLUM: 0,
            VOLEH: '',
            GROES: '',
            EAN11: '',
            XCHPF: '',
            LAENG: 0,
            BREIT: 0,
            HOEHE: null,
            MEABM: '',
            MSTAE: '',
            MSTAV: '',
            MSTDE: '',
            MSTDV: '',
            PROD_ID: ''
        },
        SYS_ACTIVE: '',
        SYS_USER: '',
        SYS_HANDLER: '',
        SYS_DTINS: '',
        SYS_DTUPD: '',
        status: 'Not Completed',
        itemStatus: 'Pending'
    });
    const [attributesData, setAttributesData] = useState<CreateAttributesPayload>({
        itemNumber: '',
        attributes: {
            EDI_DC40: { value1: '', value2: '', value3: '' },
            E1LFA1M: { value1: '', value2: '', value3: '' },
            E1LFA1M_E1LFB1M: { value1: '', value2: '', value3: '' },
            E1LFA1M_E1LFM1M: { value1: '', value2: ''},
            E1LFA1M_E1LFASM: { value1: '', value2: '', value3: '' },
            E1LFA1M_E1LFBKM: { value1: '', value2: '', value3: '' }
        },
        status: 'Not Completed',
        itemStatus: 'Pending'
    });
    const [supplierData, setSupplierData] = useState<CreateSupplierPayload>({
        itemNumber: '',
        supplier: {
            KUNNR: '',
            LIFNR: '',
            KTOKD: '',
            LAND1: '',
            NAME1: '',
            NAME2: '',
            ORT01: '',
            PSTLZ: '',
            REGIO: '',
            STRAS: '',
            STCEG: '',
            STKZN: '',
            AUFSD: '',
            LIFSD: '',
            TELF1: '',
            TELF2: ''
        },
        SYS_ACTIVE: '',
        SYS_HANDLER: '',
        SYS_DTINS: '',
        status: 'Not Completed',
        itemStatus: 'Pending'
    });
    const buttons = [
        { type: 'Material' as const, label: 'Material' },
        { type: 'Attributes' as const, label: 'Attributes' },
        { type: 'Supplier' as const, label: 'Supplier' }
    ];
    const handleMaterialChange = (field: keyof CreateMaterialPayload | keyof Material, value: string | number | null, nested?: 'material') => {
        setMaterialData((prev) => {
            if (nested) {
                return {
                    ...prev,
                    material: { ...prev.material, [field]: value }
                };
            }
            return { ...prev, [field]: value };
        });
    };
    const handleAttributesChange = (group: keyof Attributes, subField: 'value1' | 'value2' | 'value3', value: string) => {
        setAttributesData((prev) => ({
            ...prev,
            attributes: {
                ...prev.attributes,
                [group]: {
                    ...prev.attributes[group],
                    [subField]: value
                }
            }
        }));
    };
    const handleSupplierChange = (field: keyof CreateSupplierPayload | keyof Supplier, value: string, nested?: 'supplier') => {
        setSupplierData((prev) => {
            if (nested) {
                return {
                    ...prev,
                    supplier: { ...prev.supplier, [field]: value }
                };
            }
            return { ...prev, [field]: value };
        });
    };
    const handleSubmit = async () => {
        if (!acceptTerms) {
            toast.error('Please accept terms and conditions');
            return;
        }
        let currentData;
        if (activeType === 'Material') {
            currentData = materialData;
        } else if (activeType === 'Attributes') {
            currentData = attributesData;
        } else {
            currentData = supplierData;
        }
        if (!currentData.itemNumber) {
            toast.error('Item Number is required');
            return;
        }
        setLoading(true);
        try {
            if (activeType === 'Material') {
                await dispatch(createMaterialAsync(materialData)).unwrap();
            } else if (activeType === 'Attributes') {
                await dispatch(createAttributesAsync(attributesData)).unwrap();
            } else {
                await dispatch(createSupplierAsync(supplierData)).unwrap();
            }
            toast.success('New item added!');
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
            <DialogContent className="sm:max-w-[1000px] max-h-[80vh] rounded-[32px] px-2 p-0 border-none gap-0 bg-white">
                <div className="bg-primary py-4 px-6 rounded-t-[32px] shadow-md relative">
                    <DialogHeader>
                        <DialogTitle className="text-lg text-white font-medium">{activeType.toUpperCase()}</DialogTitle>
                    </DialogHeader>
                </div>
                <div className="flex ml-5 mt-4 mb-4 gap-1 border shipmentTabsContainer shadow-md px-2 w-fit rounded-full">
                    {buttons.map(({ type, label }) => (
                        <div key={type} className="flex gap-1 pt-1">
                            <Button
                                className={`rounded-full px-2 ${activeType === type ? 'shipmentTabsButton text-white' : 'bg-transparent text-blue-900'} ${type !== 'Supplier' ? 'border-r' : ''}`}
                                onClick={() => setActiveType(type)}
                            >
                                {type === 'Material' && <CirclePlus className="mr-2 h-4 w-4" />}
                                {label}
                            </Button>
                            {type !== 'Supplier' && <Image src={tabBorderSvg} alt="border" />}
                        </div>
                    ))}
                </div>
                <div className="p-5 max-h-[500px] overflow-y-auto">
                    {activeType === 'Material' && (
                        <>
                            <p className="text-sm text-gray-600 mb-4">Put your data according to these fields</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Item Number</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.itemNumber}
                                                onChange={(e) => handleMaterialChange('itemNumber', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Name</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.name}
                                                onChange={(e) => handleMaterialChange('name', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Category</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.category}
                                                onChange={(e) => handleMaterialChange('category', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Brand</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.brand}
                                                onChange={(e) => handleMaterialChange('brand', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Unit of Measure</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.unitOfMeasure}
                                                onChange={(e) => handleMaterialChange('unitOfMeasure', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Country of Origin</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.countryOfOrigin}
                                                onChange={(e) => handleMaterialChange('countryOfOrigin', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Net Weight</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="number"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.netWeight.toString()}
                                                onChange={(e) => handleMaterialChange('netWeight', Number(e.target.value))}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Weight Unit</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.weightUnit}
                                                onChange={(e) => handleMaterialChange('weightUnit', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MATNR</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MATNR}
                                                onChange={(e) => handleMaterialChange('MATNR', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">LAEDA</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="date"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.LAEDA}
                                                onChange={(e) => handleMaterialChange('LAEDA', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">LVORM</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.LVORM}
                                                onChange={(e) => handleMaterialChange('LVORM', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MTART</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MTART}
                                                onChange={(e) => handleMaterialChange('MTART', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MATKL</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MATKL}
                                                onChange={(e) => handleMaterialChange('MATKL', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">BISMT</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.BISMT}
                                                onChange={(e) => handleMaterialChange('BISMT', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MEINS</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MEINS}
                                                onChange={(e) => handleMaterialChange('MEINS', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">BRGEW</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="number"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.BRGEW.toString()}
                                                onChange={(e) => handleMaterialChange('BRGEW', Number(e.target.value), 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">NTGEW</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="number"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.NTGEW.toString()}
                                                onChange={(e) => handleMaterialChange('NTGEW', Number(e.target.value), 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">GEWEI</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.GEWEI}
                                                onChange={(e) => handleMaterialChange('GEWEI', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">VOLUM</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="number"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.VOLUM.toString()}
                                                onChange={(e) => handleMaterialChange('VOLUM', Number(e.target.value), 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">VOLEH</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.VOLEH}
                                                onChange={(e) => handleMaterialChange('VOLEH', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">GROES</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.GROES}
                                                onChange={(e) => handleMaterialChange('GROES', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">EAN11</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.EAN11}
                                                onChange={(e) => handleMaterialChange('EAN11', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">XCHPF</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.XCHPF}
                                                onChange={(e) => handleMaterialChange('XCHPF', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">LAENG</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="number"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.LAENG.toString()}
                                                onChange={(e) => handleMaterialChange('LAENG', Number(e.target.value), 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">BREIT</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="number"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.BREIT.toString()}
                                                onChange={(e) => handleMaterialChange('BREIT', Number(e.target.value), 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">HOEHE</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="number"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.HOEHE?.toString() ?? ''}
                                                onChange={(e) => handleMaterialChange('HOEHE', e.target.value ? Number(e.target.value) : null, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MEABM</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MEABM}
                                                onChange={(e) => handleMaterialChange('MEABM', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MSTAE</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MSTAE}
                                                onChange={(e) => handleMaterialChange('MSTAE', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MSTAV</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MSTAV}
                                                onChange={(e) => handleMaterialChange('MSTAV', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_ACTIVE</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.SYS_ACTIVE}
                                                onChange={(e) => handleMaterialChange('SYS_ACTIVE', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_USER</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.SYS_USER}
                                                onChange={(e) => handleMaterialChange('SYS_USER', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_HANDLER</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.SYS_HANDLER}
                                                onChange={(e) => handleMaterialChange('SYS_HANDLER', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_DTINS</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="datetime-local"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.SYS_DTINS}
                                                onChange={(e) => handleMaterialChange('SYS_DTINS', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_DTUPD</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="datetime-local"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.SYS_DTUPD}
                                                onChange={(e) => handleMaterialChange('SYS_DTUPD', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MSTDE</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MSTDE}
                                                onChange={(e) => handleMaterialChange('MSTDE', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">MSTDV</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.MSTDV}
                                                onChange={(e) => handleMaterialChange('MSTDV', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">PROD_ID</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={materialData.material.PROD_ID}
                                                onChange={(e) => handleMaterialChange('PROD_ID', e.target.value, 'material')}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                    {activeType === 'Attributes' && (
                        <>
                            <p className="text-sm text-gray-600 mb-4">
                                Put your data according to these fields
                            </p>
                            <div className="space-y-4">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">Item Number</p>
                                    <div className="bg-gray-100 rounded-md px-3 py-2">
                                        <input
                                            type="text"
                                            className="bg-transparent outline-none w-full text-sm px-1"
                                            value={attributesData.itemNumber}
                                            onChange={(e) =>
                                                setAttributesData((prev) => ({
                                                    ...prev,
                                                    itemNumber: e.target.value,
                                                }))
                                            }
                                        />
                                    </div>
                                </div>
                                {[
                                    { label: 'EDI_DC40', key: 'EDI_DC40', hasValue3: true },
                                    { label: 'E1LFA1M', key: 'E1LFA1M', hasValue3: true },
                                    { label: 'E1LFA1M - E1LFB1M', key: 'E1LFA1M_E1LFB1M', hasValue3: true },
                                    { label: 'E1LFA1M - E1LFM1M', key: 'E1LFA1M_E1LFM1M', hasValue3: false },
                                    { label: 'E1LFA1M - E1LFASM', key: 'E1LFA1M_E1LFASM', hasValue3: true },
                                    { label: 'E1LFA1M - E1LFBKM', key: 'E1LFA1M_E1LFBKM', hasValue3: true },
                                ].map((row) => (
                                    <div key={row.key} className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">{row.label}</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2 flex items-center">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none flex-1 text-sm px-1"
                                                value={attributesData.attributes[row.key].value1}
                                                onChange={(e) =>
                                                    handleAttributesChange(row.key, 'value1', e.target.value)
                                                }
                                            />
                                            <div className="mx-2 w-px h-6 bg-gradient-to-b from-transparent via-gray-400 to-transparent" />
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none flex-1 text-sm px-1"
                                                value={attributesData.attributes[row.key].value2}
                                                onChange={(e) =>
                                                    handleAttributesChange(row.key, 'value2', e.target.value)
                                                }
                                            />
                                            {row.hasValue3 && (
                                                <>
                                                    <div className="mx-2 w-px h-6 bg-gradient-to-b from-transparent via-gray-400 to-transparent" />
                                                    <input
                                                        type="text"
                                                        className="bg-transparent outline-none flex-1 text-sm px-1"
                                                        value={attributesData.attributes[row.key].value3}
                                                        onChange={(e) =>
                                                            handleAttributesChange(row.key, 'value3', e.target.value)
                                                        }
                                                    />
                                                </>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                    {activeType === 'Supplier' && (
                        <>
                            <p className="text-sm text-gray-600 mb-4">
                                Put your data according to these fields
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-4">
                                      <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">Item Number</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.itemNumber}
                                                onChange={(e) => handleSupplierChange('itemNumber', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">KUNNR</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.KUNNR}
                                                onChange={(e) =>
                                                    handleSupplierChange("KUNNR", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">KTOKD</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.KTOKD}
                                                onChange={(e) =>
                                                    handleSupplierChange("KTOKD", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">NAME1</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.NAME1}
                                                onChange={(e) =>
                                                    handleSupplierChange("NAME1", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">ORT01</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.ORT01}
                                                onChange={(e) =>
                                                    handleSupplierChange("ORT01", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">REGIO</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.REGIO}
                                                onChange={(e) =>
                                                    handleSupplierChange("REGIO", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">STCEG</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.STCEG}
                                                onChange={(e) =>
                                                    handleSupplierChange("STCEG", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">AUFSD</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.AUFSD}
                                                onChange={(e) =>
                                                    handleSupplierChange("AUFSD", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_ACTIVE</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.SYS_ACTIVE}
                                                onChange={(e) =>
                                                    handleSupplierChange("SYS_ACTIVE", e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_DTINS</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="datetime-local"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.SYS_DTINS}
                                                onChange={(e) =>
                                                    handleSupplierChange("SYS_DTINS", e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">LIFNR</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.LIFNR}
                                                onChange={(e) =>
                                                    handleSupplierChange("LIFNR", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">LAND1</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.LAND1}
                                                onChange={(e) =>
                                                    handleSupplierChange("LAND1", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">NAME2</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.NAME2}
                                                onChange={(e) =>
                                                    handleSupplierChange("NAME2", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">PSTLZ</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.PSTLZ}
                                                onChange={(e) =>
                                                    handleSupplierChange("PSTLZ", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">STRAS</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.STRAS}
                                                onChange={(e) =>
                                                    handleSupplierChange("STRAS", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">STKZN</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.STKZN}
                                                onChange={(e) =>
                                                    handleSupplierChange("STKZN", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">LIFSD</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.LIFSD}
                                                onChange={(e) =>
                                                    handleSupplierChange("LIFSD", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">SYS_HANDLER</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.SYS_HANDLER}
                                                onChange={(e) =>
                                                    handleSupplierChange("SYS_HANDLER", e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">TELF1</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.TELF1}
                                                onChange={(e) =>
                                                    handleSupplierChange("TELF1", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">TELF2</p>
                                        <div className="bg-gray-100 rounded-md px-3 py-2">
                                            <input
                                                type="text"
                                                className="bg-transparent outline-none w-full text-sm px-1"
                                                value={supplierData.supplier.TELF2}
                                                onChange={(e) =>
                                                    handleSupplierChange("TELF2", e.target.value, "supplier")
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
              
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
        </Dialog>
    );
};
export default AddItemModal;