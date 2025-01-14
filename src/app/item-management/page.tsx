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
import { Badge } from "@/components/ui/badge"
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

      <div className="border rounded-2xl md:overflow-hidden">
        <Table>
          <TableHeader className="bg-[#002B49] ">
            <TableRow>
              <TableHead className="text-white font-medium">MATNR</TableHead>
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
              <TableHead className="text-white font-medium">STATUS</TableHead>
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
                <TableCell>{item.BREIT}</TableCell>
                <TableCell className="flex justify-between items-center">
                  <Badge 
                    className={
                      item.status === "Completed" 
                        ? "bg-green-500" 
                        : "bg-red-500"
                    }
                  >
                    {item.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}