'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import {
  Calendar,
  Ship,
  Train,
  Plane,
  Truck,
  Package2,
  ChevronRight,
  MoreHorizontal,
  CirclePlus,
  RefreshCcw,
  ChartNoAxesGantt
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
import MenuPopover from '../MenuPopover'
import { useShipmentFilter } from '@/contexts/ShipmentFilterContext'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import ShipmentDetailModal from './ShipmentDetailModal'
import { Shipment } from '@/store/modules/shipments/types'
import { useAppDispatch } from '@/store/hooks'
import { updateShipmentAsync, getShipmentsAsync, deleteShipmentAsync } from '@/store/modules/shipments/thunks'
import { toast } from 'react-toastify'
import { UpdateShipmentPayload } from '@/store/modules/shipments/types'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import ReactCountryFlag from 'react-country-flag'

type ShipmentType = 'ALL' | 'OCEAN' | 'RAIL' | 'AIR' | 'LCL' | 'ROAD'

const avaterData = [
  `https://avatar.iran.liara.run/public/20`,
  `https://avatar.iran.liara.run/public/13`,
  `https://avatar.iran.liara.run/public/22`
]

const buttons = [
  { type: 'ALL', label: 'All Types', icon: CirclePlus },
  { type: 'OCEAN', label: 'OCEAN', icon: Ship },
  { type: 'RAIL', label: 'RAIL', icon: Train },
  { type: 'AIR', label: 'AIR', icon: Plane },
  { type: 'LCL', label: 'LCL', icon: RefreshCcw },
  { type: 'ROAD', label: 'ROAD', icon: ChartNoAxesGantt }
] as const

export default function DashboardBoardView() {
  const router = useRouter()
  const [activeType, setActiveType] = useState<ShipmentType>('ALL')
  const { filteredShipments } = useShipmentFilter()
  const [menuPopoverOpenId, setMenuPopoverOpenId] = useState<string | null>(null)
  const User = useAppSelector(selectUser)
  const [shipmentModalOpen, setShipmentModalOpen] = useState(false)
  const [selectedShipment, setSelectedShipment] = useState<Shipment | undefined>(undefined)
  const dispatch = useAppDispatch()
  const [updating, setUpdating] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const tableData = filteredShipments.filter(shipment => {
    if (activeType === 'ALL') return true;
    return shipment.type?.toUpperCase() === activeType;
  });

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'ALL':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'OCEAN':
        return 'bg-[#FFF8E6] text-[#B99B4B]'
      case 'RAIL':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      case 'AIR':
        return 'bg-[#E6FFF8] text-[#4BB99B]'
      case 'LCL':
        return 'bg-[#F1FFE6] text-[#4BB94B]'
      case 'ROAD':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      default:
        return 'bg-[#EEF1FF] text-[#4B57B9]'
    }
  }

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
                fileExtension: doc.fileExtension,
                
            })),
        };

        const response = await dispatch(updateShipmentAsync({ id: updatedShipment._id, payload })).unwrap();
        await dispatch(getShipmentsAsync({ page: 1, limit: 10 }));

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
    setMenuPopoverOpenId(null);
  }

  const handleDelete = (shipmentId: string) => {
    const shipment = tableData.find(s => s._id === shipmentId);
    if (shipment) {
      setSelectedShipment(shipment);
      setDeleteConfirmOpen(true);
    }
    setMenuPopoverOpenId(null);
  }

  const confirmDelete = async () => {
    if (!selectedShipment?._id) return;
    setDeleting(true);
    try {
      await dispatch(deleteShipmentAsync(selectedShipment._id)).unwrap();
      toast.success('Shipment deleted successfully!');
      await dispatch(getShipmentsAsync({ page: 1, limit: 10 }));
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

  const getTransportIcon = (type: string) => {
    switch (type?.toUpperCase()) {
      case 'OCEAN':
        return Ship
      case 'RAIL':
        return Train
      case 'AIR':
        return Plane
      case 'LCL':
        return Package2
      case 'ROAD':
        return Truck
      default:
        return Package2
    }
  }

  return (
    <div className='container mx-auto rounded-xl bg-blue-50 p-4'>
      <div className='mb-6 justify-between items-center rounded-full lg:flex'>
        <h2 className='mb-4 text-lg font-semibold text-[#1B2559]'>
          Shipment Status
        </h2>
        <div className='element shipmentTabsContainer mb-4 rounded-xl flex gap-1 overflow-scroll border px-2 shadow-md lg:flex-row lg:rounded-full'>
          {buttons.map(({ type, label, icon: Icon }) => (
            <div key={type} className={`flex gap-1 pt-1`}>
              <Button
                key={type}
                className={`rounded-full px-4 ${
                  activeType === type
                    ? 'shipmentTabsButton text-white'
                    : 'bg-transparent text-blue-900'
                } ${type !== 'ROAD' ? 'border-r' : ''}`}
                onClick={() => setActiveType(type)}
              >
                <Icon className='mr-2 h-4 w-4' />
                {label}
              </Button>
              {type !== 'ROAD' ? <Image src={tabBorderSvg} alt='logo' /> : ''}
            </div>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {tableData.map((shipment) => {
          const TransportIcon = getTransportIcon(shipment.type || 'ALL');
          return (
            <Card
              key={shipment._id}
              className='boardViewCard relative bg-white hover:cursor-pointer'
              onClick={() => router.push(`/shipments/${shipment._id}`, { scroll: false })}
            >
              <CardContent className='p-4'>
                <div className='mb-4 flex items-start justify-between'>
                  <div
                    className={`flex gap-2 rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(shipment.type || 'ALL')}`}
                  >
                    <TransportIcon className='h-4 w-4' />
                    {shipment.type || 'ALL'}
                  </div>
                  <MenuPopover 
                    trigger={
                      <Button 
                        variant='ghost' 
                        size='icon' 
                        className='h-8 w-8'
                        onClick={(e) => {
                          e.stopPropagation()
                          setMenuPopoverOpenId(menuPopoverOpenId === shipment._id ? null : shipment._id ?? null)
                        }}
                      >
                        <MoreHorizontal className='h-4 w-4' />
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
                </div>

                <div className='mb-4 grid grid-cols-3 gap-2'>
                  <div>
                    <div className='mb-1 text-xs font-semibold'>REFERENCE 1</div>
                    <div className='text-xs'>{shipment.purchaseOrder?.reference1 || 'N/A'}</div>
                  </div>
                  <div>
                    <div className='mb-1 text-xs font-semibold'>REFERENCE 2</div>
                    <div className='text-xs'>{shipment.purchaseOrder?.reference2 || 'N/A'}</div>
                  </div>
                  <div>
                    <div className='mb-1 text-xs font-semibold'>STATUS</div>
                    <div className='flex flex-col text-xs'>
                      <span
                        className={`w-fit whitespace-nowrap rounded-full px-2 py-1 text-xs ${
                          shipment.status === 'In Transit'
                            ? 'bg-red-100 text-red-600'
                            : 'bg-green-100 text-green-600'
                        }`}
                      >
                        • {shipment.status || 'N/A'}
                      </span>
                      <div className='text-center text-xs'>Delivered At Font</div>
                    </div>
                  </div>
                </div>

                <div className='mb-4 grid grid-cols-3 gap-2'>
                  <div>
                    <div className='mb-1 text-xs font-semibold'>
                      {shipment.type?.toUpperCase() === 'AIR' ? 'AIR WAYBILL' : 'CONTAINER Nr'}
                    </div>
                    <div className='text-xs'>{shipment.blNumber || shipment.airWaybill || 'N/A'}</div>
                  </div>
                  <div className='col-span-2'>
                    <div className='mb-1 text-xs font-semibold'>RECIPIENT</div>
                    <div className='flex items-center gap-1'>
                      <div className='flex items-center gap-1'>
                        <ReactCountryFlag
                          countryCode={shipment.purchaseOrder?.supplierParty?.flag?.toUpperCase() || 'UN'}
                          svg
                          style={{ width: '12px', height: '9px', borderRadius: '2px' }}
                        />
                        <span className='text-xs'>{shipment.purchaseOrder?.supplierParty?.flag || 'N/A'}</span>
                      </div>
                      <span className='text-gray-400'>
                        <ChevronRight size={16} />
                      </span>
                      <div className='flex items-center gap-1'>
                        <ReactCountryFlag
                          countryCode={shipment.purchaseOrder?.buyerParty?.flag?.toUpperCase() || 'UN'}
                          svg
                          style={{ width: '12px', height: '9px', borderRadius: '2px' }}
                        />
                        <span className='text-xs'>{shipment.purchaseOrder?.buyerParty?.flag || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='mb-4 grid grid-cols-3 gap-2'>
                  <div>
                    <div className='mb-1 text-xs font-semibold'>
                      {shipment.type?.toUpperCase() === 'AIR' ? 'NO. OF PIECES' : 'BL NUMBER'}
                    </div>
                    <div className='text-xs'>
                      {shipment.numberOfPieces || shipment.blNumber || 'N/A'}
                    </div>
                  </div>
                  <div className='col-span-2'>
                    <div className='mb-1 text-xs font-semibold'>CARRIER</div>
                    <div className='text-xs'>
                      {shipment.carrier || shipment.purchaseOrder?.carrier || 'N/A'}
                    </div>
                  </div>
                </div>

                <div className='flex items-center justify-between border-t pt-4'>
                  <div className='flex -space-x-2'>
                    {avaterData.map((data, index) => (
                      <Avatar key={index} className='border-2 border-white'>
                        <AvatarImage src={data} />
                      </Avatar>
                    ))}
                  </div>
                  <div className='flex items-center text-sm text-[#4B57B9]'>
                    <Calendar className='mr-2 h-4 w-4' />
                    {shipment.scheduledDeliveryDate 
                      ? new Date(shipment.scheduledDeliveryDate).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        }).toUpperCase()
                      : 'N/A'
                    }
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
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
