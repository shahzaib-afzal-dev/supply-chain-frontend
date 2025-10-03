'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import {
  ArrowBigRight,
  ChartNoAxesGantt,
  // ChevronRight,
  CircleCheck,
  CirclePlus,
  Eye,
  Flag,
  MoreVertical,
  Plane,
  RefreshCcw,
  Ship,
  Train,
  TramFront,
  Kanban,
  Container
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { Progress } from '@/components/ui/progress'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import RecipientSvg from '@/assets/shipment/overview/recipient.svg'
// import NL from '@/assets/shipment/overview/flags/NL.svg'
// import GR from '@/assets/shipment/overview/flags/GR.svg'
// import CH from '@/assets/shipment/overview/flags/CH.svg'
// import PK from '@/assets/shipment/overview/flags/Pak.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import HapagSvg from '@/assets/shipment/overview/carrier/Hapag.svg'
import Turkishsvg from '@/assets/shipment/overview/carrier/Turkish.svg'
import EmeritsSvg from '@/assets/shipment/overview/carrier/Emerits.svg'
import QatarSvg from '@/assets/shipment/overview/carrier/Qatar.svg'
import KLMSvg from '@/assets/shipment/overview/carrier/kim.svg'
import Rail1Svg from '@/assets/shipment/overview/carrier/Rail1.svg'
import Rail2Svg from '@/assets/shipment/overview/carrier/Rail2.svg'
import DHLSvg from '@/assets/shipment/dhl.svg'
import dsvSvg from '@/assets/shipment/dsv.svg'
import SchenkerSvg from '@/assets/shipment/overview/carrier/Rail1.svg'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
// import { Shipment } from '@/store/modules/shipments/types';
import ReactCountryFlag from 'react-country-flag'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import ShipmentDetailModal from './ShipmentDetailModal'
import { Shipment } from '@/store/modules/shipments/types'
import { useAppDispatch } from '@/store/hooks';
import { updateShipmentAsync, getShipmentsAsync } from '@/store/modules/shipments/thunks';
import { toast } from 'react-toastify';
import { UpdateShipmentPayload } from '@/store/modules/shipments/types'
import { useState } from 'react'
import MenuPopover from '../MenuPopover'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import { deleteShipmentAsync } from '@/store/modules/shipments/thunks'

import { useShipmentFilter } from '@/contexts/ShipmentFilterContext';

interface TransportButtonsProps {
  activeTransport: 'all' | 'ocean' | 'rail' | 'air' | 'road'
}
type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

export default function ShipmentSmallTable({
  activeTransport
}: TransportButtonsProps) {
  const router = useRouter()
  const [menuPopoverOpenId, setMenuPopoverOpenId] = useState<string | null>(null)
  const User = useAppSelector(selectUser)
  const [shipmentModalOpen, setShipmentModalOpen] = useState(false)
  const [selectedShipment, setSelectedShipment] = useState<Shipment | undefined>(undefined)
  const dispatch = useAppDispatch();
  const [updating, setUpdating] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
const [deleting, setDeleting] = useState(false);


const handleShipmentUpdate = async (updatedShipment: Shipment) => {
    setUpdating(true);
    try {
        const payload: UpdateShipmentPayload = {
            shipmentNumber: updatedShipment.shipmentNumber,
            departureFrom: updatedShipment.departureFrom,
            dispatchedAt: updatedShipment.dispatchedAt ? new Date(updatedShipment.dispatchedAt).toISOString() : undefined,
            nextDestination: updatedShipment.nextDestination,
            finalDestination: updatedShipment.finalDestination,
            scheduledDeliveryDate: updatedShipment.scheduledDeliveryDate ? new Date(updatedShipment.scheduledDeliveryDate).toISOString() : undefined,
            process: updatedShipment.process,
            status: updatedShipment.status,
            carrier: updatedShipment.carrier,
            type: updatedShipment.type,
            blNumber: updatedShipment.blNumber,
            airWaybill: updatedShipment.airWaybill,
            numberOfPieces: updatedShipment.numberOfPieces,
            forwarder: updatedShipment.forwarder,
            cargo: updatedShipment.cargo,
            cbm: updatedShipment.cbm,
            items: updatedShipment.items?.map(item => ({
                itemId: item.itemId,
                quantity: item.quantity,
                description: item.description
                // Omit _id as it's not needed for update
            })),
            documents: updatedShipment.documents?.map(doc => ({
                name: doc.name,
                url: doc.url,
                type: doc.type,
                description: doc.description,
                publicId: doc.publicId,
                size: doc.size,
                format: doc.format,
                originalName: doc.originalName,
                fileExtension: doc.fileExtension
                // Omit _id
            })),
            // Omit purchaseOrder if not editable; add if backend allows partial updates
            // Omit history as it's likely managed by backend
        };

        const response = await dispatch(updateShipmentAsync({ id: updatedShipment._id, payload })).unwrap();
        await dispatch(getShipmentsAsync({ page: 1, limit: 10 }));  // Refresh list

        setSelectedShipment(response);
        setShipmentModalOpen(false);
        toast.success('Shipment updated successfully!');
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Update failed';
        toast.error(errorMessage);
    } finally {
        setUpdating(false);
    }
};

  const handleEdit = (shipmentId: string) => {
  const shipment = tableData.find(s => s._id === shipmentId);
  if (shipment) {
    setSelectedShipment(shipment);
    setShipmentModalOpen(true);
  }
  setMenuPopoverOpenId(null); // Close the popover
}

const handleDelete = (shipmentId: string) => {
  const shipment = tableData.find(s => s._id === shipmentId);
  if (shipment) {
    setSelectedShipment(shipment);
    setDeleteConfirmOpen(true);
  }
  setMenuPopoverOpenId(null); // Close the popover
}


const confirmDelete = async () => {
  if (!selectedShipment?._id) return;
  setDeleting(true);
  try {
    await dispatch(deleteShipmentAsync(selectedShipment._id)).unwrap();
    toast.success('Shipment deleted successfully!');
    await dispatch(getShipmentsAsync({ page: 1, limit: 10 })); // Refresh the shipment list
    setDeleteConfirmOpen(false);
    setSelectedShipment(undefined);
  } catch (error: unknown) {
    let errorMessage = 'Failed to delete shipment. Please try again.';
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    } else if (error && typeof error === 'object' && 'message' in error) {
      errorMessage = (error as { message: string }).message;
    }
    toast.error(errorMessage);
  } finally {
    setDeleting(false);
  }
}


// const handleShipmentUpdate = (updatedShipment: Shipment) => {
//   console.log('Updated shipment:', updatedShipment);
//   // Later: dispatch update API here
//   setShipmentModalOpen(false);
// }
  const getButtonClass = (type: string) => {
    return type === activeTransport
      ? 'bg-[#002B49] text-white rounded-full'
      : 'bg-white text-blue-900 '
  }
  console.log(getButtonClass)
  const [activeType, setActiveType] = useState<TransportType>(activeTransport)
  const [isClicked, setIsClicked] = useState(false)

  const { filteredShipments } = useShipmentFilter();
  console.log('Filtered shipments in table:', filteredShipments);

  const tableData = filteredShipments.filter(shipment => {
    if (activeType === 'all') return true;
    if (activeType === 'ocean' && shipment.type?.toLowerCase() === 'ocean') return true;
    if (activeType === 'air' && shipment.type?.toLowerCase() === 'air') return true;
    if (activeType === 'rail' && shipment.type?.toLowerCase() === 'rail') return true;
    if (activeType === 'road' && shipment.type?.toLowerCase() === 'road') return true;
    if (activeType === 'lcl' && shipment.type?.toLowerCase() === 'lcl') return true;
    return false;
  });

  const handleViewDetail = () => {
    setIsClicked(true)
    router.push('/shipments/dashboard/details', { scroll: false })
  }



  // Helper to get carrier image based on shipment.purchaseOrder?.carrier or shipment.carrier (string)
  const getCarrierImage = (activeType: TransportType, carrier?: string) => {
    if (!carrier) return null;
    const lowerCarrier = carrier.toLowerCase();
    if (activeType === 'air') {
      if (lowerCarrier.includes('turkish')) return Turkishsvg;
      if (lowerCarrier.includes('emirates')) return EmeritsSvg;
      if (lowerCarrier.includes('qatar')) return QatarSvg;
      if (lowerCarrier.includes('klm')) return KLMSvg;
    } else if (activeType === 'rail') {
      if (lowerCarrier.includes('rail1')) return Rail1Svg;
      if (lowerCarrier.includes('rail2')) return Rail2Svg;
    } else if (activeType === 'road') {
      if (lowerCarrier.includes('dhl')) return DHLSvg;
      if (lowerCarrier.includes('dsv')) return dsvSvg;
      if (lowerCarrier.includes('schenker')) return SchenkerSvg;
    } else {  // Ocean or all
      if (lowerCarrier.includes('sc')) return ScSvg;
      if (lowerCarrier.includes('cma')) return CmaSvg;
      if (lowerCarrier.includes('one')) return OneSvg;
      if (lowerCarrier.includes('hapag')) return HapagSvg;
    }
    return null;  // Fallback to text if no image
  };

  // Helper to get progress value based on status
  const getProgressValue = (status?: string) => {
    if (status === 'Delivered') return 100;
    if (status === 'In Transit') return 50;
    if (status === 'Pending') return 20;
    if (status === 'Cancelled') return 0;
    return 0;
  };

  const getButtonClass2 = (isEyeButton: boolean) => {
    if (isClicked) {
      return isEyeButton ? 'bg-white text-[#1a4971]' : 'bg-[#1a4971] text-white'
    }
    return isEyeButton ? 'bg-[#002B49] text-white' : 'bg-white text-blue-900'
  }

  const buttons = [
    { type: 'all', label: 'All Types', icon: CirclePlus },
    { type: 'ocean', label: 'Ocean', icon: Ship },
    { type: 'rail', label: 'Rail', icon: Train },
    { type: 'air', label: 'Air', icon: Plane },
    { type: 'lcl', label: 'LCL', icon: RefreshCcw },
    { type: 'road', label: 'Road', icon: ChartNoAxesGantt }
  ] as const
  // const handleEdit = (id: number) => {
  //   console.log(`Edit item ${id}`)
  //   // Add your edit logic here
  // }

  // const handleDelete = (id: number) => {
  //   console.log(`Delete item ${id}`)
  //   // Add your delete logic here
  // }

  // const handleView = (id: number) => {
  //   console.log(`View item ${id}`)
  //   // Add your view logic here
  // }
  return (
    <div className='mb-12'>
      <div className='mb-4 mt-4 items-center justify-between md:flex'>
        <div className='flex flex-col gap-1 border bg-white px-2 shadow-md md:flex-row md:rounded-full'>
          <Button className={`rounded-full ${getButtonClass2(true)} px-6`}>
            <Eye />
          </Button>
          <Button
            className={`rounded-full ${getButtonClass2(false)} px-4`}
            onClick={handleViewDetail}
          >
            View Detail
          </Button>
        </div>
        <div className='element flex gap-1 overflow-scroll border shipmentTabsContainer px-2 shadow-md md:rounded-full'>
          {buttons.map(({ type, label, icon: Icon }) => (
            <div key={type} className={`flex gap-1 pt-1`}> {/*px-1 py-1 ${type !== 'road' ? 'border-r border-gray-400' : ''} */}
              <Button
                key={type}
                className={`rounded-full px-4 ${activeType === type
                  ? 'shipmentTabsButton text-white'
                  : 'bg-transparent text-blue-900'
                  }  `}
                onClick={() => setActiveType(type)}
              >
                <Icon className='mr-2 h-4 w-4' />
                {label}
              </Button>
              {
                type !== 'road' ? <Image src={tabBorderSvg} alt='logo' /> : ''
              }
            </div>
          ))}
        </div>
      </div>

      <div className='w-full overflow-hidden overflow-y-scroll h-96 rounded-lg border'>
        <Table>
          <TableHeader className='bg-[#002B49]'>
            <TableRow>
              <TableHead className='h-16 w-[50px] rounded-l-3xl'></TableHead>
              <TableHead className='w-[110px] whitespace-nowrap font-medium text-white'>
                REFERENCE 1
              </TableHead>
              <TableHead className='w-[200px] whitespace-nowrap font-medium text-white'>
                REFERENCE 2
              </TableHead>
              <TableHead className='w-[180px] whitespace-nowrap font-medium text-white'>
                {activeType == 'air' ? (
                  'AIR WAYBILL'
                ) : (
                  <div className='-ml-3 flex items-center gap-1'>
                    <Container size={16} /> CONTAINER Nr{' '}
                  </div>
                )}
              </TableHead>
              <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
                {activeType == 'air' ? 'NO. OF PIECES' : 'BL NUMBER'}
              </TableHead>
              <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
                STATUS
              </TableHead>
              {/* <TableHead className="w-[150px] text-white font-medium">ETD/POL</TableHead>
            <TableHead className="w-[150px] text-white font-medium">ETA/POD</TableHead> */}
              <TableHead className='whitespace-nowrap px-6 text-white'>
                <div className='flex items-center justify-between gap-6'>
                  <div className='flex items-center gap-1'>
                    {activeType == 'air' ? (
                      <Plane />
                    ) : activeType == 'ocean' ? (
                      <Ship />
                    ) : activeType == 'rail' ? (
                      <TramFront />
                    ) : activeType == 'road' ? (
                      <Kanban />
                    ) : (
                      <CirclePlus />
                    )}
                    ATD/POL
                  </div>
                  <div className='flex items-center gap-1'>
                    <ArrowBigRight />
                    ETA/POD
                  </div>
                </div>
              </TableHead>
              <TableHead className='w-[200px] whitespace-nowrap text-center font-medium text-white'>
                <div className='flex gap-2'>
                  <p>RECIPIENT</p>
                  <Image src={RecipientSvg} alt='icon' />
                </div>
              </TableHead>
              <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
                CARRIER
              </TableHead>
              <TableHead className='w-[50px] rounded-r-3xl'></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((shipment, index) => (
              <TableRow
                key={shipment._id}
                className={index % 2 === 0 ? 'bg-[#fff1f6] hover:cursor-pointer' : 'bg-[#f0f7ff] hover:cursor-pointer'}
                onClick={() => router.push(`/shipments/${shipment._id}`, { scroll: false })}
              >
                <TableCell className='p-2'>
                  <Checkbox className='rounded-sm' />
                </TableCell>
                <TableCell className='p-2'>
                  <div className='flex items-center'>
                    <span className='pl-2 text-sm font-medium'>
                      {shipment.purchaseOrder?.reference1 || 'N/A'} {/* REFERENCE 1 */}
                    </span>
                  </div>
                </TableCell>
                <TableCell className='p-2'>
                  <div className='space-y-0.5'>
                    <div className='text-sm'>{shipment.purchaseOrder?.reference2 || 'N/A'}</div>
                    <div className='text-xs text-gray-500'>
                      PO: {shipment.purchaseOrder?.purchaseOrderNumber || 'N/A'}
                    </div>
                    <div className='whitespace-nowrap text-xs text-gray-500'>
                      {shipment.items?.[0]?.description || 'No description available'}
                    </div>
                  </div>
                </TableCell>
                <TableCell className='p-2'>
                  {activeType !== 'air' ? (
                    <div className='space-y-0.5'>
                      <div className='whitespace-nowrap text-sm'>
                        {shipment.cargo || shipment.shipmentNumber || shipment.items?.[0]?.itemId || 'N/A'}
                      </div>
                      <div className='text-xs text-gray-500'>
                        {shipment.forwarder || shipment.carrier || shipment.purchaseOrder?.carrier || 'N/A'}
                      </div>
                    </div>
                  ) : (
                    <div>{shipment.airWaybill || shipment.shipmentNumber || 'N/A'}</div>
                  )}
                </TableCell>
                <TableCell className='p-2'>
                  {activeType !== 'air' ? (
                    <div className='space-y-0.5'>
                      <div className='text-sm'>{shipment.blNumber || shipment.shipmentNumber || 'N/A'}</div>
                      <div className='text-xs text-gray-500'>
                        {shipment.items?.length || 0}
                      </div>
                    </div>
                  ) : (
                    <div className='text-center'>{shipment.numberOfPieces || shipment.items?.length || 0}</div>
                  )}
                </TableCell>
                <TableCell className='p-2'>
                  <div className='space-y-1'>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${shipment.status === 'Delivered'
                        ? 'bg-[#E6FFF2] text-green-700'
                        : shipment.status === 'In Transit'
                          ? 'bg-[#FFF4E5] text-orange-700'
                          : shipment.status === 'Pending'
                            ? 'bg-[#E3F2FD] text-blue-700'
                            : 'bg-red-100 text-red-700'  // For Cancelled
                        }`}
                    >
                      • {shipment.status || 'N/A'}
                    </span>
                    <div className='whitespace-nowrap text-xs text-gray-500'>
                      {shipment.dispatchedAt ? new Date(shipment.dispatchedAt).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className='space-y-1'>
                    <div className='flex items-center justify-between font-medium'>
                      <span>{shipment.departureFrom || 'N/A'}</span>
                      <span>{shipment.finalDestination || 'N/A'}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 fill-current text-[#012F53]' />
                      <Progress
                        value={getProgressValue(shipment.status)}
                        className='h-2'
                      />
                      <CircleCheck className='h-4' />
                    </div>
                    <div className='flex items-center justify-between text-sm text-gray-500'>
                      <span>ETD: {shipment.dispatchedAt ? new Date(shipment.dispatchedAt).toLocaleDateString() : 'N/A'}</span>
                      <span>ETA: {shipment.scheduledDeliveryDate ? new Date(shipment.scheduledDeliveryDate).toLocaleDateString() : 'N/A'}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className='p-2'>
                  <div className='flex items-center gap-2'>
                    <div className='flex items-center gap-1'>
                      <ReactCountryFlag
                        countryCode={shipment.purchaseOrder?.supplierParty?.flag?.toUpperCase() || 'UN'}
                        svg
                        style={{ width: '24px', height: '16px', borderRadius: '2px' }}
                        title={`${shipment.purchaseOrder?.supplierParty?.flag || 'UN'} flag`}
                        aria-label={`${shipment.purchaseOrder?.supplierParty?.flag || 'UN'} flag`}
                      />
                      <span className='text-gray-600'>{shipment.purchaseOrder?.supplierParty?.flag || 'N/A'}</span>
                    </div>
                    <span className='mx-2 text-gray-400'>→</span>
                    <div className='flex items-center gap-1'>
                      <ReactCountryFlag
                        countryCode={shipment.purchaseOrder?.buyerParty?.flag?.toUpperCase() || 'UN'}
                        svg
                        style={{ width: '24px', height: '16px', borderRadius: '2px' }}
                        title={`${shipment.purchaseOrder?.buyerParty?.flag || 'UN'} flag`}
                        aria-label={`${shipment.purchaseOrder?.buyerParty?.flag || 'UN'} flag`}
                      />
                      <span className='text-gray-600'>{shipment.purchaseOrder?.buyerParty?.flag || 'N/A'}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap p-2 pl-7">
                  {getCarrierImage(activeType, shipment.carrier || shipment.purchaseOrder?.carrier) ? (
                    <Image
                      src={getCarrierImage(activeType, shipment.carrier || shipment.purchaseOrder?.carrier)}
                      alt="Carrier logo"
                      className="h-8 w-12"
                    />
                  ) : (
                    <span>{shipment.carrier || shipment.purchaseOrder?.carrier || "N/A"}</span>
                  )}
                </TableCell>

                <TableCell className='p-2'>
                 <MenuPopover
                trigger={
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8'
                    onClick={(e) => {
                      e.stopPropagation() // Prevent row click event
                      setMenuPopoverOpenId(menuPopoverOpenId === shipment._id ? null : shipment._id ?? null)
                    }}
                  >
                    <MoreVertical className='h-4 w-4' />
                    <span className='sr-only'>Open menu</span>
                  </Button>
                }
                open={menuPopoverOpenId === shipment._id}
                onOpenChange={(open) => setMenuPopoverOpenId(open && shipment._id ? shipment._id : null)}
                onEdit={() => handleEdit(shipment._id)}
                onDelete={() => handleDelete(shipment._id)}
                userRole={User?.role || 'user'}
                isConditionallyRendered={false}
              />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
  {selectedShipment && (
    <ShipmentDetailModal
        isOpen={shipmentModalOpen}
        onClose={() => setShipmentModalOpen(false)}
        shipment={selectedShipment}
        onShipmentUpdate={handleShipmentUpdate}
        updating={updating}
    />
)}


<DeleteConfirmationDialog
  open={deleteConfirmOpen}
  onOpenChange={setDeleteConfirmOpen}
  onConfirm={confirmDelete}
  deleting={deleting}
  title='Confirm Shipment Deletion'
  description='Are you sure you want to delete this shipment? This action cannot be undone.'
/>
    </div>
  )
}