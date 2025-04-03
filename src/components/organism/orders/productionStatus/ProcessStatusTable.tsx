'use client'
// import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Image from 'next/image'
import NLFlag from '@/assets/shipment/overview/flags/NL.svg'
import GRFlag from '@/assets/shipment/overview/flags/GR.svg'
import PKFlag from '@/assets/shipment/overview/flags/Pak.svg'
import CHFlag from '@/assets/shipment/overview/flags/CH.svg'
import FRFlag from '@/assets/shipment/overview/flags/FR.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import { useRouter } from 'next/navigation'
import { Flag, SquarePen } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProcessStatusProps {
  title: string
}
export default function ProcessStatus({ title }: ProcessStatusProps) {
  const router = useRouter()
  return (
    <div className='mx-auto w-full p-1 lg:py-3'>
      <div className='my-4 flex flex-col items-center justify-between lg:-mb-6 lg:flex-row'>
        <h1 className='text-2xl font-bold text-[#012f53]'></h1>
        <Tabs
          defaultValue='process'
          className='w-[300px] rounded-full p-1 shadow-lg'
        >
          <TabsList className='grid w-full grid-cols-2 rounded-full bg-gray-50 p-1'>
            <TabsTrigger
              value='process'
              className='rounded-full px-6 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              PROCESS STATUS
            </TabsTrigger>
            <TabsTrigger
              value='shipment'
              className='rounded-full px-6 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              SHIPMENT STATUS
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* <div className="rounded-xl overflow-hidden border border-gray-200">
        <div className="grid grid-cols-[auto_2fr_1fr_1fr_1fr] bg-[#003366] text-white p-4 gap-4">
          <div className="font-medium">REFERENCE 1</div>
          <div className="font-medium">REFERENCE 2</div>
          <div className="font-medium">STATUS</div>
          <div className="font-medium flex items-center gap-2">
            RECIPIENT
            <span className="text-red-500">↑</span>
          </div>
          <div className="font-medium">CARRIER</div>
        </div>

        <div className="divide-y">
          {[
            {
              ref: "RHB2412NL",
              etd: "ETD 30-05-2024 NAC",
              code: "92072 XPR-0108-0063",
              product: "Knee Pillow Anthra + WhiteX",
              status: "Delivered",
              date: "5 AUG - Delivered At Font",
              from: "NL",
              to: "GR",
              carrier: ScSvg,
            },
            {
              ref: "RHB2412NL",
              etd: "ETD 30-05-2024 NAC",
              code: "92072 XPR-0108-0063",
              product: "Knee Pillow Anthra + WhiteX",
              status: "In Transit",
              date: "5 AUG - Delivered At Font",
              from: "PK",
              to: "NL",
              carrier: CmaSvg,
            },
            {
              ref: "RHB2412NL",
              etd: "ETD 30-05-2024 NAC",
              code: "92072 XPR-0108-0063",
              product: "Knee Pillow Anthra + WhiteX",
              status: "In Transit",
              date: "5 AUG - Delivered At Font",
              from: "CH",
              to: "NL",
              carrier: OneSvg
            },
            {
              ref: "RHB2412NL",
              etd: "ETD 30-05-2024 NAC",
              code: "92072 XPR-0108-0063",
              product: "Knee Pillow Anthra + WhiteX",
              status: "Delivered",
              date: "5 AUG - Delivered At Font",
              from: "NL",
              to: "FR",
              carrier: ScSvg,
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-[auto_2fr_1fr_1fr_1fr] p-4 gap-4 items-center ${
                index % 2 === 0 ? "bg-[#f8f0ff]" : "bg-[#f0f7ff]"
              }`}
            >
              <div className="flex items-center gap-4">
                <Checkbox />
                <span className="text-gray-600">{item.ref}</span>
              </div>

              <div className="space-y-1">
                <div className="text-gray-600">{item.etd}</div>
                <div className="text-gray-500 text-sm">{item.code}</div>
                <div className="text-gray-600">{item.product}</div>
              </div>

              <div className="space-y-2">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                    item.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  • {item.status}
                </span>
                <div className="text-gray-500 text-sm">{item.date}</div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Image
                    src={NLFlag}
                    width={24}
                    height={16}
                    alt={`${item.from} flag`}
                    className="rounded"
                  />
                  <span className="text-gray-600">{item.from}</span>
                </div>
                <span className="text-gray-400 mx-2">→</span>
                <div className="flex items-center gap-1">
                  <Image
                    src={GRFlag}
                    width={24}
                    height={16}
                    alt={`${item.to} flag`}
                    className="rounded"
                  />
                  <span className="text-gray-600">{item.to}</span>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="pr-32 flex items-center justify-center">
                  <Image
                    src={item.carrier || "/placeholder.svg"}
                    width={40}
                    height={40}
                    alt="Carrier logo"
                    className="opacity-70"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div> */}
      <div className='overflow-scroll rounded-xl lg:overflow-y-hidden lg:overflow-x-scroll'>
        {title && (
          <div
            className={`w-fit rounded-lg pb-5 lg:-mb-4 ${title == 'Transit' ? 'itemsPending' : title == 'Under Production Pre booked Cargo Ready Soon' ? 'itemUnderApproval' : 'itemProcessed'} px-4 py-2`}
          >
            <span className='font-medium text-white'>{title}</span>
          </div>
        )}
        <table className='w-full border border-gray-200'>
          <thead>
            <tr className='sideBar text-center text-white'>
              <th className='rounded-l-2xl p-4 text-center font-medium'>
                CREATED BY
              </th>
              <th className='whitespace-nowrap p-4 text-center font-medium'>
                ASSIGNED TO
              </th>
              <th className='whitespace-nowrap p-4 text-center font-medium'>
                REFERENCE 1
              </th>
              <th className='w-[30%] whitespace-nowrap p-4 text-center font-medium'>
                REFERENCE 2
              </th>
              <th className='p-4 text-center font-medium'>STATUS</th>
              <th className='p-4 text-center font-medium'>
                <div className='ml-4 flex items-center gap-2'>
                  RECIPIENT
                  <span className='text-red-500'>↑</span>
                </div>
              </th>
              <th className='p-4 text-center font-medium'>CARRIER</th>
              <th className='p-4 text-center font-medium'>BRAND</th>
              <th className='rounded-r-2xl p-4 text-center font-medium'>
                PRIORITY
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                createdBy: 'Lisa Carolos',
                assignedTo: 'Lisa Carolos',
                brand: `Nightcare The Netherlands`,
                priority: 'P1',
                ref: 'RHB2412NL',
                etd: 'ETD 30-05-2024 NAC',
                code: '92072 XPR-0108-0063',
                product: 'Knee Pillow Anthra + WhiteX',
                status: 'Delivered',
                date: '5 AUG - Delivered At Font',
                from: 'NL',
                to: 'GR',
                fromFlag: NLFlag,
                toFlag: GRFlag,
                carrier: ScSvg
              },
              {
                createdBy: 'Lisa Carolos',
                assignedTo: 'Lisa Carolos',
                brand: 'V Pack TheNetherlands',
                priority: 'P2',
                ref: 'RHB2412NL',
                etd: 'ETD 30-05-2024 NAC',
                code: '92072 XPR-0108-0063',
                product: 'Knee Pillow Anthra + WhiteX',
                status: 'In Transit',
                date: '5 AUG - Delivered At Font',
                from: 'PK',
                to: 'NL',
                fromFlag: PKFlag,
                toFlag: NLFlag,
                carrier: CmaSvg
              },
              {
                createdBy: 'Lisa Carolos',
                assignedTo: 'Lisa Carolos',
                brand: 'PRO VBI Netherlands',
                priority: 'P3',
                ref: 'RHB2412NL',
                etd: 'ETD 30-05-2024 NAC',
                code: '92072 XPR-0108-0063',
                product: 'Knee Pillow Anthra + WhiteX',
                status: 'In Transit',
                date: '5 AUG - Delivered At Font',
                from: 'CH',
                to: 'NL',
                fromFlag: CHFlag,
                toFlag: NLFlag,
                carrier: OneSvg
              },
              {
                createdBy: 'Lisa Carolos',
                assignedTo: 'Lisa Carolos',
                brand: 'Nightcare The Netherlands',
                priority: 'P1',
                ref: 'RHB2412NL',
                etd: 'ETD 30-05-2024 NAC',
                code: '92072 XPR-0108-0063',
                product: 'Knee Pillow Anthra + WhiteX',
                status: 'Delivered',
                date: '5 AUG - Delivered At Font',
                from: 'NL',
                to: 'FR',
                fromFlag: NLFlag,
                toFlag: FRFlag,
                carrier: ScSvg
              }
            ].map((item, index) => (
              <tr
                key={index}
                className={`${index % 2 === 0 ? 'bg-[#FDE2FD80]' : 'bg-[#00C8FF0D]'} text-center text-sm hover:cursor-pointer`}
                onClick={() => router.push(`/orders`, { scroll: false })}
              >
                <td className='p-4'>
                  <div className='flex items-center gap-4'>
                    <SquarePen className='h-4 w-4' />
                    <div className='flex items-center gap-2'>
                      <Avatar className='h-8 w-8'>
                        <AvatarImage src='https://avatar.iran.liara.run/public/86' />
                        <AvatarFallback>
                          {item.createdBy.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className='flex flex-col whitespace-nowrap text-start'>
                        <span className='text-sm font-medium'>
                          {item.createdBy}
                        </span>
                        <span className='text-xs text-muted-foreground'>
                          Ocean Electronic
                        </span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className='px-4 py-1'>
                  <div className='flex items-center gap-2'>
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src='https://avatar.iran.liara.run/public/68' />
                      <AvatarFallback>
                        {item.createdBy.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className='flex flex-col whitespace-nowrap text-start'>
                      <span className='text-sm font-medium'>
                        {item.assignedTo}
                      </span>
                      {/* <span className="text-xs text-muted-foreground">Ocean Electronic</span> */}
                    </div>
                  </div>
                </td>
                <td className='px-4 py-1'>
                  <div>{item.ref}</div>
                </td>
                <td className='px-4 py-1'>
                  <div className='whitespace-nowrap'>
                    <div className='text-gray-600'>{item.etd}</div>
                    <div className='text-sm text-gray-500'>{item.code}</div>
                    <div className='text-gray-600'>{item.product}</div>
                  </div>
                </td>
                <td className='px-4'>
                  <div className='space-y-2 whitespace-nowrap'>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${
                        item.status === 'Delivered'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      • {item.status}
                    </span>
                    <div className='text-sm text-gray-500'>{item.date}</div>
                  </div>
                </td>
                <td className='px-4'>
                  <div className='flex items-center gap-2'>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={item.fromFlag || '/placeholder.svg'}
                        width={24}
                        height={16}
                        alt={`${item.from} flag`}
                        className='rounded'
                      />
                      <span className='text-gray-600'>{item.from}</span>
                    </div>
                    <span className='mx-2 text-gray-400'>→</span>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={item.toFlag || '/placeholder.svg'}
                        width={24}
                        height={16}
                        alt={`${item.to} flag`}
                        className='rounded'
                      />
                      <span className='text-gray-600'>{item.to}</span>
                    </div>
                  </div>
                </td>
                <td className='px-4'>
                  <div className='flex items-center justify-center'>
                    <Image
                      src={item.carrier || '/placeholder.svg'}
                      width={40}
                      height={40}
                      alt='Carrier logo'
                      className='opacity-70'
                    />
                  </div>
                </td>
                <td className='px-4'>
                  <div>{item.brand}</div>
                </td>
                <td className='px-4'>
                  <Badge
                    variant='secondary'
                    className={cn(
                      'flex h-6 w-fit items-center gap-1 rounded-sm',
                      item.priority === 'P1'
                        ? 'border-red-400 bg-red-100 text-red-700'
                        : item.priority === 'P2'
                          ? 'border-orange-400 bg-orange-100 text-orange-700'
                          : 'border-blue-400 bg-blue-100 text-blue-700'
                    )}
                  >
                    <Flag size={12} className='fill-current' />
                    {item.priority}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
