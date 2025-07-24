// import FinancialFilterHeader from '@/components/organism/financial/FilterHeader'
// import FinancialBoardView from '@/components/organism/financial/FinancialBaordView'
// import FinancialGridView from '@/components/organism/financial/FinancialGridView'
// import FinancialTable from '@/components/organism/financial/FinancialTable'
// import FinancialHeaderCards from '@/components/organism/financial/HeaderCards'
// import { OpenAmountChart } from '@/components/organism/financial/OpenAmountChart'
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
// import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'
// import React from 'react'

// export default function FinancialManagement() {
//   return (
//     <div>
//       <div className='mb-8 flex items-center justify-between'>
//         <Tabs defaultValue='List' className='w-full'>
//           <div className='mb-8 flex w-full justify-end lg:-mt-16'>
//             <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12'>
//               <TabsTrigger
//                 value='List'
//                 className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
//               >
//                 <List className='h-3 w-3' />
//                 List View
//               </TabsTrigger>
//               <TabsTrigger
//                 value='Grid'
//                 className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
//               >
//                 <LayoutGrid className='h-3 w-3 fill-current' />
//                 Grid View
//               </TabsTrigger>
//               <TabsTrigger
//                 value='Board'
//                 className='flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
//               >
//                 <LayoutDashboard className='h-3 w-3 fill-current' />
//                 Board View
//               </TabsTrigger>
//             </TabsList>
//           </div>
//           {/* <Image src={MapImage3} alt='Map' className='w-full rounded-3xl'/> */}
//           <FinancialHeaderCards />
//           <OpenAmountChart />
//           <FinancialFilterHeader />
//           <TabsContent value='List' className=''>
//             <FinancialTable />
//           </TabsContent>
//           <TabsContent value='Grid'>
//             <FinancialGridView/>
//           </TabsContent>
//           <TabsContent value='Board'>
//             <FinancialBoardView/>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   )
// }


/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import FinancialFilterHeader from "@/components/organism/financial/FilterHeader"
import FinancialBoardView from "@/components/organism/financial/FinancialBaordView"
import FinancialGridView from "@/components/organism/financial/FinancialGridView"
import FinancialTable from "@/components/organism/financial/FinancialTable"
import FinancialHeaderCards from "@/components/organism/financial/HeaderCards"
import { OpenAmountChart } from "@/components/organism/financial/OpenAmountChart"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutDashboard, LayoutGrid, List } from "lucide-react"
import NLFlag from "@/assets/shipment/overview/flags/NL.svg"
import GRFlag from "@/assets/shipment/overview/flags/GR.svg"
import PKFlag from "@/assets/shipment/overview/flags/Pak.svg"
import CHFlag from "@/assets/shipment/overview/flags/CH.svg"
import FRFlag from "@/assets/shipment/overview/flags/FR.svg"
import { useState } from "react"

export default function FinancialManagement() {
  // Shared state for filtering and data management
  const [searchTerm, setSearchTerm] = useState("")
  const [transactions, setTransactions] = useState([
    {
      id: "1",
      vendor: {
        name: "Jack",
        image: "https://avatar.iran.liara.run/public/40",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "NL",
      to: "GR",
      fromFlag: NLFlag,
      toFlag: GRFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "90 DAYS OA",
      originalAmount: "€ 1000",
      depositAmount: "€ 200",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 500",
      maturityDate: "-30",
    },
    {
      id: "2",
      vendor: {
        name: "Luke",
        image: "https://avatar.iran.liara.run/public/41",
      },
      recipient: { name: "PK", flag: "🇵🇰" },
      from: "PK",
      to: "NL",
      fromFlag: PKFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "120 DAYS OA",
      originalAmount: "€ 2000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 1500",
      maturityDate: "-9",
    },
    {
      id: "3",
      vendor: {
        name: "Levi",
        image: "https://avatar.iran.liara.run/public/42",
      },
      recipient: { name: "CH", flag: "🇨🇭" },
      from: "CH",
      to: "NL",
      fromFlag: CHFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "LC AT SIGHT",
      paymentTermType: "LC AT SIGHT",
      originalAmount: "€ 100.000",
      depositAmount: "N.A.",
      transferredAmount: { value: "€ 20.000", status: "completed" },
      dueAmount: { value: "€ 80.000", status: "pending" },
      balanceAmount: "€ 80.0",
      maturityDate: "13",
    },
    {
      id: "4",
      vendor: { name: "Max", image: "https://avatar.iran.liara.run/public/43" },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "FR",
      to: "NL",
      fromFlag: FRFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇫🇷", code: "FR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "LC AT SIGHT",
      paymentTermType: "LC AT SIGHT",
      originalAmount: "€ 5.000",
      depositAmount: "€ 50",
      transferredAmount: { value: "€ 0,00", status: "none" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 5.000",
      maturityDate: "0",
    },
    {
      id: "5",
      vendor: {
        name: "Noah",
        image: "https://avatar.iran.liara.run/public/44",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "PK",
      to: "FR",
      fromFlag: PKFlag,
      toFlag: FRFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Deposit",
      paymentTermType: "LC 120 DAYS",
      originalAmount: "€ 1000",
      depositAmount: "€ 200",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 500",
      maturityDate: "4",
    },
    {
      id: "6",
      vendor: { name: "Eli", image: "https://avatar.iran.liara.run/public/45" },
      recipient: { name: "PK", flag: "🇵🇰" },
      from: "NL",
      to: "PK",
      fromFlag: NLFlag,
      toFlag: PKFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Against",
      paymentTermType: "30% Deposit",
      originalAmount: "€ 2000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 1500",
      maturityDate: "21",
    },
    {
      id: "7",
      vendor: { name: "Mia", image: "https://avatar.iran.liara.run/public/46" },
      recipient: { name: "CH", flag: "🇨🇭" },
      from: "PK",
      to: "NL",
      fromFlag: PKFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "70% Against",
      paymentTermType: "70% Against",
      originalAmount: "€ 100.000",
      depositAmount: "N.A.",
      transferredAmount: { value: "€ 20.000", status: "completed" },
      dueAmount: { value: "€ 80.000", status: "pending" },
      balanceAmount: "€ 80.0",
      maturityDate: "-52",
    },
    {
      id: "8",
      vendor: {
        name: "Ryan",
        image: "https://avatar.iran.liara.run/public/47",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "CH",
      to: "PK",
      fromFlag: CHFlag,
      toFlag: PKFlag,
      reference1: { flag: "🇫🇷", code: "FR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "90 DAYS OA",
      paymentTermType: "90 DAYS OA",
      originalAmount: "€ 5.000",
      depositAmount: "€ 50",
      transferredAmount: { value: "€ 0,00", status: "none" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 5.000",
      maturityDate: "-30",
    },
    {
      id: "9",
      vendor: {
        name: "Lily",
        image: "https://avatar.iran.liara.run/public/48",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "GR",
      to: "NL",
      fromFlag: GRFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "LC 120 DAYS",
      paymentTermType: "LC 120 DAYS",
      originalAmount: "€ 1000",
      depositAmount: "€ 200",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 500",
      maturityDate: "-9",
    },
    {
      id: "10",
      vendor: {
        name: "Ella",
        image: "https://avatar.iran.liara.run/public/49",
      },
      recipient: { name: "PK", flag: "🇵🇰" },
      from: "GR",
      to: "PK",
      fromFlag: GRFlag,
      toFlag: PKFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "70% Against",
      paymentTermType: "70% Against",
      originalAmount: "€ 2000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 1500",
      maturityDate: "13",
    },
    {
      id: "11",
      vendor: {
        name: "Nora",
        image: "https://avatar.iran.liara.run/public/50",
      },
      recipient: { name: "CH", flag: "🇨🇭" },
      from: "FR",
      to: "NL",
      fromFlag: FRFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Deposit",
      paymentTermType: "30% Deposit",
      originalAmount: "€ 100.000",
      depositAmount: "N.A.",
      transferredAmount: { value: "€ 20.000", status: "completed" },
      dueAmount: { value: "€ 80.000", status: "pending" },
      balanceAmount: "€ 80.0",
      maturityDate: "0",
    },
    {
      id: "12",
      vendor: {
        name: "Lucy",
        image: "https://avatar.iran.liara.run/public/52",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "GR",
      to: "FR",
      fromFlag: GRFlag,
      toFlag: FRFlag,
      reference1: { flag: "🇫🇷", code: "FR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Deposit",
      paymentTermType: "30% Deposit",
      originalAmount: "€ 5.000",
      depositAmount: "€ 50",
      transferredAmount: { value: "€ 0,00", status: "none" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 5.000",
      maturityDate: "21",
    },
    {
      id: "13",
      vendor: {
        name: "Adam",
        image: "https://avatar.iran.liara.run/public/51",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "PK",
      to: "NL",
      fromFlag: PKFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "90 DAYS OA",
      paymentTermType: "90 DAYS OA",
      originalAmount: "€ 1000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 500",
      maturityDate: "13",
    },
  ])

  const [filters, setFilters] = useState({
    vendor: "",
    recipient: { from: "", to: "" },
    reference1: "",
    reference2: "",
    paymentTerm: "",
    originalAmount: "",
    maturityDate: "",
  })

  // Add new transaction
  const handleAddTransaction = (newTransaction: any) => {
    const transaction = {
      id: (transactions.length + 1).toString(),
      vendor: {
        name: newTransaction.vendor,
        image: "https://avatar.iran.liara.run/public/50",
      },
      recipient: { name: newTransaction.recipientFrom, flag: "🇳🇱" },
      from: newTransaction.recipientFrom,
      to: newTransaction.recipientTo,
      fromFlag: "/assets/shipment/overview/flags/NL.svg",
      toFlag: "/assets/shipment/overview/flags/GR.svg",
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: newTransaction.reference1,
      reference2: newTransaction.reference2,
      reference3: "",
      paymentTerm: newTransaction.paymentTerm,
      originalAmount: newTransaction.originalAmount,
      depositAmount: newTransaction.depositAmount,
      transferredAmount: { value: newTransaction.transferredAmount, status: "pending" },
      dueAmount: { value: newTransaction.dueAmount, status: "pending" },
      balanceAmount: newTransaction.balanceAmount,
      maturityDate: newTransaction.maturityDate,
    }
    setTransactions([...transactions, transaction])
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <Tabs defaultValue="List" className="w-full">
          <div className="mb-8 flex w-full justify-end lg:-mt-16">
            <TabsList className="grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12">
              <TabsTrigger
                value="List"
                className="flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
              >
                <List className="h-3 w-3" />
                List View
              </TabsTrigger>
              <TabsTrigger
                value="Grid"
                className="flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
              >
                <LayoutGrid className="h-3 w-3 fill-current" />
                Grid View
              </TabsTrigger>
              <TabsTrigger
                value="Board"
                className="flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
              >
                <LayoutDashboard className="h-3 w-3 fill-current" />
                Board View
              </TabsTrigger>
            </TabsList>
          </div>
          <FinancialHeaderCards />
          <OpenAmountChart />
          <FinancialFilterHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filters={filters}
            onFiltersChange={setFilters}
            onAddTransaction={handleAddTransaction}
          />
          <TabsContent value="List" className="">
            <FinancialTable
              searchTerm={searchTerm}
              filters={filters}
              transactions={transactions}
              setTransactions={setTransactions}
            />
          </TabsContent>
          <TabsContent value="Grid">
            {/* <FinancialGridView 
            // searchTerm={searchTerm}
            //  filters={filters} transactions={transactions}
              /> */}
              <FinancialGridView
              searchTerm={searchTerm}
              filters={filters}
              transactions={transactions}
              setTransactions={setTransactions}
            />
          </TabsContent>
          <TabsContent value="Board">
            <FinancialBoardView 
            // searchTerm={searchTerm} filters={filters} transactions={transactions} 
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
