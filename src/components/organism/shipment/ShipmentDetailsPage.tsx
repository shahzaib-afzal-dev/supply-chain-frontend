'use client'

import {
  Check,
  CircleCheck,
  Download,
  HelpCircle,
  Info,
  Lightbulb,
  MapPin,
  ThumbsDown,
  ThumbsUp,
  Trash2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useState } from 'react'
import ShipmentDetailsModrenViewPage from './ShipmentDetailsModrenViewPage'
// import ShipmentStatus from './ShipmentStatus'
import FileDashboard from './details/modernView/Document'
import ContainerTracking from './details/classicView/Containers'
import LogTable from './details/classicView/Logs'
import { ShipmentSection } from './status/ShipmentStatus'
import ShippingParties from './details/classicView/ShippingParties'
// import { ShipmentSection, type ShipmentItem } from './status/ShipmentStatus'
import ChargesAndInvoice from './details/classicView/ChargesInvoice'
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getShipmentAsync, getShipmentContainersAsync } from '@/store/modules/shipments/thunks';
import { selectCurrentShipment, selectShipmentsLoading, selectShipmentsError } from '@/store/modules/shipments/selectors';
import { format } from 'date-fns';
import { ShipmentItem as TableShipmentItem } from './status/ShipmentStatus';




export default function ShipmentDetailsPage() {
  const [view, setView] = useState('classic')
  // const [transitData, setTransitData] = useState<ShipmentItem[]>(transitItems)
  const [transitData, setTransitData] = useState<TableShipmentItem[]>([]);
  const [activeTab, setActiveTab] = useState('summary');

  const { slug } = useParams();
  console.log('Route parameters:', slug);
  const dispatch = useAppDispatch();
  const shipment = useAppSelector(selectCurrentShipment); // Fetched shipment data
  const loading = useAppSelector(selectShipmentsLoading); // Loading state
  const error = useAppSelector(selectShipmentsError); // Error state

  useEffect(() => {
    console.log('Shipment ID from URL:', slug); // Log the ID to verify it's being captured correctly
    if (slug) {
      dispatch(getShipmentAsync(slug as string)); // Dispatch the thunk to fetch the shipment
    }
  }, [dispatch, slug]);

  // Fetch containers when containers tab is active
  useEffect(() => {
    if (slug && activeTab === 'containers') {
      dispatch(getShipmentContainersAsync(slug as string));
    }
  }, [dispatch, slug, activeTab]);



  useEffect(() => {
    if (shipment) {
      // Map the shipment to TableShipmentItem format
      const etaDateStr = shipment.eta || shipment.scheduledDeliveryDate;
      const etdDateStr = shipment.etd || shipment.dispatchedAt;
      const etaDate = etaDateStr ? new Date(etaDateStr) : null;
      const etdDate = etdDateStr ? new Date(etdDateStr) : null;

      const daysEta = (etaDate && !isNaN(etaDate.getTime()))
        ? Math.floor((etaDate.getTime() - Date.now()) / (1000 * 3600 * 24)).toString()
        : 'N/A';

      const transitTimeCalc = (etaDate && etdDate && !isNaN(etaDate.getTime()) && !isNaN(etdDate.getTime()))
        ? Math.floor((etaDate.getTime() - etdDate.getTime()) / (1000 * 3600 * 24)).toString()
        : 'N/A';

      const mappedItem: TableShipmentItem = {
        _id: shipment._id,  // Add this (required)
        referenceNumber: shipment.purchaseOrder?.purchaseOrderNumber || 'N/A',
        description: shipment.purchaseOrder?.description || 'N/A',
        product: shipment.items?.[0]?.description || 'N/A',
        BrandBrandCountry: `${shipment.brand || shipment.purchaseOrder?.brand || 'N/A'} ${shipment.brandCountry || shipment.purchaseOrder?.buyerParty?.flag || ''}`,
        ProductionStage: shipment.productionStage || 'N/A',
        ApprovalPending: shipment.approvalPending || 'N/A',
        ProductionOnTimeDelayed: shipment.productionDelayed || shipment.productionOnTime || 'N/A',
        inspectionReport: `${shipment.inspectionReport || ''} ${shipment.cbmSheet || ''}`.trim() || 'N/A',
        cargoType: shipment.type || 'N/A',
        CBM: shipment.cbm?.toString() || 'N/A',
        googledriveproduction: shipment.googleDriveLinkETDProduction || 'N/A',
        googledrivedocument: shipment.googleDriveLinkDocuments || 'N/A',
        seaFreight: shipment.seaFreight?.toString() || 'N/A',
        deposit: shipment.deposit?.toString() || 'N/A',
        balancevalue: shipment.balanceValue?.toString() || 'N/A',
        originalValue: shipment.originalValue?.toString() || 'N/A',
        PaymentTerm: shipment.paymentTerm || shipment.purchaseOrder?.terms || 'N/A',
        MaturityDate: shipment.maturityDate ? new Date(shipment.maturityDate).toLocaleDateString() : 'N/A',
        paymentReceived: shipment.paymentReceived || (shipment.destinationPaymentReceived ? 'Received' : 'Not Received') || 'N/A',
        etd: etdDate ? etdDate.toLocaleDateString() : 'N/A',
        eta: etaDate ? etaDate.toLocaleDateString() : 'N/A',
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
        Deliveryschedulefinaldestinationdatetime: (shipment.deliveryScheduleFinalDestinationDate
          ? new Date(shipment.deliveryScheduleFinalDestinationDate).toLocaleString() + ' ' + (shipment.deliveryScheduleFinalDestinationTime || '')
          : 'N/A'),
        Deliveryschedulestorageifapplydatetime: (shipment.deliveryScheduleStorageDate
          ? new Date(shipment.deliveryScheduleStorageDate).toLocaleString() + ' ' + (shipment.deliveryScheduleStorageTime || '')
          : 'N/A'),
        Packingslipmade: shipment.packingslipMade ? 'Yes' : 'No',
        DestinationPaymentReceived: shipment.destinationPaymentReceived ? 'Received' : 'Not Received',
        invoiceNR: shipment.invoiceNumber || 'N/A',
        bcprocessed: shipment.bcProcessed ? 'Yes' : 'No',
        expectedProduction: shipment.expectedProductionReadyDate ? new Date(shipment.expectedProductionReadyDate).toLocaleDateString() : 'N/A',
        ReasonDelay: shipment.reasonDelay || 'N/A',
        Marketingpictures: shipment.marketingPictures && shipment.marketingPictures.length > 0 ? 'Available' : 'N/A',
        sampleDispatchReport: shipment.samplesDispatchReport || 'N/A',
      };
      setTransitData([mappedItem]);
    }
  }, [shipment]);

  if (loading) {
    return <div className='mx-auto p-4'>Loading shipment details...</div>;
  }

  if (error) {
    return <div className='mx-auto p-4'>Error: {error}</div>;
  }

  if (!shipment) {
    return <div className='mx-auto p-4'>Shipment not found.</div>;
  }




  return (
    // max-w-[1400px]
    <div className='mx-auto  p-4'>
      <div className='mb-6 flex flex-col items-center justify-between gap-2 md:flex-row'>
        <h1 className='text-2xl font-semibold text-blue-900'>
          Shipment details for {shipment.shipmentNumber || 'N/A'}
          {/* Shipment details */}
        </h1>
        <div className='flex items-center gap-4 rounded-lg bg-white pl-2 shadow-md'>
          <span className='text-sm text-blue-900'>
            B/L, booking, container or booked by reference number
          </span>
          <Button className='text-sm'>View Details</Button>
        </div>
      </div>

      <div className='mb-6 flex w-fit gap-2 rounded-full bg-white px-2 py-1 shadow-md'>
        <Button
          variant='secondary'
          className={`rounded-full ${view == 'classic' ? 'bg-white text-blue-900' : 'bg-[#012F53] text-white hover:bg-blue-950 hover:shadow-lg'}`}
          onClick={() => {
            setView('modren')
          }}
        >
          Modern View
        </Button>
        <Button
          variant='secondary'
          className={`rounded-full ${view == 'classic' ? 'bg-[#012F53] text-white hover:bg-blue-950 hover:shadow-lg' : 'bg-white text-blue-900'}`}
          onClick={() => {
            setView('classic')
          }}
        >
          Classic View
        </Button>
      </div>

      {view == 'classic' ? (
        <>
          <Card className='mb-6 rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 p-6'>
            <div className='flex flex-col items-start justify-between md:flex-row'>
              <div>
                <div className='text-sm text-blue-900'>
                  B/L number: {shipment.blNumber || 'N/A'}
                  {/* B/L number: 278847426: 86784270001 */}
                </div>
                <div className='font-bold text-blue-900'>Track</div>
              </div>
              <div className='flex flex-col gap-16 md:flex-row'>
                <div>
                  <div className='mb-1 flex items-center gap-2'>
                    <MapPin className='h-4 w-4' />
                    <span className='font-bold text-blue-900'>
                      {shipment.departureFrom || 'N/A'}
                      {/* Shanghai, CN */}
                    </span>
                  </div>
                  <div className='text-sm text-blue-900'>
                    Departed {shipment.departureFrom || 'N/A'}
                    {/* Shanghai, China, CN */}
                  </div>
                  <div className='text-sm text-blue-900'>
                    {shipment.dispatchedAt ? new Date(shipment.dispatchedAt).toLocaleString() : 'N/A'}
                    {/* 19 JUL, 23:00 */}
                  </div>
                </div>
                <div>
                  <div className='mb-1 flex items-center gap-2'>
                    <MapPin className='h-4 w-4' />
                    <span className='font-bold text-blue-900'>
                      {shipment.finalDestination || 'N/A'}
                      {/* Rotterdam, NL */}
                    </span>
                  </div>
                  <div className='text-sm text-blue-900'>
                    Arrived {shipment.finalDestination || 'N/A'}
                    {/* Rotterdam, Netherlands, NL */}
                  </div>
                  <div className='text-sm text-blue-900'>
                    {/* 20 JUL, 24:00 */}
                    {shipment.scheduledDeliveryDate ? new Date(shipment.scheduledDeliveryDate).toLocaleString() : 'N/A'}

                  </div>
                </div>
                <div>
                  <div className='font-bold text-blue-900'>
                    Fabrics, nos, textiles
                  </div>
                  <div className='text-sm text-blue-900'>
                    in 1 x 40 Dry High
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className='flex h-auto w-full flex-col justify-start rounded-none border-b bg-transparent p-0 md:flex-row'>
              <TabsTrigger
                value='summary'
                className='rounded-none border-b-2 border-transparent text-blue-900 data-[state=active]:border-black data-[state=active]:bg-transparent'
              >
                Summary
              </TabsTrigger>
              <TabsTrigger
                value='Shipment Status'
                className='rounded-none border-b-2 border-transparent text-blue-900 data-[state=active]:border-black data-[state=active]:bg-transparent'
              >
                Shipment Status
              </TabsTrigger>
              <TabsTrigger
                value='documents'
                className='rounded-none border-b-2 border-transparent text-blue-900 data-[state=active]:border-black data-[state=active]:bg-transparent'
              >
                Documents
              </TabsTrigger>
              <TabsTrigger
                value='containers'
                className='rounded-none border-b-2 border-transparent text-blue-900 data-[state=active]:border-black data-[state=active]:bg-transparent'
              >
                Containers & VGM
              </TabsTrigger>
              <TabsTrigger
                value='parties'
                className='rounded-none border-b-2 border-transparent text-blue-900 data-[state=active]:border-black data-[state=active]:bg-transparent'
              >
                Parties
              </TabsTrigger>
              <TabsTrigger
                value='charges'
                className='rounded-none border-b-2 border-transparent text-blue-900 data-[state=active]:border-black data-[state=active]:bg-transparent'
              >
                Charges & Invoices
              </TabsTrigger>
              <TabsTrigger
                value='log'
                className='rounded-none border-b-2 border-transparent text-blue-900 data-[state=active]:border-black data-[state=active]:bg-transparent'
              >
                Log
              </TabsTrigger>
            </TabsList>
            <TabsContent value='summary' className='mt-6'>
              <div className='grid grid-cols-1 gap-6 md:grid-cols-[2fr,1fr]'>
                <div className='space-y-6'>
                  <div className='flex flex-col items-start justify-between rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 p-8 md:flex-row'>
                    <div>
                      <div className='mb-4 flex items-center justify-between gap-2'>
                        <h2 className='text-lg font-semibold text-blue-900'>
                          0 tasks to complete
                        </h2>
                        <HelpCircle className='h-4 w-4 text-gray-400' />
                      </div>
                      <div className='space-y-4'>
                        <div className='flex items-center justify-between gap-4 rounded-lg bg-white p-4 md:gap-8'>
                          <div>
                            <div className='font-medium text-blue-900'>
                              Submit shipping instruction
                            </div>
                            <div className='text-sm text-blue-900'>
                              Deadline not available
                            </div>
                          </div>
                          <CircleCheck className='h-5 w-5 text-green-500' />
                        </div>
                        <div className='flex items-center justify-between gap-4 rounded-lg bg-white p-4'>
                          <div>
                            <div className='font-medium text-blue-900'>
                              Submit VGM
                            </div>
                            <div className='text-sm text-blue-900'>
                              Deadline not available
                            </div>
                          </div>
                          <CircleCheck className='h-5 w-5 text-green-500' />
                        </div>
                        <div className='flex items-center justify-between gap-4 rounded-lg bg-white p-4'>
                          <div>
                            <div className='font-medium text-blue-900'>
                              Pick empty container
                            </div>
                            <div className='text-sm text-blue-900'>
                              Deadline not available
                            </div>
                          </div>
                          <CircleCheck className='h-5 w-5 text-green-500' />
                        </div>
                      </div>
                      <Button className='mt-4'>View all tasks</Button>
                    </div>
                    <div className='ml-2'>
                      <div className='mb-4 flex items-center justify-between gap-2 '>
                        <h2 className='text-lg font-semibold text-blue-900'>
                          {shipment.documents.length} {shipment.documents?.length === 1 ? 'document' : 'documents'} issued
                        </h2>
                        <HelpCircle className='h-4 w-4 text-gray-400' />
                      </div>
                      <div className='space-y-4' key={shipment.documents[shipment.documents.length - 1]?._id}>
                        {shipment.documents.length > 0 ? (
                          shipment.documents.slice(0, 3).map((doc) => (  // Show up to 3, like static example
                            <div key={doc?._id} className='flex items-center justify-between gap-4 rounded-lg bg-white p-4 md:gap-14'>
                              <div>
                                <div className='font-medium text-blue-900'>
                                  {doc?.name || doc?.type}  {/* Use name or fallback to type */}
                                </div>
                                <div className="text-sm text-blue-900">
                                  {doc?.date ? `on ${format(new Date(doc.date), 'MMM dd yyyy, HH:mm')} UTC` : ''}
                                </div>

                              </div>
                              <Button variant='ghost' size='icon' asChild>
                                <a href={doc?.url} download>
                                  <Download className='h-4 w-4 text-blue-900' />
                                </a>
                              </Button>
                            </div>
                          ))
                        ) : (
                          <div className='text-sm text-gray-500'>No documents available.</div>
                        )}
                      </div>
                      <Button className='mt-4'>View all documents</Button>
                    </div>
                  </div>

                  <div className='rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 p-8'>
                    <h2 className='mb-4 text-lg font-semibold'>
                      Transport plan summary
                    </h2>
                    <div className='space-y-2'>
                      <div className='flex justify-between'>
                        <div>
                          <div className='font-medium'>Status: Completed</div>
                          <div className='text-sm text-gray-600'>
                            Last event: Empty container return at Kramer Delta /
                            RCT, NL on 30 Sep 2024, 11:24
                          </div>
                        </div>
                        <div>
                          <div className='font-medium'>Transit time:</div>
                          <div className='text-sm text-gray-600'>37 days</div>
                        </div>
                      </div>
                      <Button>Track shipment</Button>
                    </div>
                  </div>
                </div>

                <div className='space-y-6 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2'>
                  <Card className='sideBar rounded-2xl p-4 text-white'>
                    <div className='mb-4 flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <Trash2 className='h-4 w-4' />
                        <h3 className='font-semibold'>Bill of Lading</h3>
                        <Info className='h-4 w-4' />
                      </div>
                      <div className='flex gap-2'>
                        <Button variant='ghost' size='icon'>
                          <ThumbsUp className='h-4 w-4' />
                        </Button>
                        <Button variant='ghost' size='icon'>
                          <ThumbsDown className='h-4 w-4' />
                        </Button>
                      </div>
                    </div>
                    <div className='space-y-2'>
                      <div className='flex items-center gap-2'>
                        <Check className='h-4 w-4 text-green-500' />
                        <div className='text-sm'>
                          <p>
                            B/L surrendered to Maersk via ECR by PASSION
                            SHIPPING CO LTD
                          </p>
                          <p>on 12 Sep 2024, 08:21 UTC</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className='p-4 text-blue-900'>
                    <h3 className='mb-4 font-semibold'>Import freetime ®</h3>
                    <div className='mb-4 rounded-lg bg-blue-50 p-4'>
                      <h4 className='mb-2 font-medium'>Detention</h4>
                    </div>
                    <div className='flex justify-between'>
                      <div className='font-semibold'>Included Free Days</div>
                      <div className='font-medium'>10 Days</div>
                    </div>
                    <div className='rounded-lg bg-blue-50 p-4'>
                      <div className='mb-2 flex items-center gap-2'>
                        <Lightbulb className='h-4 w-4' />
                        <h4 className='font-semibold'>Did you know?</h4>
                      </div>
                      <p className='text-sm'>
                        Additional free time can be purchased from 15 days
                        before arrival of a shipment until 1 day after ETA.
                      </p>
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value='Shipment Status' className='mt-6'>
              {/* <ShipmentStatus/> */}
              {/* <ShipmentSection title='Transit' items={transitItems} onUpdateItems={updatedItems => setTransitItems(updatedItems)} /> */}
              {/* <ShipmentSection
                title="Transit Items"
                items={transitData}
                onUpdateItems={(updatedItems) => setTransitData(updatedItems)}
              /> */}
              <ShipmentSection title={`Shipment Details - Status: ${shipment?.status || 'N/A'}`} items={transitData} onUpdateItems={(updatedItems) => setTransitData(updatedItems)} />
            </TabsContent>
            <TabsContent value='documents' className='mt-6'>
              <FileDashboard documents={shipment.documents} shipment={shipment} />
            </TabsContent>
            <TabsContent value='containers' className='mt-6'>
              <ContainerTracking shipments={shipment ? [shipment] : []} />
            </TabsContent>
            <TabsContent value='parties' className='mt-6'>
              <ShippingParties />
            </TabsContent>
            <TabsContent value='charges' className='mt-6'>
              <ChargesAndInvoice />
            </TabsContent>
            <TabsContent value='log' className='mt-6'>
              <LogTable />
            </TabsContent>
          </Tabs>
        </>
      ) : (
        <ShipmentDetailsModrenViewPage shipment={shipment} />
      )}
    </div>
  )
}
