'use client';
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useAppDispatch } from '@/store/hooks';
import { toast } from 'react-toastify';
// import { Doc } from '@/store/modules/product/types';
// import { CreateProductDevelopmentPayload, AddDocumentPayload } from '@/store/modules/product/thunks';
// import { createProductDevelopmentAsync, addDocumentAsync } from '@/store/modules/product/thunks';
import { Doc, CreateProductDevelopmentPayload, AddDocumentPayload } from '@/store/modules/product/types';  // All from types.ts now
import { createProductDevelopmentAsync, addDocumentAsync } from '@/store/modules/product/thunks';
import { CirclePlus, Trash2, Flag } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { getCountries } from '@/utils/locationData';
import { useSelector } from 'react-redux';
import { getSuppliersAsync } from '@/store/modules/suppliers/thunks';
import { selectSuppliers } from '@/store/modules/suppliers/selectors';
import { SupplierUser } from '@/store/modules/suppliers/types';

type Errors = Partial<Record<keyof CreateProductDevelopmentPayload | 'vendorId', string>>;
type DocError = Partial<Record<'name' | 'type' | 'url' | 'description', string>>;

interface LocalDoc extends Omit<Doc, '_id' | 'publicId' | 'size' | 'format' | 'originalName' | 'fileExtension'> {
    file?: File;
}

interface AddProductDevelopmentModalProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    onAddSuccess: () => void;
}

type ProductState = Omit<CreateProductDevelopmentPayload, 'documents'> & { documents: LocalDoc[]; vendorId?: string };

const AddProductDevelopmentModal: React.FC<AddProductDevelopmentModalProps> = ({ isOpen, setIsOpen, onAddSuccess }) => {
    const dispatch = useAppDispatch();

    const suppliers = useSelector(selectSuppliers);

interface ExtendedSupplierUser extends SupplierUser {
    companyName: string;
}

const allUsers: ExtendedSupplierUser[] = suppliers.flatMap(supplier =>
    supplier.supplierUsers.map(user => ({ ...user, companyName: supplier.companyName }))
);

    const [acceptTerms, setAcceptTerms] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Errors>({});
    const [documentErrors, setDocumentErrors] = useState<DocError[]>([]);
    const [countries, setCountries] = useState<{ id: string; name: string }[]>([]);
    const [productData, setProductData] = useState<ProductState>({
    vendor: '',
    destinationCountry: '',
    brand: '',
    originalSamplesAvailable: 'Yes',
    retailOrOnline: 'Retail',
    accountable: '',
    status: 'Pending',
    reference1: '',
    reference2: '',
    deadline: '',
    type: 'Legenda',
    description: '',
    notes: '',
    progress: 0,
    vendorId: '',  // Add this
    documents: []  // LocalDoc[]
});

    useEffect(() => {
        const loadedCountries = getCountries();
        setCountries(loadedCountries);
    }, []);


    useEffect(() => {
    if (isOpen) {
        dispatch(getSuppliersAsync({ page: 1, limit: 100 }));
    }
}, [isOpen, dispatch]);
    const handleChange = (field: keyof Omit<CreateProductDevelopmentPayload, 'documents' | 'createdBy' | 'companyId'>, value: string | number) => {  // Optional fields like createdBy/companyId not in form
        setProductData((prev: ProductState) => ({ ...prev, [field]: value }));
        setErrors((prev: Errors) => ({ ...prev, [field]: undefined }));
    };

    const addDocument = () => {
        const newDoc: LocalDoc = { name: '', url: '', type: 'General', description: '' };
        setProductData((prev: ProductState) => ({
            ...prev,
            documents: [...(prev.documents || []), newDoc]
        }));
        setDocumentErrors((prev: DocError[]) => [...prev, {}]);
    };

    const updateDocument = (index: number, field: 'name' | 'url' | 'type' | 'description', value: string | File) => {
        setProductData((prev: ProductState) => {
            const newDocuments = [...(prev.documents || [])];
            if (field === 'url' && value instanceof File) {
                console.log('Selected file:', value);
                newDocuments[index] = { ...newDocuments[index], file: value, url: value.name } as LocalDoc;
            } else if (typeof value === 'string') {
                newDocuments[index] = { ...newDocuments[index], [field]: value } as LocalDoc;
            }
            return { ...prev, documents: newDocuments };
        });
        setDocumentErrors((prev: DocError[]) => {
            const newDocErrors = [...prev];
            newDocErrors[index] = { ...newDocErrors[index], [field]: undefined }; // Clear error for this field
            return newDocErrors;
        });
    };

    const removeDocument = (index: number) => {
        setProductData((prev: ProductState) => ({
            ...prev,
            documents: (prev.documents || []).filter((_: LocalDoc, i: number) => i !== index)
        }));
        setDocumentErrors((prev: DocError[]) => prev.filter((_: DocError, i: number) => i !== index));
    };

    const handleSubmit = async () => {
        const newErrors: Errors = {};
        const newDocumentErrors: DocError[] = Array(productData.documents?.length || 0).fill({});

        // Validate main fields
        if (!productData.vendorId) newErrors.vendor = 'Required';
        if (!productData.destinationCountry) newErrors.destinationCountry = 'Required';
        if (!productData.brand) newErrors.brand = 'Required';
        if (!productData.originalSamplesAvailable) newErrors.originalSamplesAvailable = 'Required';
        if (!productData.retailOrOnline) newErrors.retailOrOnline = 'Required';
        if (!productData.accountable) newErrors.accountable = 'Required';
        if (!productData.reference1) newErrors.reference1 = 'Required';
        if (!productData.reference2) newErrors.reference2 = 'Required';
        if (!productData.deadline) newErrors.deadline = 'Required';
        if (!productData.type) newErrors.type = 'Required';

        // Validate documents (if any)
        if (productData.documents && productData.documents.length > 0) {
            productData.documents.forEach((doc: LocalDoc, index: number) => {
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
        const hasDocErrors = newDocumentErrors.some((docErr: DocError) => Object.keys(docErr).length > 0);

        if (hasMainErrors || hasDocErrors || !acceptTerms) {
            if (!acceptTerms) toast.error('Please accept terms and conditions');
            if (hasMainErrors || hasDocErrors) toast.error('Please fill all required fields');
            return;
        }

        setLoading(true);
        try {
            const creationPayload = { ...productData, documents: undefined };
            const createResponse = await dispatch(createProductDevelopmentAsync(creationPayload)).unwrap();
            const productId = createResponse._id;

            if (!productId) {
                throw new Error('Product ID not found in response');
            }

            if (productData.documents && productData.documents.length > 0) {
                for (const doc of productData.documents) {
                    await dispatch(addDocumentAsync({ id: productId, payload: { document: doc.file as File, type: doc.type as AddDocumentPayload['type'], name: doc.name, description: doc.description } })).unwrap();
                }
                toast.success('Documents uploaded successfully!');
            }

            toast.success('New product added!');
            setProductData({
                vendor: '',
                destinationCountry: '',
                brand: '',
                originalSamplesAvailable: 'Yes',
                retailOrOnline: 'Retail',
                accountable: '',
                status: 'Pending',
                reference1: '',
                reference2: '',
                deadline: '',
                type: 'Legenda',
                description: '',
                notes: '',
                progress: 0,
                documents: []
            });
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
                        <DialogTitle className="text-lg text-white font-medium">PRODUCT DEVELOPMENT</DialogTitle>
                    </DialogHeader>
                </div>
                <div className="flex-1 p-5 overflow-y-auto">
                    <p className="text-sm text-gray-600 mb-4">Put your data according to these fields</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="flex flex-col space-y-1">
    <p className="text-sm font-medium">Vendor</p>
    <div className={`bg-gray-100 rounded-md px-3 ${errors.vendor ? 'border border-red-500' : ''}`}>
        <Select
            value={productData.vendorId || productData.vendor}  // Use vendorId if set, fallback to vendor (name)
            onValueChange={(value) => {
                const selectedUser = allUsers.find(u => u._id === value);
                if (selectedUser) {
                    setProductData(prev => ({
                        ...prev,
                        vendorId: value,  // Set the user _id
                        vendor: selectedUser.name  // Set vendor to user.name for compatibility
                    }));
                    setErrors(prev => ({ ...prev, vendor: undefined }));  // Clear error
                }
            }}
        >
            <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                <SelectValue placeholder="Select vendor user" />
            </SelectTrigger>
            <SelectContent>
                {allUsers.map((user) => (
                    <SelectItem key={user._id} value={user._id}>
                        {user.name} - {user.companyName} ({user.priority})
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    </div>
</div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Destination Country</p>
                                <div className={`bg-gray-100 rounded-md px-3 ${errors.destinationCountry ? 'border border-red-500' : ''}`}>
                                    <Select
                                        value={productData.destinationCountry}
                                        onValueChange={(value) => handleChange('destinationCountry', value)}
                                    >
                                        <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                                            <SelectValue placeholder="Select Country" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {countries.map((country) => (
                                                <SelectItem key={country.id} value={country.name}>
                                                    <div className="flex items-center gap-2">
                                                        <Flag className="h-3 w-4" />
                                                        {country.name}
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Brand</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.brand ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.brand}
                                        onChange={(e) => handleChange('brand', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Original Samples Available</p>
                                <div className={`bg-gray-100 rounded-md px-3 ${errors.originalSamplesAvailable ? 'border border-red-500' : ''}`}>
                                    <Select
                                        value={productData.originalSamplesAvailable}
                                        onValueChange={(value) => handleChange('originalSamplesAvailable', value)}
                                    >
                                        <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Yes">Yes</SelectItem>
                                            <SelectItem value="No">No</SelectItem>
                                            <SelectItem value="Partial">Partial</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Retail or Online</p>
                                <div className={`bg-gray-100 rounded-md px-3 ${errors.retailOrOnline ? 'border border-red-500' : ''}`}>
                                    <Select
                                        value={productData.retailOrOnline}
                                        onValueChange={(value) => handleChange('retailOrOnline', value)}
                                    >
                                        <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Retail">Retail</SelectItem>
                                            <SelectItem value="Online">Online</SelectItem>
                                            <SelectItem value="Both">Both</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Accountable</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.accountable ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.accountable}
                                        onChange={(e) => handleChange('accountable', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Status</p>
                                <div className={`bg-gray-100 rounded-md px-3`}>
                                    <Select
                                        value={productData.status}
                                        onValueChange={(value) => handleChange('status', value)}
                                    >
                                        <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                                            <SelectValue />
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
                            </div>
                        </div>
                        <div className="space-y-4">
                            
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Reference 1</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.reference1 ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.reference1}
                                        onChange={(e) => handleChange('reference1', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Reference 2</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.reference2 ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.reference2}
                                        onChange={(e) => handleChange('reference2', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Deadline</p>
                                <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.deadline ? 'border border-red-500' : ''}`}>
                                    <input
                                        type="date"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.deadline}
                                        onChange={(e) => handleChange('deadline', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Type</p>
                                <div className={`bg-gray-100 rounded-md px-3 ${errors.type ? 'border border-red-500' : ''}`}>
                                    <Select
                                        value={productData.type}
                                        onValueChange={(value) => handleChange('type', value)}
                                    >
                                        <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Legenda">Legenda</SelectItem>
                                            <SelectItem value="Priority 1">Priority 1</SelectItem>
                                            <SelectItem value="Priority 2">Priority 2</SelectItem>
                                            <SelectItem value="Priority 3">Priority 3</SelectItem>
                                            <SelectItem value="Priority 4">Priority 4</SelectItem>
                                            <SelectItem value="Priority 5">Priority 5</SelectItem>
                                            <SelectItem value="Priority 6">Priority 6</SelectItem>
                                            <SelectItem value="Worked out but Prices">Worked out but Prices</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Description</p>
                                <div className="bg-gray-100 rounded-md px-3 py-2">
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.description}
                                        onChange={(e) => handleChange('description', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Notes</p>
                                <div className="bg-gray-100 rounded-md px-3 py-2">
                                    <input
                                        type="text"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.notes}
                                        onChange={(e) => handleChange('notes', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">Progress</p>
                                <div className="bg-gray-100 rounded-md px-3 py-2">
                                    <input
                                        type="number"
                                        className="bg-transparent outline-none w-full text-sm px-1"
                                        value={productData.progress !== undefined ? productData.progress.toString() : '0'}
                                        onChange={(e) => handleChange('progress', e.target.value === '' ? 0 : Number(e.target.value))}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-sm font-medium">Documents</p>
                            <Button onClick={addDocument} className="rounded-full">
                                <CirclePlus className="mr-2 h-4 w-4" /> Add Document
                            </Button>
                        </div>
                        {productData.documents?.map((doc: LocalDoc, index: number) => (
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
                                    <p className="text-sm font-medium">File</p>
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
                                            onChange={(e) => updateDocument(index, 'type', e.target.value)}
                                        >
                                            <option value="Invoice">Invoice</option>
                                            <option value="Shipping">Shipping</option>
                                            <option value="Contract">Contract</option>
                                            <option value="General">General</option>
                                            <option value="Custom Clearance">Custom Clearance</option>
                                            <option value="Design">Design</option>
                                            <option value="Sample">Sample</option>
                                            <option value="Specification">Specification</option>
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
        </Dialog>
    );
};

export default AddProductDevelopmentModal;