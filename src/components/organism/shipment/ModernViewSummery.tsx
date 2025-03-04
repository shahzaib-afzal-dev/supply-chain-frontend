import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  Download,
  HelpCircle,
  Info,
  Lightbulb,
  MapPin,
  Ship,
  ThumbsDown,
  ThumbsUp,
  Trash2
} from 'lucide-react'
import Image from 'next/image'
import TransportSvg from '@/assets/shipment/details/transport.svg'

export default function ModernViewSummery() {
  return (
    <div className='grid grid-cols-1 gap-6 text-[#003F72] md:grid-cols-[2fr,1fr]'>
      <div className='space-y-6'>
        <div className='flex flex-col items-start justify-between rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 p-8 md:flex-row'>
          <div>
            <div className='mb-4 flex items-center justify-between gap-2'>
              <h2 className='text-lg font-semibold'>0 tasks to complete</h2>
              <HelpCircle className='h-4 w-4 text-gray-400' />
            </div>
            <div className='space-y-4'>
              <div className='shipmentSummaryTab flex items-center justify-between gap-4 rounded-lg p-4 md:gap-8'>
                <div>
                  <div className='font-medium'>Submit shipping instruction</div>
                  <div className='text-sm text-[#012F53]'>
                    Deadline not available
                  </div>
                </div>
                <CircleCheck className='h-6 w-6 rounded-full border-none bg-green-500 text-white' />
              </div>
              <div className='shipmentSummaryTab flex items-center justify-between gap-4 rounded-lg p-4'>
                <div>
                  <div className='font-medium'>Submit VGM</div>
                  <div className='text-sm text-[#012F53]'>
                    Deadline not available
                  </div>
                </div>
                <CircleCheck className='h-6 w-6 rounded-full border-none bg-green-500 text-white' />
              </div>
              <div className='shipmentSummaryTab flex items-center justify-between gap-4 rounded-lg p-4'>
                <div>
                  <div className='font-medium'>Pick empty container</div>
                  <div className='text-sm text-[#012F53]'>
                    Deadline not available
                  </div>
                </div>
                <CircleCheck className='h-6 w-6 rounded-full bg-green-500 text-white' />
              </div>
            </div>
            <Button className='mt-4'>View all tasks</Button>
          </div>
          <div>
            <div className='mb-4 flex items-center justify-between gap-2'>
              <h2 className='text-lg font-semibold'>5 documents issued</h2>
              <HelpCircle className='h-4 w-4 text-gray-400' />
            </div>
            <div className='space-y-4'>
              <div className='shipmentSummaryTab flex items-center justify-between gap-4 rounded-lg p-4 md:gap-14'>
                <div>
                  <div className='font-medium'>Delivery order</div>
                  <div className='text-sm text-[#012F53]'>
                    on 13 Sep 2024, 07:38 UTC
                  </div>
                </div>
                <Button variant='ghost' size='icon'>
                  <Download className='h-4 w-4' />
                </Button>
              </div>
              <div className='shipmentSummaryTab flex items-center justify-between rounded-lg p-4'>
                <div>
                  <div className='font-medium'>Arrival notice</div>
                  <div className='text-sm text-[#012F53]'>
                    on 10 Sep 2024, 11:07 UTC
                  </div>
                </div>
                <Button variant='ghost' size='icon'>
                  <Download className='h-4 w-4' />
                </Button>
              </div>
              <div className='shipmentSummaryTab flex items-center justify-between rounded-lg p-4'>
                <div>
                  <div className='font-medium'>Original Bill of Lading</div>
                  <div className='text-sm text-[#012F53]'>
                    on 15 Aug 2024, 23:35 UTC
                  </div>
                </div>
                <Button variant='ghost' size='icon'>
                  <Info className='h-4 w-4 text-gray-400' />
                </Button>
              </div>
            </div>
            <Button className='mt-4'>View all documents</Button>
          </div>
        </div>

        <div className='rounded-3xl shipmentTransportSummaryContainer '>
          <div className='mb-4 flex items-center gap-2 p-8'>
            <Image src={TransportSvg} alt='icon svg' />
            <h2 className='text-lg font-semibold'>Transport plan summary</h2>
          </div>
          <div className='space-y-2 border-b-2 pb-8 p-8'>
            <div className='flex justify-between'>
              <div>
                <div className='font-bold'>
                  Status:{' '}
                  <span className='text-sm font-light text-[#012F53]'>
                    Completed
                  </span>
                </div>
                <div className='font-bold'>
                  Last event:{' '}
                  <span className='text-sm font-light text-[#012F53]'>
                    Empty container return at Kramer Delta / RCT, NL
                    <br />
                    on 30 Sep 2024, 11:24
                  </span>
                </div>
              </div>
              <div>
                <div className='font-bold'>Transit time:</div>
                <div className='text-sm text-[#012F53]'>37 days</div>
              </div>
            </div>
            <Button>Track shipment</Button>
          </div>
          <div className='relative mb-8 px-1 mt-4 grid grid-cols-1 md:gap-8 md:grid-cols-2 md:p-0'>
            <div className='md:pl-8'>
              <p className='mb-4 font-bold text-blue-950'>Origin</p>
              <div className='flex items-center'>
                <div className='mr-4'>
                  <div className='ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#012846]'>
                    <Ship className='text-white' size={20} />
                  </div>
                </div>
              </div>
            </div>

            <div className=''>
              <p className='mb-4 md:pr-6 text-end font-bold text-blue-950'>
                Destination
              </p>
              <div className='flex items-center pr-8 md:pr-14'>
                <div className='ml-auto'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full bg-[#012846]'>
                    <Ship className='text-white' size={20} />
                  </div>
                </div>
              </div>
            </div>

            {/* Connecting line */}
            {/* <div className='absolute left-[4rem] right-[6.5rem] top-[3.5rem] h-0.5 bg-[#1e3a8a]'></div> */}
            <div className='absolute left-[2rem] right-[4.7rem] md:left-[4rem] md:right-[5.7rem] top-[3.5rem] h-1 bg-blue-950 after:absolute after:right-[-10px] after:top-[-5.5px] after:border-[8px] after:border-transparent after:border-l-blue-950 after:content-[""]'></div>
          </div>

          <div className='grid grid-cols-1 gap-8 text-blue-950 md:grid-cols-2 p-8'>
            <div>
              <p className='mb-2 text-sm'>Departure: First port of loading</p>
              <p className='mb-1 flex items-start gap-1 font-medium'>
                <MapPin size={14} className='mt-1' />2 Beilun Container Terminal
                Phase 4, Ningbo, CN
              </p>

              <div className='mb-1 flex items-center gap-2'>
                <Clock size={14} />
                <p className='text-sm '>18 Aug 2024, 11:30</p>
              </div>

              <div className='mb-1 flex gap-2'>
                <Ship size={14} className='mt-1' />
                <div>
                  <p className='text-sm '>MADRID MAERSK, Y24</p>
                  <p className='text-sm '>
                    Voyage: 431W Flag: DK
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className='mb-2 text-sm'>Arrival: Last port of discharge</p>
              <p className='mb-1 flex gap-1 font-medium'>
                <MapPin size={14} className='mt-1' />2 APM 2 Terminal Maasvlakte
                II, Rotterdam, NL
              </p>

              <div className='mb-1 flex items-center gap-2'>
                <Clock size={14} />
                <p className='text-sm '>18 Aug 2024, 11:30</p>
              </div>

              <div className='mb-1 flex gap-2'>
                <Ship size={14} className='mt-1' />
                <div>
                  <p className='text-sm '>MADRID MAERSK, Y24</p>
                  <p className='text-sm '>
                    Voyage: 431W Flag: DK
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='mt-4 pt-8 md:text-end md:mr-6 text-center text-blue-950'>
            {/* <button className='flex w-full items-center justify-between py-2 text-left text-[#1e3a8a]'> */}
            <span>Transport plan changes</span>
            {/* <ChevronDown className='h-5 w-5 text-[#1e3a8a]' /> */}
            {/* </button> */}
          </div>

          <div className='pt-4 '>
            <div className='w-full'>
              <button className='flex w-full items-center justify-between px-4 py-2 text-left '>
                <span>Transport plan change reason</span>
                <ChevronDown className='h-5 w-5 ' />
              </button>
            </div>

            <div className='w-full'>
              <button className='flex w-full items-center justify-between rounded-lg shipmentSummaryTabHover px-4 py-2 text-left '>
                <span>Load and discharge details</span>
                <ChevronDown className='h-5 w-5 ' />
              </button>
            </div>
          </div>
        </div>
        {/* </div> */}
      </div>

      <div className='h-fit space-y-6 rounded-xl px-4 py-2 pb-44'>
        {/* //bg-gradient-to-r from-blue-50 to-purple-50 */}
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
                  B/L surrendered to Maersk via ECR by PASSION SHIPPING CO LTD
                </p>
                <p>on 12 Sep 2024, 08:21 UTC</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className='border-none bg-[#FDF4FF] p-4 pb-44 text-blue-900'>
          <h3 className='mb-4 font-semibold'>Import freetime ®</h3>
          <div className='mb-4 rounded-lg bg-blue-100 p-4'>
            <h4 className='text-center font-medium'>Detention</h4>
          </div>
          <div className='flex justify-between'>
            <div className='font-semibold'>Included Free Days</div>
            <div className='font-medium'>10 Days</div>
          </div>
          <div className='rounded-lg bg-blue-100 p-4'>
            <div className='mb-2 flex items-center gap-2'>
              <Lightbulb className='h-4 w-4' />
              <h4 className='font-semibold'>Did you know?</h4>
            </div>
            <p className='text-sm'>
              Additional free time can be purchased from 15 days before arrival
              of a shipment until 1 day after ETA.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
