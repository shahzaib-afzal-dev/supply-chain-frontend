'use client'
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import NLFlag from '@/assets/shipment/overview/flags/NL.svg'
import GRFlag from '@/assets/shipment/overview/flags/GR.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import { useRouter } from "next/navigation"

interface ProcessStatusProps {
  title: string;
}
export default function ProcessStatus({title}:ProcessStatusProps) {
  const router = useRouter()
  return (
    <div className="p-1 lg:p-6 max-w-[1200px] mx-auto">
      <div className="flex flex-col lg:flex-row items-center justify-between mb-8">
        <h1 className="text-[#012f53] text-2xl font-bold">{title} Status</h1>
        <Tabs defaultValue="process" className="w-[300px] shadow-lg rounded-full p-1">
          <TabsList className="grid w-full grid-cols-2 bg-gray-50 p-1 rounded-full">
            <TabsTrigger
              value="process"
              className="rounded-full px-6 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
            >
              PROCESS STATUS
            </TabsTrigger>
            <TabsTrigger
              value="shipment"
              className="rounded-full px-6 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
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
      <div className="rounded-xl lg:overflow-hidden border border-gray-200 overflow-scroll">
        <table className="w-full">
          <thead>
            <tr className="sideBar text-white text-center">
              <th className="font-medium rounded-l-2xl p-4 text-center">REFERENCE 1</th>
              <th className="font-medium p-4 text-center w-[30%] whitespace-nowrap">REFERENCE 2</th>
              <th className="font-medium p-4 text-center">STATUS</th>
              <th className="font-medium p-4 text-center">
                <div className="flex items-center gap-2 ml-4">
                  RECIPIENT
                  <span className="text-red-500">↑</span>
                </div>
              </th>
              <th className="font-medium p-4 text-center rounded-r-2xl">CARRIER</th>
            </tr>
          </thead>
          <tbody>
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
                carrier: OneSvg,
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
              <tr key={index} className={`${index % 2 === 0 ? "bg-[#f8f0ff]" : "bg-[#f0f7ff]"} text-sm text-center hover:cursor-pointer`} onClick={() =>
                router.push(`/orders`, { scroll: false })
              }>
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <Checkbox />
                    <span className="text-gray-600">{item.ref}</span>
                  </div>
                </td>
                <td className="px-4 py-1">
                  <div className="whitespace-nowrap">
                    <div className="text-gray-600">{item.etd}</div>
                    <div className="text-gray-500 text-sm">{item.code}</div>
                    <div className="text-gray-600">{item.product}</div>
                  </div>
                </td>
                <td className="px-4">
                  <div className="space-y-2 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                        item.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      • {item.status}
                    </span>
                    <div className="text-gray-500 text-sm">{item.date}</div>
                  </div>
                </td>
                <td className="px-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Image
                        src={NLFlag || "/placeholder.svg"}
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
                        src={GRFlag || "/placeholder.svg"}
                        width={24}
                        height={16}
                        alt={`${item.to} flag`}
                        className="rounded"
                      />
                      <span className="text-gray-600">{item.to}</span>
                    </div>
                  </div>
                </td>
                <td className="px-4">
                  <div className="flex items-center justify-center">
                    <Image
                      src={item.carrier || "/placeholder.svg"}
                      width={40}
                      height={40}
                      alt="Carrier logo"
                      className="opacity-70"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    
  )
}

