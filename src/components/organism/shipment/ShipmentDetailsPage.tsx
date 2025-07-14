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
// import { ShipmentItem, ShipmentSection } from './status/ShipmentStatus'
import ShippingParties from './details/classicView/ShippingParties'
import { ShipmentSection, type ShipmentItem } from './status/ShipmentStatus'
import ChargesAndInvoice from './details/classicView/ChargesInvoice'

const transitItems: ShipmentItem[] = [
  {
    referenceNumber: 'RHB2412NL',
    description:
      'ETD 30-05-2024 NAC 92072 XPR-0108-0063 Knee Pillow Anthra + WhiteX',
    product: 'Fleece Plaid Sherpa',
    BrandBrandCountry: 'Nightcare The Netherlands',
    ProductionStage: 'Completed',
    ApprovalPending: 'Completed',
    ProductionOnTimeDelayed: 'Delayed 7 Days',
    inspactionReport:
      'Inspection Report Completed CBM Sheet Old Method Not Required',
    cargoType: '1x40FTHQ',
    CBM: '56',
    googledriveproduction: 'https ://drive.google .com/drive/f',
    googledrivedocument: 'https ://drive.google .com/drive/f',
    seaFreight: '7135',
    deposit: '9450',
    balancevalue: '0',
    originalValue: '29444.5',
    PaymentTerm: '20/80% Before Arrival',
    MaturityDate: ' ',
    paymentRecieved: 'Received',
    etd: '22-06-2024',
    eta: '21-06-2024',
    dayseta: '=Y44-TODAY()',
    transitTime: '=X7-Y7',
    departurePort: 'SHANGHAI',
    destinationport: 'ROTTERDAM',
    TrackingLink: '',
    ShippingLineCarrier: 'one',
    TelexArranged: 'ARRANGED',
    ContainerNumber: 'ONEU1208572',
    BLNumber: 'ONEYSHAE30796600',
    Vessel: 'HMM COPENHAGEN 014W',
    UpdatedinERP: '',
    Scheduledfordelivery: '',
    Deliveredforstorage: '',
    DeliveredorHandedoverFinalDestination: '',
    Deliveryschedulefinaldestinationdatetime: '',
    Deliveryschedulestorageifapplydatetime: '',
    Packingslipmade: '',
    DestinationPaymentReceived: '',
    invoiceNR: '',
    bcprocessed: '',
    expactedProduction: '',
    ReasonDelay: 'Loading Approval',
    Marketingpictures: 'N.A.',
    sampleDispatchReport: 'Old Method'
  }
  // {
  //   referenceNumber: 'RHB2418NL',
  //   description:
  //     'ETD 10-05-2024 NAC 92951 XWeighted Blanket V-Package week 31X',
  //   product: 'Weighted blanket,mattress sample',
  //   BrandBrandCountry: 'V Pack The Netherlands',
  //   ProductionStage: 'Completed',
  //   ApprovalPending: 'Completed',
  //   ProductionOnTimeDelayed: 'Delayed 7 Days',
  //   inspactionReport:
  //     'Inspection Report Completed CBM Sheet Old Method Not Required',
  //   cargoType: '1x40FTHQ',
  //   CBM: '56',
  //   googledriveproduction: 'https ://drive.google .com/drive/f',
  //   googledrivedocument: 'https ://drive.google .com/drive/f',
  //   seaFreight: '7135',
  //   deposit: '9450',
  //   balancevalue: '0',
  //   originalValue: '29444.5',
  //   PaymentTerm: '20/80% Before Arrival',
  //   MaturityDate: ' ',
  //   paymentRecieved: 'Received',
  //   etd: '22-06-2024',
  //   eta: '21-06-2024',
  //   dayseta: '=Y44-TODAY()',
  //   transitTime: '=X7-Y7',
  //   departurePort: 'SHANGHAI',
  //   destinationport: 'ROTTERDAM',
  //   TrackingLink: '',
  //   ShippingLineCarrier: 'one',
  //   TelexArranged: 'ARRANGED',
  //   ContainerNumber: 'ONEU1208572',
  //   BLNumber: 'ONEYSHAE30796600',
  //   Vessel: 'HMM COPENHAGEN 014W',
  //   UpdatedinERP: '',
  //   Scheduledfordelivery: '',
  //   Deliveredforstorage: '',
  //   DeliveredorHandedoverFinalDestination: '',
  //   Deliveryschedulefinaldestinationdatetime: '',
  //   Deliveryschedulestorageifapplydatetime: '',
  //   Packingslipmade: '',
  //   DestinationPaymentReceived: '',
  //   invoiceNR: '',
  //   bcprocessed: '',
  //   expactedProduction: '',
  //   ReasonDelay: 'Loading Approval',
  //   Marketingpictures: 'N.A.',
  //   sampleDispatchReport: 'Old Method'
  // },
  // {
  //   referenceNumber: 'RHB2415NL',
  //   description: 'ETD 04-09-2024 NAP 92951 XPrayer Mat Week 4-2025X',
  //   product: 'bamboo pillow',
  //   BrandBrandCountry: 'PRO VBI Netherlands',
  //   ProductionStage: 'Completed',
  //   ApprovalPending: 'Completed',
  //   ProductionOnTimeDelayed: 'Delayed 7 Days',
  //   inspactionReport:
  //     'Inspection Report Completed CBM Sheet Old Method Not Required',
  //   cargoType: '1x40FTHQ',
  //   CBM: '56',
  //   googledriveproduction: 'https ://drive.google .com/drive/f',
  //   googledrivedocument: 'https ://drive.google .com/drive/f',
  //   seaFreight: '7135',
  //   deposit: '9450',
  //   balancevalue: '0',
  //   originalValue: '29444.5',
  //   PaymentTerm: '20/80% Before Arrival',
  //   MaturityDate: ' ',
  //   paymentRecieved: 'Received',
  //   etd: '22-06-2024',
  //   eta: '21-06-2024',
  //   dayseta: '=Y44-TODAY()',
  //   transitTime: '=X7-Y7',
  //   departurePort: 'SHANGHAI',
  //   destinationport: 'ROTTERDAM',
  //   TrackingLink: '',
  //   ShippingLineCarrier: 'one',
  //   TelexArranged: 'ARRANGED',
  //   ContainerNumber: 'ONEU1208572',
  //   BLNumber: 'ONEYSHAE30796600',
  //   Vessel: 'HMM COPENHAGEN 014W',
  //   UpdatedinERP: '',
  //   Scheduledfordelivery: '',
  //   Deliveredforstorage: '',
  //   DeliveredorHandedoverFinalDestination: '',
  //   Deliveryschedulefinaldestinationdatetime: '',
  //   Deliveryschedulestorageifapplydatetime: '',
  //   Packingslipmade: '',
  //   DestinationPaymentReceived: '',
  //   invoiceNR: '',
  //   bcprocessed: '',
  //   expactedProduction: '92951 XPrayer Mat Week 4-',
  //   ReasonDelay: 'Loading Approval',
  //   Marketingpictures: 'Uploaded for Approval',
  //   sampleDispatchReport: 'Completed'
  // }
]

export default function ShipmentDetailsPage() {
  const [view, setView] = useState('classic')
  const [transitData, setTransitData] = useState<ShipmentItem[]>(transitItems)
  return (
    // max-w-[1400px]
    <div className='mx-auto  p-4'>
      <div className='mb-6 flex flex-col items-center justify-between gap-2 md:flex-row'>
        <h1 className='text-2xl font-semibold text-blue-900'>
          Shipment details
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
                  B/L number: 278847426: 86784270001
                </div>
                <div className='font-bold text-blue-900'>Track</div>
              </div>
              <div className='flex flex-col gap-16 md:flex-row'>
                <div>
                  <div className='mb-1 flex items-center gap-2'>
                    <MapPin className='h-4 w-4' />
                    <span className='font-bold text-blue-900'>
                      Shanghai, CN
                    </span>
                  </div>
                  <div className='text-sm text-blue-900'>
                    Departed Shanghai, China, CN
                  </div>
                  <div className='text-sm text-blue-900'>19 JUL, 23:00</div>
                </div>
                <div>
                  <div className='mb-1 flex items-center gap-2'>
                    <MapPin className='h-4 w-4' />
                    <span className='font-bold text-blue-900'>
                      Rotterdam, NL
                    </span>
                  </div>
                  <div className='text-sm text-blue-900'>
                    Arrived Rotterdam, Netherlands, NL
                  </div>
                  <div className='text-sm text-blue-900'>20 JUL, 24:00</div>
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
          <Tabs defaultValue='summary'>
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
                    <div>
                      <div className='mb-4 flex items-center justify-between gap-2'>
                        <h2 className='text-lg font-semibold text-blue-900'>
                          5 documents issued
                        </h2>
                        <HelpCircle className='h-4 w-4 text-gray-400' />
                      </div>
                      <div className='space-y-4'>
                        <div className='flex items-center justify-between gap-4 rounded-lg bg-white p-4 md:gap-14'>
                          <div>
                            <div className='font-medium text-blue-900'>
                              Delivery order
                            </div>
                            <div className='text-sm text-blue-900'>
                              on 13 Sep 2024, 07:38 UTC
                            </div>
                          </div>
                          <Button variant='ghost' size='icon'>
                            <Download className='h-4 w-4 text-blue-900' />
                          </Button>
                        </div>
                        <div className='flex items-center justify-between rounded-lg bg-white p-4'>
                          <div>
                            <div className='font-medium text-blue-900'>
                              Arrival notice
                            </div>
                            <div className='text-sm text-blue-900'>
                              on 10 Sep 2024, 11:07 UTC
                            </div>
                          </div>
                          <Button variant='ghost' size='icon'>
                            <Download className='h-4 w-4 text-blue-900' />
                          </Button>
                        </div>
                        <div className='flex items-center justify-between rounded-lg bg-white p-4'>
                          <div>
                            <div className='font-medium text-blue-900'>
                              Original Bill of Lading
                            </div>
                            <div className='text-sm text-blue-900'>
                              on 15 Aug 2024, 23:35 UTC
                            </div>
                          </div>
                          <Info className='h-4 w-4 text-gray-400' />
                        </div>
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
              <ShipmentSection
                    title="Transit Items"
                    items={transitData}
                    onUpdateItems={(updatedItems) => setTransitData(updatedItems)}
              />
            </TabsContent>
            <TabsContent value='documents' className='mt-6'>
              <FileDashboard />
            </TabsContent>
            <TabsContent value='containers' className='mt-6'>
              <ContainerTracking />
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
        <ShipmentDetailsModrenViewPage />
      )}
    </div>
  )
}
