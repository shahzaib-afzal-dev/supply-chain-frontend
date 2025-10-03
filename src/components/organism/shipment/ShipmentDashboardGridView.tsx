'use client'

import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { useState } from 'react'
import {
  ChartNoAxesGantt,
  ChevronRight,
  CirclePlus,
  MoreVertical,
  Plane,
  RefreshCcw,
  Ship,
  Train
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
import { useShipmentFilter } from '@/contexts/ShipmentFilterContext'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import ShipmentDetailModal from './ShipmentDetailModal'
import { Shipment } from '@/store/modules/shipments/types'
import { useAppDispatch } from '@/store/hooks'
import { updateShipmentAsync, getShipmentsAsync, deleteShipmentAsync } from '@/store/modules/shipments/thunks'
import { toast } from 'react-toastify'
import { UpdateShipmentPayload } from '@/store/modules/shipments/types'
import MenuPopover from '../MenuPopover'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import ReactCountryFlag from 'react-country-flag'

const buttons = [
  { type: 'all', label: 'All Types', icon: CirclePlus },
  { type: 'ocean', label: 'Ocean', icon: Ship },
  { type: 'rail', label: 'Rail', icon: Train },
  { type: 'air', label: 'Air', icon: Plane },
  { type: 'lcl', label: 'LCL', icon: RefreshCcw },
  { type: 'road', label: 'Road', icon: ChartNoAxesGantt }
] as const
type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

export default function ShipmentDashboardGridView() {
  const [activeType, setActiveType] = useState<TransportType>('all')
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
    if (activeType === 'all') return true;
    return shipment.type?.toLowerCase() === activeType;
  });

  // Group shipments by status
  const groupedShipments = {
    delivered: tableData.filter(s => s.status === 'Delivered'),
    in_transit: tableData.filter(s => s.status === 'In Transit'),
    pending: tableData.filter(s => s.status === 'Pending'),
    cancelled: tableData.filter(s => s.status === 'Cancelled')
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
          fileExtension: doc.fileExtension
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

  return (
    <div className='w-full bg-[#F8F9FE] p-4'>
      <div className='mb-6 justify-between lg:flex lg:items-center'>
        <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
          Shipment Status
        </h2>

        <div className='mb-4 flex gap-1 overflow-scroll border element shipmentTabsContainer px-2 shadow-md lg:flex-row lg:rounded-full'>
          {buttons.map(({ type, label, icon: Icon }) => (
            <div key={type} className={`flex gap-1 pt-1`}>
              <Button
                key={type}
                className={`rounded-full px-4 ${activeType === type
                    ? 'shipmentTabsButton text-white'
                    : 'bg-transparent text-blue-900'
                  } ${type !== 'road' ? 'border-r' : ''}`}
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

      <div className='grid grid-cols-1 gap-4 lg:grid-cols-4'>
        {/* Delivered Column */}
        <div>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            {activeType === 'all' ? 'All Types' : activeType.toUpperCase()}
          </div>
          {groupedShipments.delivered.map(shipment => (
            <div className='bg-blue-50 p-2' key={shipment._id}>
              <ShippingCard
                shipment={shipment}
                variant='delivered'
                onEdit={handleEdit}
                onDelete={handleDelete}
                menuPopoverOpenId={menuPopoverOpenId}
                setMenuPopoverOpenId={setMenuPopoverOpenId}
                userRole={User?.role || 'user'}
              />
            </div>
          ))}
        </div>

        {/* In Transit Column */}
        <div>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            {activeType === 'all' ? 'All Types' : activeType.toUpperCase()}
          </div>
          {groupedShipments.in_transit.map(shipment => (
            <div className='bg-blue-50 p-2' key={shipment._id}>
              <ShippingCard
                shipment={shipment}
                variant='overdue'
                onEdit={handleEdit}
                onDelete={handleDelete}
                menuPopoverOpenId={menuPopoverOpenId}
                setMenuPopoverOpenId={setMenuPopoverOpenId}
                userRole={User?.role || 'user'}
              />
            </div>
          ))}
        </div>

        {/* Pending Column */}
        <div>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            {activeType === 'all' ? 'All Types' : activeType.toUpperCase()}
          </div>
          {groupedShipments.pending.map(shipment => (
            <div className='bg-blue-50 p-2' key={shipment._id}>
              <ShippingCard
                shipment={shipment}
                variant='rejected'
                onEdit={handleEdit}
                onDelete={handleDelete}
                menuPopoverOpenId={menuPopoverOpenId}
                setMenuPopoverOpenId={setMenuPopoverOpenId}
                userRole={User?.role || 'user'}
              />
            </div>
          ))}
        </div>

        {/* Cancelled Column */}
        <div>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            {activeType === 'all' ? 'All Types' : activeType.toUpperCase()}
          </div>
          {groupedShipments.cancelled.map(shipment => (
            <div className='bg-blue-50 p-2' key={shipment._id}>
              <ShippingCard
                shipment={shipment}
                variant='canceled'
                onEdit={handleEdit}
                onDelete={handleDelete}
                menuPopoverOpenId={menuPopoverOpenId}
                setMenuPopoverOpenId={setMenuPopoverOpenId}
                userRole={User?.role || 'user'}
              />
            </div>
          ))}
        </div>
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

function ShippingCard({
  shipment,
  variant,
  onEdit,
  onDelete,
  menuPopoverOpenId,
  setMenuPopoverOpenId,
  userRole
}: {
  shipment: Shipment
  variant: 'delivered' | 'canceled' | 'overdue' | 'rejected'
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  menuPopoverOpenId: string | null
  setMenuPopoverOpenId: (id: string | null) => void
  userRole: string
}) {
  const router = useRouter();
  const variantStyles = {
    delivered:
      'border-l-[#FFDEDE] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',

    canceled:
      'border-l-[#EADEFF] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    overdue:
      'border-l-[#CAFF5F] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    rejected:
      'border-l-[#FFBABB] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]'
  }

  return (
    <Card className='rounded-xl hover:cursor-pointer' onClick={() => router.push(`/shipments/${shipment._id}`, { scroll: false })}>
      <div
        className={`border-l-8 p-4 ${variantStyles[variant]} space-y-3 rounded-xl`}
      >
        <div className='flex items-start justify-between'>
          <div>
            <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
              REFERENCE 1
            </div>
            <div className='text-xs text-[#A3AED0]'>
              {shipment.purchaseOrder?.reference1 || 'N/A'}
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <span className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-[#A3AED0]'>
              {shipment.items?.length || 0}
            </span>
            <MenuPopover
              trigger={
                <Button
                  variant='ghost'
                  size='icon'
                  className='h-6 w-6'
                  onClick={(e) => {
                    e.stopPropagation()
                    setMenuPopoverOpenId(menuPopoverOpenId === shipment._id ? null : shipment._id ?? null)
                  }}
                >
                  <MoreVertical className='h-3 w-3' />
                  <span className='sr-only'>Open menu</span>
                </Button>
              }
              open={menuPopoverOpenId === shipment._id}
              onOpenChange={(open) => setMenuPopoverOpenId(open && shipment._id ? shipment._id : null)}
              onEdit={() => onEdit(shipment._id)}
              onDelete={() => onDelete(shipment._id)}
              userRole={userRole}
              isConditionallyRendered={false}
            />
          </div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
            REFERENCE 2
          </div>
          <div className='text-xs text-[#A3AED0]'>
            {shipment.purchaseOrder?.reference2 || 'N/A'}
          </div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
            SHIPMENT NUMBER
          </div>
          <div className='text-xs text-[#A3AED0]'>
            {shipment.shipmentNumber || 'N/A'}
          </div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
            STATUS
          </div>
          <div className='text-xs text-[#A3AED0]'>
            {shipment.status || 'N/A'}
          </div>
        </div>
        <div className='flex justify-between'>
          <div>
            <div className='mb-1 text-sm font-medium text-[#1B2559]'>
              RECIPIENT
            </div>
            <div className='flex items-center gap-1'>
              <div className='flex gap-1'>
                <ReactCountryFlag
                  countryCode={shipment.purchaseOrder?.supplierParty?.flag?.toUpperCase() || 'UN'}
                  svg
                  style={{ width: '16px', height: '12px', borderRadius: '2px' }}
                />
                <span className='text-xs'>{shipment.purchaseOrder?.supplierParty?.flag || 'N/A'}</span>
              </div>

              <div>
                <ChevronRight size={16} />
              </div>
              <div className='flex gap-1'>
                <ReactCountryFlag
                  countryCode={shipment.purchaseOrder?.buyerParty?.flag?.toUpperCase() || 'UN'}
                  svg
                  style={{ width: '16px', height: '12px', borderRadius: '2px' }}
                />
                <span className='text-xs'>{shipment.purchaseOrder?.buyerParty?.flag || 'N/A'}</span>
              </div>
            </div>
          </div>
          <div className='flex flex-col gap-2'>
            <div className='text-sm font-medium text-[#1B2559]'>CARRIER</div>
            <div className='text-xs text-[#A3AED0]'>
              {shipment.carrier || shipment.purchaseOrder?.carrier || 'N/A'}
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
