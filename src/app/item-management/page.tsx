"use client"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Eye, Download, Upload, Flag, CirclePlus } from 'lucide-react'
// import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useState } from 'react'

type TransportType = 'Supplier' | 'Attributes' | 'Material'

interface ItemData {
  matnr: string
  laeda: string
  actions: string
  lvorm: string
  mtart: string
  matkl: string
  bismt: string
  meins: string
  brgew: string
  status: "Completed" | "Not Completed"
  NTGEW: string
  GEWEI: string
  VOLUM: string
  VOLEH: string
  GROES: string
  EAN11: string
  XCHPF: string
  LAENG: string
  BREIT: string
  HOEHE: string
  MEABM: string
  MSTAE: string
  MSTAV: string
  SYS_ACTIVE: string
  SYS_USER: string
  SYS_HANDLER: string
  SYS_DTINS: string
  SYS_DTUPD: string
  MSTDE: string
  MSTDV: string
  PROD_ID: string
}

const items: ItemData[] = [
  {
    matnr: "000000000000015330",
    laeda: "10/29/2024",
    actions: "",
    lvorm: "HAWA",
    mtart: "120404",
    matkl: "120404",
    bismt: "",
    meins: "PCE",
    brgew: "0.01",
    status: "Completed",
  NTGEW: '0.01',
  GEWEI: 'KGM',
  VOLUM: '0.038',
  VOLEH: 'MTQ',
  GROES: '140*120',
  EAN11: '3830044123',
  XCHPF: '',
  LAENG: '56',
  BREIT: '0 ',
  HOEHE: '12',
  MEABM: '',
  MSTAE: '',
  MSTAV: '',
  SYS_ACTIVE: '',
  SYS_USER: 'SAP-AV2-400',
  SYS_HANDLER: 'SaveMATMAS',
  SYS_DTINS: '8/28/2019  5:00:16 PM',
  SYS_DTUPD: '10/28/2024 2:00:04 PM',
  MSTDE: '',
  MSTDV: '',
  PROD_ID: '',
  },
  {
    matnr: "000000000000000065",
    laeda: "10/29/2024",
    actions: "",
    lvorm: "HAWA",
    mtart: "120403",
    matkl: "120404",
    bismt: "",
    meins: "PCE",
    brgew: "2.82",
    status: "Completed",
  NTGEW: '0.01',
  GEWEI: 'KGM',
  VOLUM: '0.038',
  VOLEH: 'MTQ',
  GROES: '140*120',
  EAN11: '3830044123',
  XCHPF: '',
  LAENG: '56',
  BREIT: '0 ',
  HOEHE: '12',
  MEABM: '',
  MSTAE: '',
  MSTAV: '',
  SYS_ACTIVE: '',
  SYS_USER: 'SAP-AV2-400',
  SYS_HANDLER: 'SaveMATMAS',
  SYS_DTINS: '8/28/2019  5:00:16 PM',
  SYS_DTUPD: '10/28/2024 2:00:04 PM',
  MSTDE: '',
  MSTDV: '',
  PROD_ID: '',
  },
  {
    matnr: "00000000000000006",
    laeda: "10/29/2024",
    actions: "",
    lvorm: "HAWA",
    mtart: "120403",
    matkl: "120404",
    bismt: "",
    meins: "PCE",
    brgew: "2.82",
    status: "Completed",
  NTGEW: '0.01',
  GEWEI: 'KGM',
  VOLUM: '0.038',
  VOLEH: 'MTQ',
  GROES: '140*120',
  EAN11: '3830044123',
  XCHPF: '',
  LAENG: '56',
  BREIT: '0 ',
  HOEHE: '12',
  MEABM: '',
  MSTAE: '',
  MSTAV: '',
  SYS_ACTIVE: '',
  SYS_USER: 'SAP-AV2-400',
  SYS_HANDLER: 'SaveMATMAS',
  SYS_DTINS: '8/28/2019  5:00:16 PM',
  SYS_DTUPD: '10/28/2024 2:00:04 PM',
  MSTDE: '',
  MSTDV: '',
  PROD_ID: '',
  },
  {
    matnr: "000000000000000066",
    laeda: "10/29/2024",
    actions: "",
    lvorm: "HAWA",
    mtart: "120403",
    matkl: "120404",
    bismt: "",
    meins: "PCE",
    brgew: "2.82",
    status: "Not Completed",
  NTGEW: '0.01',
  GEWEI: 'KGM',
  VOLUM: '0.038',
  VOLEH: 'MTQ',
  GROES: '140*120',
  EAN11: '3830044123',
  XCHPF: '',
  LAENG: '56',
  BREIT: '0 ',
  HOEHE: '12',
  MEABM: '',
  MSTAE: '',
  MSTAV: '',
  SYS_ACTIVE: '',
  SYS_USER: 'SAP-AV2-400',
  SYS_HANDLER: 'SaveMATMAS',
  SYS_DTINS: '8/28/2019  5:00:16 PM',
  SYS_DTUPD: '10/28/2024 2:00:04 PM',
  MSTDE: '',
  MSTDV: '',
  PROD_ID: '',
  },
  {
    matnr: "000000000000000067",
    laeda: "10/29/2024",
    actions: "",
    lvorm: "HAWA",
    mtart: "120403",
    matkl: "120404",
    bismt: "",
    meins: "PCE",
    brgew: "2.82",
    status: "Not Completed",
  NTGEW: '0.01',
  GEWEI: 'KGM',
  VOLUM: '0.038',
  VOLEH: 'MTQ',
  GROES: '140*120',
  EAN11: '3830044123',
  XCHPF: '',
  LAENG: '56',
  BREIT: '0 ',
  HOEHE: '12',
  MEABM: '',
  MSTAE: '',
  MSTAV: '',
  SYS_ACTIVE: '',
  SYS_USER: 'SAP-AV2-400',
  SYS_HANDLER: 'SaveMATMAS',
  SYS_DTINS: '8/28/2019  5:00:16 PM',
  SYS_DTUPD: '10/28/2024 2:00:04 PM',
  MSTDE: '',
  MSTDV: '',
  PROD_ID: '',
  },
  
  // Add more items as needed
]

export default function ItemsManagement() {
    const [activeType, setActiveType] = useState<TransportType>('Material')
  
    const buttons = [
      { type: 'Supplier', label: 'Supplier', },
      { type: 'Attributes', label: 'Attributes', },
      { type: 'Material', label: 'Material', }
    ] as const

  return (
    <div className="w-full space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row justify-between md:items-center">
          <div>
            <h1 className="text-xl font-semibold text-[#002B49]">Items</h1>
            <p className="text-sm text-muted-foreground">Material</p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 bg-white border px-2 md:rounded-full py-1">
            {/* <Button  className="bg-white text-blue-900 border-r px-8">Supplier</Button>
            <Button  className="bg-white text-blue-900 border-r px-8">Attributes</Button>
            <Button className="bg-[#002B49] mr-2 px-8 rounded-full"><CirclePlus/>Material</Button> */}
            {buttons.map(({ type, label }) => (
            <Button
              key={type}
              className={`rounded-full px-6 ${
                activeType === type
                  ? 'bg-[#002B49] text-white'
                  : 'bg-white text-blue-900'
              } ${type !== 'Material' ? 'border-r' : ''}`}
              onClick={() => setActiveType(type)}
            >
              {type=="Material"? <CirclePlus className='mr-2 h-4 w-4' />:<></>}
              {label}
            </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 bg-[#002B49] p-4 rounded-2xl">
          <div className="relative">
            <input 
              placeholder="Search item" 
              className="w-[200px] pl-8 p-2 rounded-full bg-white"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <Select defaultValue="us">
            <SelectTrigger className="w-[160px] bg-white">
              <SelectValue>
                <div className="flex items-center gap-2">
                  <Flag className="w-4 h-3 fill-current" />
                  United State
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">
                <div className="flex items-center gap-2">
                  <Flag className="w-4 h-3 fill-current" />
                  United State
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-[160px] bg-white">
              <SelectValue placeholder="Brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="brand1">Brand 1</SelectItem>
              <SelectItem value="brand2">Brand 2</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-[160px] bg-white">
              <SelectValue placeholder="Product Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cat1">Category 1</SelectItem>
              <SelectItem value="cat2">Category 2</SelectItem>
            </SelectContent>
          </Select>

          <div className="md:ml-auto flex gap-2">
            <Button className="bg-[#E8F5E9] text-green-700 hover:bg-[#E8F5E9]/90">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button className="bg-[#E8F5E9] text-green-700 hover:bg-[#E8F5E9]/90">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {
        activeType=='Material'?
        <div className="border rounded-2xl md:overflow-hidden">
        <Table>
          <TableHeader className="bg-[#002B49] ">
            <TableRow>
              <TableHead className="text-white font-medium py-5">MATNR</TableHead>
              <TableHead className="text-white font-medium">LAEDA</TableHead>
              <TableHead className="text-white font-medium">Actions</TableHead>
              <TableHead className="text-white font-medium">LVORM</TableHead>
              <TableHead className="text-white font-medium">MTART</TableHead>
              <TableHead className="text-white font-medium">MATKL</TableHead>
              <TableHead className="text-white font-medium">BISMT</TableHead>
              <TableHead className="text-white font-medium">MEINS</TableHead>
              <TableHead className="text-white font-medium">BRGEW</TableHead>
              {/* <TableHead className="text-white font-medium">STATUS</TableHead> */}
              <TableHead className="text-white font-medium">NTGEW</TableHead>
              <TableHead className="text-white font-medium">GEWEI</TableHead>
              <TableHead className="text-white font-medium">VOLUM</TableHead>
              <TableHead className="text-white font-medium">VOLEH</TableHead>
              <TableHead className="text-white font-medium">GROES</TableHead>
              <TableHead className="text-white font-medium">EAN11</TableHead>
              <TableHead className="text-white font-medium">XCHPF</TableHead>
              <TableHead className="text-white font-medium">LAENG</TableHead>
              <TableHead className="text-white font-medium">BREIT</TableHead>
              <TableHead className="text-white font-medium">HOEHE</TableHead>
              <TableHead className="text-white font-medium">MEABM</TableHead>
              <TableHead className="text-white font-medium">MSTAE</TableHead>
              <TableHead className="text-white font-medium">MSTAV</TableHead>
              <TableHead className="text-white font-medium">SYS_ACTIVE</TableHead>
              <TableHead className="text-white font-medium">SYS_USER</TableHead>
              <TableHead className="text-white font-medium">SYS_HANDLER</TableHead>
              <TableHead className="text-white font-medium">SYS_DTINS</TableHead>
              <TableHead className="text-white font-medium">SYS_DTUPD</TableHead>
              <TableHead className="text-white font-medium">MSTDE</TableHead>
              <TableHead className="text-white font-medium">MSTDV</TableHead>
              <TableHead className="text-white font-medium">PROD_ID</TableHead>
              <TableHead className="text-white font-medium pl-8">STATUS</TableHead>

            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item, index) => (
              <TableRow
                key={item.matnr}
                className={ index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"}
              >
                <TableCell className="font-medium">{item.matnr}</TableCell>
                <TableCell>{item.laeda}</TableCell>
                <TableCell>{item.actions}</TableCell>
                <TableCell>{item.lvorm}</TableCell>
                <TableCell>{item.mtart}</TableCell>
                <TableCell>{item.matkl}</TableCell>
                <TableCell>{item.bismt}</TableCell>
                <TableCell>{item.meins}</TableCell>
                <TableCell>{item.brgew}</TableCell>
                <TableCell>{item.NTGEW}</TableCell>
                <TableCell>{item.GEWEI}</TableCell>
                <TableCell>{item.VOLUM}</TableCell>
                <TableCell>{item.VOLEH}</TableCell>
                <TableCell>{item.GROES}</TableCell>
                <TableCell>{item.EAN11}</TableCell>
                <TableCell>{item.XCHPF}</TableCell>
                <TableCell>{item.LAENG}</TableCell>
                <TableCell>{item.HOEHE}</TableCell>
                <TableCell>{item.MEABM}</TableCell>
                <TableCell>{item.MSTAE}</TableCell>
                <TableCell>{item.MSTAV}</TableCell>
                <TableCell>{item.SYS_ACTIVE}</TableCell>
                <TableCell className="whitespace-nowrap">{item.SYS_USER}</TableCell>
                <TableCell>{item.SYS_HANDLER}</TableCell>
                <TableCell>{item.SYS_DTINS}</TableCell>
                <TableCell>{item.SYS_DTUPD}</TableCell>
                <TableCell>{item.MSTDE}</TableCell>
                <TableCell>{item.MSTDV}</TableCell>
                <TableCell>{item.PROD_ID}</TableCell>
                <TableCell>{item.PROD_ID}</TableCell>
                <TableCell className="flex justify-between items-center gap-2">
                <div 
                    className={
                      item.status === "Completed" 
                        ? "bg-green-500 w-full p-1 text-xs rounded-sm text-center text-white" 
                        : "bg-red-500 whitespace-nowrap text-xs w-full p-1 rounded-sm text-center text-white"
                    }
                  >
                    {item.status}
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 p-2 bg-white border ">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      :
      activeType=='Attributes'?<div className="border rounded-2xl md:overflow-hidden">
      <Table>
        <TableHeader className="bg-[#002B49] ">
          <TableRow>
            <TableHead colSpan={3} className="text-white font-medium text-center border-r py-5">EDI_DC40</TableHead>
            <TableHead colSpan={3} className="text-white font-medium text-center border-r">E1LFA1M</TableHead>
            <TableHead colSpan={3} className="text-white font-medium text-center border-r">E1LFA1M - E1LFB1M</TableHead>
            <TableHead colSpan={3} className="text-white font-medium text-center border-r">E1LFA1M - E1LFM1M</TableHead>
            <TableHead colSpan={3} className="text-white font-medium text-center border-r">E1LFA1M - E1LFASM</TableHead>
            <TableHead colSpan={3} className="text-white font-medium text-center border-r">E1LFA1M - E1LFBKM</TableHead>
            <TableHead className="text-white font-medium pl-8">Status</TableHead>
            {/* <TableHead className="text-white font-medium">BISMT</TableHead>
            
            <TableHead className="text-white font-medium">BRGEW</TableHead>
            <TableHead className="text-white font-medium">NTGEW</TableHead>
            <TableHead className="text-white font-medium">GEWEI</TableHead>
            <TableHead className="text-white font-medium">VOLUM</TableHead>
            <TableHead className="text-white font-medium">VOLEH</TableHead>
            <TableHead className="text-white font-medium">GROES</TableHead>
            <TableHead className="text-white font-medium">EAN11</TableHead>
            <TableHead className="text-white font-medium">XCHPF</TableHead>
            <TableHead className="text-white font-medium">LAENG</TableHead>
            <TableHead className="text-white font-medium">BREIT</TableHead>
            <TableHead className="text-white font-medium">HOEHE</TableHead>
            <TableHead className="text-white font-medium">MEABM</TableHead>
            <TableHead className="text-white font-medium">MSTAE</TableHead>
            <TableHead className="text-white font-medium">MSTAV</TableHead>
            <TableHead className="text-white font-medium">SYS_ACTIVE</TableHead>
            <TableHead className="text-white font-medium">SYS_USER</TableHead>
            <TableHead className="text-white font-medium">SYS_HANDLER</TableHead>
            <TableHead className="text-white font-medium">SYS_DTINS</TableHead>
            <TableHead className="text-white font-medium">SYS_DTUPD</TableHead>
            <TableHead className="text-white font-medium">MSTDE</TableHead>
            <TableHead className="text-white font-medium">MSTDV</TableHead>
            <TableHead className="text-white font-medium">PROD_ID</TableHead>
            <TableHead className="text-white font-medium">STATUS</TableHead> */}

          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item, index) => (
            <TableRow
              key={item.matnr}
              className={ index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"}
            >
              <TableCell className="font-medium">{item.mtart}</TableCell>
              <TableCell>{item.laeda}</TableCell>
              <TableCell>{item.mtart}</TableCell>
              <TableCell>{item.lvorm}</TableCell>
              <TableCell>{item.mtart}</TableCell>
              <TableCell>{item.matkl}</TableCell>
              <TableCell>{item.mtart}</TableCell>
              <TableCell>{item.meins}</TableCell>
              {/* <TableCell>{item.brgew}</TableCell>
              <TableCell>{item.NTGEW}</TableCell>
              <TableCell>{item.GEWEI}</TableCell>
              <TableCell>{item.VOLUM}</TableCell>
              <TableCell>{item.VOLEH}</TableCell> */}
              {/* <TableCell>{item.GROES}</TableCell> */}
              <TableCell>{item.EAN11}</TableCell>
              <TableCell>{item.mtart}</TableCell>
              <TableCell>{item.LAENG}</TableCell>
              {/* <TableCell>{item.HOEHE}</TableCell>
              <TableCell>{item.MEABM}</TableCell>
              <TableCell>{item.MSTAE}</TableCell>
              <TableCell>{item.MSTAV}</TableCell> */}
              <TableCell>{item.SYS_ACTIVE}</TableCell>
              <TableCell className="whitespace-nowrap">{item.SYS_USER}</TableCell>
              <TableCell>{item.SYS_HANDLER}</TableCell>
              <TableCell>{item.SYS_DTINS}</TableCell>
              <TableCell>{item.SYS_DTUPD}</TableCell>
              {/* <TableCell>{item.MSTDE}</TableCell> */}
              <TableCell>{item.mtart}</TableCell>
              <TableCell>{item.mtart}</TableCell>
              {/* <TableCell>{item.PROD_ID}</TableCell> */}
              <TableCell className="flex justify-between items-center gap-2">
              <div 
                    className={
                      item.status === "Completed" 
                        ? "bg-green-500 w-full p-1 text-xs rounded-sm text-center text-white" 
                        : "bg-red-500 whitespace-nowrap text-xs w-full p-1 rounded-sm text-center text-white"
                    }
                  >
                    {item.status}
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 p-2 bg-white border ">
                    <Eye className="h-4 w-4" />
                  </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>:<div className="border rounded-2xl md:overflow-hidden">
        <Table>
          <TableHeader className="bg-[#002B49] ">
            <TableRow>
              <TableHead className="text-white font-medium py-5">KUNNR</TableHead>
              <TableHead className="text-white font-medium">LIFNR</TableHead>
              <TableHead className="text-white font-medium">KTOKD</TableHead>
              <TableHead className="text-white font-medium">LAND1</TableHead>
              <TableHead className="text-white font-medium">NAME1</TableHead>
              <TableHead className="text-white font-medium">NAME2</TableHead>
              <TableHead className="text-white font-medium">ORT01</TableHead>
              <TableHead className="text-white font-medium">PSTLZ</TableHead>
              <TableHead className="text-white font-medium">REGIO</TableHead>
              {/* <TableHead className="text-white font-medium">STATUS</TableHead> */}
              <TableHead className="text-white font-medium">STRAS</TableHead>
              <TableHead className="text-white font-medium">STCEG</TableHead>
              <TableHead className="text-white font-medium">STKZN</TableHead>
              <TableHead className="text-white font-medium">AUFSD</TableHead>
              <TableHead className="text-white font-medium">LIFSD</TableHead>
              <TableHead className="text-white font-medium">SYS_ACTIVE</TableHead>
              <TableHead className="text-white font-medium">SYS_HANDLER</TableHead>
              <TableHead className="text-white font-medium">SYS_DTINS</TableHead>
              <TableHead className="text-white font-medium">TELF1</TableHead>
              <TableHead className="text-white font-medium">TELF2</TableHead>
              <TableHead className="text-white font-medium pl-8">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item, index) => (
              <TableRow
                key={item.matnr}
                className={ index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"}
              >
                <TableCell className="font-medium">{item.matnr}</TableCell>
                <TableCell>{item.LAENG}</TableCell>
                <TableCell>{item.actions}</TableCell>
                <TableCell>{item.lvorm}</TableCell>
                <TableCell>{item.mtart}</TableCell>
                <TableCell>{item.matkl}</TableCell>
                <TableCell>{item.bismt}</TableCell>
                <TableCell>{item.meins}</TableCell>
                <TableCell>{item.brgew}</TableCell>
                <TableCell>{item.NTGEW}</TableCell>
                <TableCell>{item.GEWEI}</TableCell>
                <TableCell>{item.VOLUM}</TableCell>
                <TableCell>{item.VOLEH}</TableCell>
                <TableCell>{item.GROES}</TableCell>
                <TableCell>{item.EAN11}</TableCell>
                <TableCell>{item.XCHPF}</TableCell>
                <TableCell>{item.SYS_ACTIVE}</TableCell>
                <TableCell>{item.SYS_HANDLER}</TableCell>
                <TableCell>{item.SYS_DTINS}</TableCell>
                <TableCell className="flex justify-between items-center text-center gap-4">
                  <div 
                    className={
                      item.status === "Completed" 
                        ? "bg-green-500 w-full p-1 text-xs rounded-sm text-center text-white" 
                        : "bg-red-500 whitespace-nowrap text-xs w-full p-1 rounded-sm text-center text-white"
                    }
                  >
                    {item.status}
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 p-2 bg-white border ">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      }
    </div>
  )
}




// "use client"

// import { Button } from "@/components/ui/button"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Eye, Download, Upload, Flag, CirclePlus } from "lucide-react"
// import { Badge } from "@/components/ui/badge"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { useState, useMemo } from "react"

// type TransportType = "Supplier" | "Attributes" | "Material"

// interface ItemData {
//   matnr: string
//   laeda: string
//   actions: string
//   lvorm: string
//   mtart: string
//   matkl: string
//   bismt: string
//   meins: string
//   brgew: string
//   status: "Completed" | "Not Completed"
//   NTGEW: string
//   GEWEI: string
//   VOLUM: string
//   VOLEH: string
//   GROES: string
//   EAN11: string
//   XCHPF: string
//   LAENG: string
//   BREIT: string
//   HOEHE: string
//   MEABM: string
//   MSTAE: string
//   MSTAV: string
//   SYS_ACTIVE: string
//   SYS_USER: string
//   SYS_HANDLER: string
//   SYS_DTINS: string
//   SYS_DTUPD: string
//   MSTDE: string
//   MSTDV: string
//   PROD_ID: string
// }

// const materialItems: ItemData[] = [
//   {
//     matnr: "000000000000015330",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120404",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "0.01",
//     status: "Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   {
//     matnr: "000000000000000065",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120403",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "2.82",
//     status: "Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   {
//     matnr: "00000000000000006",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120403",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "2.82",
//     status: "Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   {
//     matnr: "000000000000000066",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120403",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "2.82",
//     status: "Not Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   {
//     matnr: "000000000000000067",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120403",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "2.82",
//     status: "Not Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },

//   // Add more items as needed
// ]

// const attributeItems: ItemData[] = [
//   {
//     matnr: "A00001",
//     laeda: "11/01/2024",
//     actions: "",
//     lvorm: "ATTR",
//     mtart: "130505",
//     matkl: "130505",
//     bismt: "Attribute 1",
//     meins: "KG",
//     brgew: "0.5",
//     status: "Completed",
//     NTGEW: "",
//     GEWEI: "",
//     VOLUM: "",
//     VOLEH: "",
//     GROES: "",
//     EAN11: "",
//     XCHPF: "",
//     LAENG: "",
//     BREIT: "",
//     HOEHE: "",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "",
//     SYS_HANDLER: "",
//     SYS_DTINS: "",
//     SYS_DTUPD: "",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   // ... (add more attribute items)
// ]

// const supplierItems: ItemData[] = [
//   {
//     matnr: "S00001",
//     laeda: "11/15/2024",
//     actions: "",
//     lvorm: "SUPP",
//     mtart: "140606",
//     matkl: "140606",
//     bismt: "Supplier 1",
//     meins: "EA",
//     brgew: "10",
//     status: "Not Completed",
//     NTGEW: "",
//     GEWEI: "",
//     VOLUM: "",
//     VOLEH: "",
//     GROES: "",
//     EAN11: "",
//     XCHPF: "",
//     LAENG: "",
//     BREIT: "",
//     HOEHE: "",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "",
//     SYS_HANDLER: "",
//     SYS_DTINS: "",
//     SYS_DTUPD: "",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   // ... (add more supplier items)
// ]

// const materialHeaders = [
//   "MATNR",
//   "LAEDA",
//   "Actions",
//   "LVORM",
//   "MTART",
//   "MATKL",
//   "BISMT",
//   "MEINS",
//   "BRGEW",
//   "NTGEW",
//   "GEWEI",
//   "VOLUM",
//   "VOLEH",
//   "GROES",
//   "EAN11",
//   "XCHPF",
//   "LAENG",
//   "BREIT",
//   "HOEHE",
//   "MEABM",
//   "MSTAE",
//   "MSTAV",
//   "SYS_ACTIVE",
//   "SYS_USER",
//   "SYS_HANDLER",
//   "SYS_DTINS",
//   "SYS_DTUPD",
//   "MSTDE",
//   "MSTDV",
//   "PROD_ID",
//   "STATUS",
// ]

// const attributeHeaders = [
//   "Attribute ID",
//   "Name",
//   "Description",
//   "Type",
//   "Value",
//   "Unit",
//   "Category",
//   "Created Date",
//   "Modified Date",
//   "Status",
// ]

// const supplierHeaders = [
//   "Supplier ID",
//   "Company Name",
//   "Contact Person",
//   "Email",
//   "Phone",
//   "Address",
//   "City",
//   "Country",
//   "Product Categories",
//   "Rating",
//   "Status",
// ]

// export default function ItemsManagement() {
//   const [activeType, setActiveType] = useState<TransportType>("Material")

//   const buttons = [
//     { type: "Supplier", label: "Supplier" },
//     { type: "Attributes", label: "Attributes" },
//     { type: "Material", label: "Material" },
//   ] as const

//   const currentItems = useMemo(() => {
//     switch (activeType) {
//       case "Supplier":
//         return supplierItems
//       case "Attributes":
//         return attributeItems
//       case "Material":
//       default:
//         return materialItems
//     }
//   }, [activeType])

//   const currentHeaders = useMemo(() => {
//     switch (activeType) {
//       case "Supplier":
//         return supplierHeaders
//       case "Attributes":
//         return attributeHeaders
//       case "Material":
//       default:
//         return materialHeaders
//     }
//   }, [activeType])

//   return (
//     <div className="w-full space-y-6">
//       <div className="space-y-4">
//         <div className="flex flex-col md:flex-row justify-between md:items-center">
//           <div>
//             <h1 className="text-xl font-semibold text-[#002B49]">Items</h1>
//             <p className="text-sm text-muted-foreground">{activeType}</p>
//           </div>
//           <div className="flex flex-col md:flex-row gap-4 bg-white border px-2 md:rounded-full py-1">
//             {buttons.map(({ type, label }) => (
//               <Button
//                 key={type}
//                 className={`rounded-full px-6 ${
//                   activeType === type ? "bg-[#002B49] text-white" : "bg-white text-blue-900"
//                 } ${type !== "Material" ? "border-r" : ""}`}
//                 onClick={() => setActiveType(type)}
//               >
//                 {type == "Material" ? <CirclePlus className="mr-2 h-4 w-4" /> : <></>}
//                 {label}
//               </Button>
//             ))}
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row items-center gap-4 bg-[#002B49] p-4 rounded-2xl">
//           <div className="relative">
//             <input placeholder="Search item" className="w-[200px] pl-8 p-2 rounded-full bg-white" />
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               />
//             </svg>
//           </div>

//           <Select defaultValue="us">
//             <SelectTrigger className="w-[160px] bg-white">
//               <SelectValue>
//                 <div className="flex items-center gap-2">
//                   <Flag className="w-4 h-3 fill-current" />
//                   United State
//                 </div>
//               </SelectValue>
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="us">
//                 <div className="flex items-center gap-2">
//                   <Flag className="w-4 h-3 fill-current" />
//                   United State
//                 </div>
//               </SelectItem>
//             </SelectContent>
//           </Select>

//           <Select>
//             <SelectTrigger className="w-[160px] bg-white">
//               <SelectValue placeholder="Brand" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="brand1">Brand 1</SelectItem>
//               <SelectItem value="brand2">Brand 2</SelectItem>
//             </SelectContent>
//           </Select>

//           <Select>
//             <SelectTrigger className="w-[160px] bg-white">
//               <SelectValue placeholder="Product Category" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="cat1">Category 1</SelectItem>
//               <SelectItem value="cat2">Category 2</SelectItem>
//             </SelectContent>
//           </Select>

//           <div className="md:ml-auto flex gap-2">
//             <Button className="bg-[#E8F5E9] text-green-700 hover:bg-[#E8F5E9]/90">
//               <Upload className="mr-2 h-4 w-4" />
//               Import
//             </Button>
//             <Button className="bg-[#E8F5E9] text-green-700 hover:bg-[#E8F5E9]/90">
//               <Download className="mr-2 h-4 w-4" />
//               Export
//             </Button>
//           </div>
//         </div>
//       </div>

//       <div className="border rounded-2xl md:overflow-hidden">
//         <Table>
//           <TableHeader className="bg-[#002B49]">
//             <TableRow>
//               {currentHeaders.map((header, index) => (
//                 <TableHead key={index} className="text-white font-medium">
//                   {header}
//                 </TableHead>
//               ))}
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {currentItems.map((item, index) => (
//               <TableRow key={index} className={index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"}>
//                 {currentHeaders.map((header, cellIndex) => (
//                   <TableCell key={cellIndex}>
//                     {header === "STATUS" ? (
//                       <div className="flex justify-between items-center">
//                         <Badge className={item.status === "Completed" ? "bg-green-500" : "bg-red-500"}>
//                           {item.status}
//                         </Badge>
//                         <Button variant="ghost" size="icon" className="h-8 w-8">
//                           <Eye className="h-4 w-4" />
//                         </Button>
//                       </div>
//                     ) : (
//                       // @ts-ignore
//                       item[header.toLowerCase().replace(/ /g, "_")] || ""
//                     )}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>
//     </div>
//   )
// }






// "use client"

// import { Button } from "@/components/ui/button"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Eye, Download, Upload, Flag, CirclePlus } from "lucide-react"
// import { Badge } from "@/components/ui/badge"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { useState, useMemo } from "react"

// type TransportType = "Supplier" | "Attributes" | "Material"

// interface MaterialItem {
//   matnr: string
//   laeda: string
//   actions: string
//   lvorm: string
//   mtart: string
//   matkl: string
//   bismt: string
//   meins: string
//   brgew: string
//   status: "Completed" | "Not Completed"
//   NTGEW: string
//   GEWEI: string
//   VOLUM: string
//   VOLEH: string
//   GROES: string
//   EAN11: string
//   XCHPF: string
//   LAENG: string
//   BREIT: string
//   HOEHE: string
//   MEABM: string
//   MSTAE: string
//   MSTAV: string
//   SYS_ACTIVE: string
//   SYS_USER: string
//   SYS_HANDLER: string
//   SYS_DTINS: string
//   SYS_DTUPD: string
//   MSTDE: string
//   MSTDV: string
//   PROD_ID: string
// }

// interface AttributeItem {
//   attribute_id: string
//   name: string
//   description: string
//   type: string
//   value: string
//   unit: string
//   category: string
//   created_date: string
//   modified_date: string
//   status: "Completed" | "Not Completed"
// }

// interface SupplierItem {
//   supplier_id: string
//   company_name: string
//   contact_person: string
//   email: string
//   phone: string
//   address: string
//   city: string
//   country: string
//   product_categories: string
//   rating: string
//   status: "Completed" | "Not Completed"
// }

// const materialItems: MaterialItem[] = [
//   {
//     matnr: "000000000000015330",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120404",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "0.01",
//     status: "Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   {
//     matnr: "000000000000000065",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120403",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "2.82",
//     status: "Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
//   {
//     matnr: "000000000000000066",
//     laeda: "10/29/2024",
//     actions: "",
//     lvorm: "HAWA",
//     mtart: "120403",
//     matkl: "120404",
//     bismt: "",
//     meins: "PCE",
//     brgew: "2.82",
//     status: "Not Completed",
//     NTGEW: "0.01",
//     GEWEI: "KGM",
//     VOLUM: "0.038",
//     VOLEH: "MTQ",
//     GROES: "140*120",
//     EAN11: "3830044123",
//     XCHPF: "",
//     LAENG: "56",
//     BREIT: "0 ",
//     HOEHE: "12",
//     MEABM: "",
//     MSTAE: "",
//     MSTAV: "",
//     SYS_ACTIVE: "",
//     SYS_USER: "SAP-AV2-400",
//     SYS_HANDLER: "SaveMATMAS",
//     SYS_DTINS: "8/28/2019  5:00:16 PM",
//     SYS_DTUPD: "10/28/2024 2:00:04 PM",
//     MSTDE: "",
//     MSTDV: "",
//     PROD_ID: "",
//   },
// ]

// const attributeItems: AttributeItem[] = [
//   {
//     attribute_id: "ATTR001",
//     name: "Color",
//     description: "Product color",
//     type: "String",
//     value: "Red",
//     unit: "N/A",
//     category: "Appearance",
//     created_date: "2023-01-15",
//     modified_date: "2023-06-20",
//     status: "Completed",
//   },
//   {
//     attribute_id: "ATTR002",
//     name: "Weight",
//     description: "Product weight",
//     type: "Number",
//     value: "500",
//     unit: "grams",
//     category: "Physical",
//     created_date: "2023-02-01",
//     modified_date: "2023-07-10",
//     status: "Completed",
//   },
//   {
//     attribute_id: "ATTR003",
//     name: "Material",
//     description: "Main material",
//     type: "String",
//     value: "Cotton",
//     unit: "N/A",
//     category: "Composition",
//     created_date: "2023-03-10",
//     modified_date: "2023-08-05",
//     status: "Not Completed",
//   },
// ]

// const supplierItems: SupplierItem[] = [
//   {
//     supplier_id: "SUPP001",
//     company_name: "Global Textiles Ltd.",
//     contact_person: "John Doe",
//     email: "john.doe@globaltextiles.com",
//     phone: "+1 (555) 123-4567",
//     address: "123 Fabric Lane",
//     city: "Textile City",
//     country: "USA",
//     product_categories: "Fabrics, Threads",
//     rating: "4.5",
//     status: "Completed",
//   },
//   {
//     supplier_id: "SUPP002",
//     company_name: "Tech Components Inc.",
//     contact_person: "Jane Smith",
//     email: "jane.smith@techcomponents.com",
//     phone: "+1 (555) 987-6543",
//     address: "456 Circuit Avenue",
//     city: "Silicon Valley",
//     country: "USA",
//     product_categories: "Electronics, Sensors",
//     rating: "4.8",
//     status: "Completed",
//   },
//   {
//     supplier_id: "SUPP003",
//     company_name: "Eco Packaging Solutions",
//     contact_person: "Mike Johnson",
//     email: "mike.johnson@ecopackaging.com",
//     phone: "+1 (555) 246-8135",
//     address: "789 Green Street",
//     city: "Eco Town",
//     country: "Canada",
//     product_categories: "Packaging Materials",
//     rating: "4.2",
//     status: "Not Completed",
//   },
// ]

// const materialHeaders = [
//   "MATNR",
//   "LAEDA",
//   "Actions",
//   "LVORM",
//   "MTART",
//   "MATKL",
//   "BISMT",
//   "MEINS",
//   "BRGEW",
//   "NTGEW",
//   "GEWEI",
//   "VOLUM",
//   "VOLEH",
//   "GROES",
//   "EAN11",
//   "XCHPF",
//   "LAENG",
//   "BREIT",
//   "HOEHE",
//   "MEABM",
//   "MSTAE",
//   "MSTAV",
//   "SYS_ACTIVE",
//   "SYS_USER",
//   "SYS_HANDLER",
//   "SYS_DTINS",
//   "SYS_DTUPD",
//   "MSTDE",
//   "MSTDV",
//   "PROD_ID",
//   "STATUS",
// ]

// const attributeHeaders = [
//   "Attribute ID",
//   "Name",
//   "Description",
//   "Type",
//   "Value",
//   "Unit",
//   "Category",
//   "Created Date",
//   "Modified Date",
//   "Status",
// ]

// const supplierHeaders = [
//   "Supplier ID",
//   "Company Name",
//   "Contact Person",
//   "Email",
//   "Phone",
//   "Address",
//   "City",
//   "Country",
//   "Product Categories",
//   "Rating",
//   "Status",
// ]

// export default function ItemsManagement() {
//   const [activeType, setActiveType] = useState<TransportType>("Material")

//   const buttons = [
//     { type: "Supplier", label: "Supplier" },
//     { type: "Attributes", label: "Attributes" },
//     { type: "Material", label: "Material" },
//   ] as const

//   const currentItems = useMemo(() => {
//     switch (activeType) {
//       case "Supplier":
//         return supplierItems
//       case "Attributes":
//         return attributeItems
//       case "Material":
//       default:
//         return materialItems
//     }
//   }, [activeType])

//   const currentHeaders = useMemo(() => {
//     switch (activeType) {
//       case "Supplier":
//         return supplierHeaders
//       case "Attributes":
//         return attributeHeaders
//       case "Material":
//       default:
//         return materialHeaders
//     }
//   }, [activeType])

//   return (
//     <div className="w-full space-y-6">
//       <div className="space-y-4">
//         <div className="flex flex-col md:flex-row justify-between md:items-center">
//           <div>
//             <h1 className="text-xl font-semibold text-[#002B49]">Items</h1>
//             <p className="text-sm text-muted-foreground">{activeType}</p>
//           </div>
//           <div className="flex flex-col md:flex-row gap-4 bg-white border px-2 md:rounded-full py-1">
//             {buttons.map(({ type, label }) => (
//               <Button
//                 key={type}
//                 className={`rounded-full px-6 ${
//                   activeType === type ? "bg-[#002B49] text-white" : "bg-white text-blue-900"
//                 } ${type !== "Material" ? "border-r" : ""}`}
//                 onClick={() => setActiveType(type)}
//               >
//                 {type == "Material" ? <CirclePlus className="mr-2 h-4 w-4" /> : <></>}
//                 {label}
//               </Button>
//             ))}
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row items-center gap-4 bg-[#002B49] p-4 rounded-2xl">
//           <div className="relative">
//             <input placeholder="Search item" className="w-[200px] pl-8 p-2 rounded-full bg-white" />
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               />
//             </svg>
//           </div>

//           <Select defaultValue="us">
//             <SelectTrigger className="w-[160px] bg-white">
//               <SelectValue>
//                 <div className="flex items-center gap-2">
//                   <Flag className="w-4 h-3 fill-current" />
//                   United State
//                 </div>
//               </SelectValue>
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="us">
//                 <div className="flex items-center gap-2">
//                   <Flag className="w-4 h-3 fill-current" />
//                   United State
//                 </div>
//               </SelectItem>
//             </SelectContent>
//           </Select>

//           <Select>
//             <SelectTrigger className="w-[160px] bg-white">
//               <SelectValue placeholder="Brand" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="brand1">Brand 1</SelectItem>
//               <SelectItem value="brand2">Brand 2</SelectItem>
//             </SelectContent>
//           </Select>

//           <Select>
//             <SelectTrigger className="w-[160px] bg-white">
//               <SelectValue placeholder="Product Category" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="cat1">Category 1</SelectItem>
//               <SelectItem value="cat2">Category 2</SelectItem>
//             </SelectContent>
//           </Select>

//           <div className="md:ml-auto flex gap-2">
//             <Button className="bg-[#E8F5E9] text-green-700 hover:bg-[#E8F5E9]/90">
//               <Upload className="mr-2 h-4 w-4" />
//               Import
//             </Button>
//             <Button className="bg-[#E8F5E9] text-green-700 hover:bg-[#E8F5E9]/90">
//               <Download className="mr-2 h-4 w-4" />
//               Export
//             </Button>
//           </div>
//         </div>
//       </div>

//       <div className="border rounded-2xl md:overflow-hidden">
//         <Table>
//           <TableHeader className="bg-[#002B49]">
//             <TableRow>
//               {currentHeaders.map((header, index) => (
//                 <TableHead key={index} className="text-white font-medium">
//                   {header}
//                 </TableHead>
//               ))}
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {currentItems.map((item, index) => (
//               <TableRow key={index} className={index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"}>
//                 {currentHeaders.map((header, cellIndex) => (
//                   <TableCell key={cellIndex}>
//                     {header === "Status" ? (
//                       <div className="flex justify-between items-center">
//                         <Badge 
//                           className={
//                             item.status === "Completed" 
//                               ? "bg-green-500" 
//                               : "bg-red-500"
//                           }
//                         >
//                           {item.status}
//                         </Badge>
//                         <Button variant="ghost" size="icon" className="h-8 w-8">
//                           <Eye className="h-4 w-4" />
//                         </Button>
//                       </div>
//                     ) : (
//                       // @ts-ignore
//                       item[header.toLowerCase().replace(/ /g, '_')] || ''
//                     )}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>
//     </div>
//   )
// }