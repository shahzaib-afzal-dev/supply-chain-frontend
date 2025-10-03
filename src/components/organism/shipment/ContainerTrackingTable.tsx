'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import {
  ArrowBigRight,
  ChevronRight,
  CircleCheck,
  CirclePlus,
  Flag,
  Kanban,
  MoreVertical,
  Plane,
  RefreshCcw,
  Ship,
  TramFront,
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
import DhlSvg from '@/assets/shipment/dhl.svg'
import dsvSvg from '@/assets/shipment/dsv.svg'
import UpsSvg from '@/assets/shipment/overview/forwarder/Ups.svg'
import SchSvg from '@/assets/shipment/overview/forwarder/Sch.svg'
import Image from 'next/image'
import RecipientSvg from '@/assets/shipment/overview/recipient.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
import Turkishsvg from '@/assets/shipment/overview/carrier/Turkish.svg'
import EmeritsSvg from '@/assets/shipment/overview/carrier/Emerits.svg'
import QatarSvg from '@/assets/shipment/overview/carrier/Qatar.svg'
import KLMSvg from '@/assets/shipment/overview/carrier/kim.svg'
import Rail1Svg from '@/assets/shipment/overview/carrier/Rail1.svg'
import Rail2Svg from '@/assets/shipment/overview/carrier/Rail2.svg'
import SchenkerSvg from '@/assets/shipment/overview/carrier/Rail1.svg'
import { useRouter } from 'next/navigation'
import { useShipmentFilter } from '@/contexts/ShipmentFilterContext'
import ReactCountryFlag from 'react-country-flag'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import ShipmentDetailModal from './ShipmentDetailModal'
import { Shipment } from '@/store/modules/shipments/types'
import { useAppDispatch } from '@/store/hooks'
import { updateShipmentAsync, getShipmentsAsync, deleteShipmentAsync } from '@/store/modules/shipments/thunks'
import { toast } from 'react-toastify'
import { UpdateShipmentPayload } from '@/store/modules/shipments/types'
import { useState } from 'react'
import MenuPopover from '../MenuPopover'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'

type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road';

interface ContainerTrackingTableProps {
  type: TransportType;
  columns: Array<{ id: string; name: string; visible: boolean }>;
}

export default function ContainerTrackingTable({type}:ContainerTrackingTableProps) {
  const router = useRouter()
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
    if (type === 'all') return true;
    return shipment.type?.toLowerCase() === type;
  });

  const getProgressValue = (status?: string) => {
    if (status === 'Delivered') return 100;
    if (status === 'In Transit') return 50;
    if (status === 'Pending') return 20;
    if (status === 'Cancelled') return 0;
    return 0;
  };

  const getCarrierImage = (transportType: string, carrier?: string) => {
    if (!carrier) return null;
    const lowerCarrier = carrier.toLowerCase();
    if (transportType.toLowerCase() === 'air') {
      if (lowerCarrier.includes('turkish')) return Turkishsvg;
      if (lowerCarrier.includes('emirates') || lowerCarrier.includes('emerits')) return EmeritsSvg;
      if (lowerCarrier.includes('qatar')) return QatarSvg;
      if (lowerCarrier.includes('klm')) return KLMSvg;
    } else if (transportType.toLowerCase() === 'rail') {
      if (lowerCarrier.includes('rail1')) return Rail1Svg;
      if (lowerCarrier.includes('rail2')) return Rail2Svg;
    } else if (transportType.toLowerCase() === 'road') {
      if (lowerCarrier.includes('dhl')) return DhlSvg;
      if (lowerCarrier.includes('dsv')) return dsvSvg;
      if (lowerCarrier.includes('schenker')) return SchenkerSvg;
    } else {  // ocean, lcl, all default
      if (lowerCarrier.includes('sc')) return ScSvg;
      if (lowerCarrier.includes('cma')) return CmaSvg;
      if (lowerCarrier.includes('one')) return OneSvg;
      if (lowerCarrier.includes('maersk') || lowerCarrier.includes('mearsk') || lowerCarrier.includes('cosco')) return MearskSvg;
    }
    return null;
  };

  const getForwarderImage = (forwarder?: string) => {
    if (!forwarder) return null;
    const lowerForwarder = forwarder.toLowerCase();
    if (lowerForwarder.includes('dhl')) return DhlSvg;
    if (lowerForwarder.includes('dsv')) return dsvSvg;
    if (lowerForwarder.includes('ups')) return UpsSvg;
    if (lowerForwarder.includes('sch')) return SchSvg;
    if (lowerForwarder.includes('schenker')) return SchenkerSvg;
    return null;
  };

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

  // const handleView = (id: string) => {
  //   console.log(`View item ${id}`);
  //   router.push(`/shipments/${id}`, { scroll: false });
  // }

  return (
    <div className='w-full overflow-hidden rounded-lg border h-screen md:h-full'>
      <Table>
        <TableHeader className='bg-[#002B49]'>
          <TableRow>
            <TableHead className='w-[50px]'></TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              REFERENCE 1
            </TableHead>
            <TableHead className='w-[200px] whitespace-nowrap font-medium text-white'>
              REFERENCE 2
            </TableHead>
            <TableHead className='w-[180px] whitespace-nowrap font-medium text-white'>
              {type=='air'? 'AIR WAYBILL': 'CONTAINER Nr'}
            </TableHead>
            <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
              {type=='air'? 'NO. OF PIECES': 'BL NUMBER'}
            </TableHead>
            <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
              STATUS
            </TableHead>
            <TableHead className='whitespace-nowrap px-6 text-white'>
              <div className='flex items-center justify-between gap-14'>
                <div className='flex items-center gap-1'>
                  {type=='air'?<Plane  size={16}/>:type=='ocean'?<Ship size={16}/>:type=='rail'?<TramFront size={16}/>:type=='road'?<Kanban size={16}/>:type=='all'?<CirclePlus size={16}/>:<RefreshCcw size={16}/>}
                  ATD/POL
                </div>
                <div className='flex items-center gap-1'>
                  <ArrowBigRight width={16}/>
                  ETA/POD
                </div>
              </div>
            </TableHead>
            <TableHead className='w-[200px] whitespace-nowrap font-medium text-white text-center'>
            <div className='flex  gap-2'>
              <p>RECIPIENT</p> 
              <Image src={RecipientSvg} alt='icon'/>
              </div>
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              CARRIER
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              FORWARDER
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              CARGO
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              CBM
            </TableHead>
            <TableHead className='w-[50px]'></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((shipment, index) => {
            const isAir = shipment.type?.toLowerCase() === 'air';
            const transportType = shipment.type?.toLowerCase() || type;
            const carrierImage = getCarrierImage(transportType, shipment.carrier || shipment.purchaseOrder?.carrier);
            const forwarderImage = getForwarderImage(shipment.forwarder);
            return (
              <TableRow
                key={shipment._id}
                onClick={() => router.push(`/shipments/${shipment._id}`, { scroll: false })}
                className={`hover:cursor-pointer ${index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}`}
              >
                <TableCell className='p-2'>
                  <Checkbox className='rounded-sm' />
                </TableCell>
                <TableCell className='p-2'>
                  <div className='flex items-center'>
                    <span className='pl-2 text-sm font-medium'>
                      {shipment.purchaseOrder?.reference1 || 'N/A'}
                    </span>
                  </div>
                </TableCell>
                <TableCell className='p-2'>
                  <div className='space-y-0.5'>
                    <div className='text-sm'>{shipment.purchaseOrder?.reference2 || 'N/A'}</div>
                    <div className='text-xs text-gray-500'>
                      {shipment.purchaseOrder?.purchaseOrderNumber || 'N/A'}
                    </div>
                    <div className='whitespace-nowrap text-xs text-gray-500'>
                      {shipment.items?.[0]?.description || 'No description'}
                    </div>
                  </div>
                </TableCell>
                <TableCell className='p-2'>
                  {!isAir ? (
                    <div className='space-y-0.5'>
                      <div className='whitespace-nowrap text-sm'>
                        { shipment.shipmentNumber || 'N/A'}
                      </div>
                      <div className='text-xs text-gray-500'>
                        {shipment.carrier || shipment.purchaseOrder?.carrier || 'N/A'}
                      </div>
                    </div>
                  ) : (
                    <div>
                      {shipment.airWaybill || 'N/A'}
                    </div>
                  )}
                </TableCell>
                <TableCell className='p-2 pl-4'>
                  {!isAir ? (
                    <div className='space-y-0.5'>
                      <div className='text-sm'>{shipment.blNumber || 'N/A'}</div>
                      <div className='text-xs text-gray-500'>
                        {shipment.shipmentNumber || shipment.items?.length || 0}
                      </div>
                    </div>
                  ) : (
                    <div className='text-center'>{shipment.numberOfPieces || shipment.items?.length || 0}</div>
                  )}
                </TableCell>
                <TableCell className='p-2'>
                  <div className='space-y-1'>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        shipment.status === 'Delivered'
                          ? 'bg-[#E6FFF2] text-green-700'
                          : shipment.status === 'In Transit'
                            ? 'bg-[#FFF4E5] text-orange-700'
                            : shipment.status === 'Pending'
                              ? 'bg-[#E3F2FD] text-blue-700'
                              : 'bg-red-100 text-red-700'
                      }`}
                    >
                      • {shipment.status || 'N/A'}
                    </span>
                    <div className='whitespace-nowrap text-xs text-gray-500'>
                      {shipment.dispatchedAt ? new Date(shipment.dispatchedAt).toLocaleDateString() : 'N/A'} - {shipment.status} At {shipment.finalDestination || 'Destination'}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className='space-y-1'>
                    <div className='flex items-center justify-between font-medium'>
                      <span>{shipment.departureFrom || 'N/A'}</span>{' '}
                      <span>{shipment.finalDestination || 'N/A'}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 fill-current text-[#012F53]' />
                      <Progress value={getProgressValue(shipment.status)} className='h-2' />
                      <CircleCheck className='h-4' />
                    </div>
                    <div className='flex items-center justify-between text-sm text-gray-500'>
                      <span>ETD: {shipment.dispatchedAt ? new Date(shipment.dispatchedAt).toLocaleDateString() : 'N/A'}</span>{' '}
                      <span>ETA: {shipment.scheduledDeliveryDate ? new Date(shipment.scheduledDeliveryDate).toLocaleDateString() : 'N/A'}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className='p-2 '>
                  <div className='flex items-center gap-1'>
                    <ReactCountryFlag
                      countryCode={shipment.purchaseOrder?.supplierParty?.flag?.toUpperCase() || 'UN'}
                      svg
                      className='h-4 w-5 rounded-sm'
                    />
                    <span className='text-sm'>{shipment.purchaseOrder?.supplierParty?.flag || 'N/A'}</span>
                    <span className='text-gray-400'><ChevronRight width={16}/></span>
                    <ReactCountryFlag
                      countryCode={shipment.purchaseOrder?.buyerParty?.flag?.toUpperCase() || 'UN'}
                      svg
                      className='h-4 w-5 rounded-sm'
                    />
                    <span className='text-sm'>
                      {shipment.purchaseOrder?.buyerParty?.flag || 'N/A'}
                    </span>
                  </div>
                </TableCell>
                <TableCell className='whitespace-nowrap p-2 pl-7'>
                  {carrierImage ? (
                    <Image
                      src={carrierImage}
                      alt='carrier'
                      className={(transportType === 'rail' || transportType === 'road') ? 'h-20 w-20' : 'h-8 w-12'}
                    />
                  ) : (
                    <span>{shipment.carrier || shipment.purchaseOrder?.carrier || 'N/A'}</span>
                  )}
                </TableCell>
                <TableCell className='whitespace-nowrap p-2 pl-6'>
                  {forwarderImage ? (
                    <Image src={forwarderImage} alt='forwarder' className='h-6 w-14'/>
                  ) : (
                    <span>{shipment.forwarder || 'N/A'}</span>
                  )}
                </TableCell>
                <TableCell className='whitespace-nowrap p-2 '>
                  <span>{shipment.cargo || '1 * 20 container'}</span>
                </TableCell>
                <TableCell className='whitespace-nowrap p-2 pl-5'>
                  <span>{shipment.cbm || 'N/A'}</span>
                </TableCell>
                <TableCell className='p-2'>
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
            );
          })}
        </TableBody>
      </Table>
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