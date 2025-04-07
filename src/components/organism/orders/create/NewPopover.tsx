"use client"

import * as React from "react"
import {
  X,
  FileText,
  ChevronDown,
  Folder,
  Search,
  Lock,
  Plus,
  Trash2,
  Home,
  List,
  ExternalLink,
  Printer,
  Filter,
  ArrowUp,
  ArrowDown,
  Eye,
  HelpCircle,
  MoveRight,
  SquarePen,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
// import { Input } from "@/components/ui/input"

interface PurchaseOrderData {
  id: string
  reference: string
  googleDriveUrl: string
  vendorNo: string
  vendorName: string
}

interface VendorStatistics {
  vendorNo: string
  balance: number
  outstandingOrders: number
  amtRcdNotInvd1: number
  outstandingInvoices1: number
  total1: number
  overdueAmounts: number
  invoicedPrepayment: number
  payments: number
  refunds: number
  lastPaymentDate: string
  amtRcdNotInvd2: number
  outstandingInvoices2: number
  total2: number
}

interface LineItem {
  id: number
  type: string
  no: string
  description: string
  locationCode: string
  binCode: string
  binCode2: string
  quantity: number
  reservedQuantity: number
}

export function PurchaseOrderPopovers() {
  const [open, setOpen] = React.useState(false)
  const [selectedRow, setSelectedRow] = React.useState<string | null>(null)
  const [activeLineTab, setActiveLineTab] = React.useState("lines")
  const [showSortDropdown, setShowSortDropdown] = React.useState(false)
  const [selectedItems, setSelectedItems] = React.useState<number[]>([])

  const purchaseOrders: PurchaseOrderData[] = [
    {
      id: "106037",
      reference: "786-RHB-1172/2024",
      googleDriveUrl: "GCXU5872924",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
    {
      id: "106038",
      reference: "786-RHB-1168/2024",
      googleDriveUrl: "CMAU8573317",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
    {
      id: "106039",
      reference: "786-RHB-1173/2024",
      googleDriveUrl: "SEGU4862635",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
    {
      id: "106040",
      reference: "786-RHB-1176/2024",
      googleDriveUrl: "TCNU2692789",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
    {
      id: "106040",
      reference: "786-RHB-1177/2024",
      googleDriveUrl: "CSNU6433944",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
    {
      id: "106040",
      reference: "786-RHB-1171/2024",
      googleDriveUrl: "FCIU9609805",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
    {
      id: "106040",
      reference: "786-RHB-1181/2024",
      googleDriveUrl: "CCLU7714254",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
    {
      id: "106040",
      reference: "786-RHB-1180/2024",
      googleDriveUrl: "OOLU8872347",
      vendorNo: "L00440",
      vendorName: "Royal Home",
    },
  ]

  const vendorStats: VendorStatistics = {
    vendorNo: "30000",
    balance: 6979.57,
    outstandingOrders: 3880.45,
    amtRcdNotInvd1: 0.0,
    outstandingInvoices1: 4508.39,
    total1: 15368.41,
    overdueAmounts: 6979.57,
    invoicedPrepayment: 0.0,
    payments: 76172.85,
    refunds: 0.0,
    lastPaymentDate: "2/14/2019",
    amtRcdNotInvd2: 0.0,
    outstandingInvoices2: 4508.39,
    total2: 15368.41,
  }

  const lineItems: LineItem[] = [
    {
      id: 1,
      type: "Item",
      no: "1001",
      description: "Blue armless",
      locationCode: "",
      binCode: "",
      binCode2: "",
      quantity: 0,
      reservedQuantity: 0,
    },
    {
      id: 2,
      type: "Item",
      no: "1002",
      description: "Red chair",
      locationCode: "",
      binCode: "",
      binCode2: "",
      quantity: 0,
      reservedQuantity: 0,
    },
    {
      id: 3,
      type: "Item",
      no: "1003",
      description: "Office desk",
      locationCode: "",
      binCode: "",
      binCode2: "",
      quantity: 0,
      reservedQuantity: 0,
    },
  ]

  const handleItemSelect = (id: number) => {
    setSelectedItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      } else {
        return [...prev, id]
      }
    })
  }

  // Table and vendor stats content that will be reused across tabs
  const tableContent = (
    <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <Table>
            <TableHeader className="bg-gray-100">
              <TableRow>
                <TableHead className="w-[100px] font-semibold">NO.</TableHead>
                <TableHead className="font-semibold">REFERENCE RHB NL</TableHead>
                <TableHead className="font-semibold">GOOGLE DRIVE ETD URL</TableHead>
                <TableHead className="font-semibold">BUY-FROM VENDOR NO.</TableHead>
                <TableHead className="font-semibold">BUY-FROM VENDOR</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchaseOrders.map((order, index) => (
                <TableRow
                  key={index}
                  className={`${selectedRow === order.id ? "bg-blue-50" : "bg-gray-50"} hover:bg-blue-50 cursor-pointer`}
                  onClick={() => setSelectedRow(order.id)}
                >
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.reference}</TableCell>
                  <TableCell>{order.googleDriveUrl}</TableCell>
                  <TableCell>{order.vendorNo}</TableCell>
                  <TableCell>{order.vendorName}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </div>

      <div className="w-[350px] border-l">
        <ScrollArea className="h-full">
          <div className="p-4  ">
            <div className="flex items-center gap-4 mb-4 purchaseorderPopoverRightside">
              <Button variant="ghost" className="h-8 gap-1">
                <Search className="h-4 w-4" />
                Details
              </Button>
              <Button variant="ghost" className="h-8 gap-1">
                <FileText className="h-4 w-4" />
                Attachment
              </Button>
            </div>

            <div className="border rounded-md p-4 purchaseorderPopoverRightside">
              <h3 className="font-semibold text-lg mb-4">Vendor Statistics</h3>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Vendor No.</span>
                  <span className="text-sm font-medium">{vendorStats.vendorNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Balance ($)</span>
                  <span className="text-sm font-medium">{vendorStats.balance.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Outstanding Orders ($)</span>
                  <span className="text-sm font-medium">{vendorStats.outstandingOrders.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Amt. Rcd. Not Invd. ($)</span>
                  <span className="text-sm font-medium">{vendorStats.amtRcdNotInvd1.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Outstanding Invoices ($)</span>
                  <span className="text-sm font-medium">{vendorStats.outstandingInvoices1.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Total ($)</span>
                  <span className="text-sm font-medium">{vendorStats.total1.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Overdue Amounts ($) as of 0 ...</span>
                  <span className="text-sm font-medium">{vendorStats.overdueAmounts.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Invoiced Prepayment Amoun ...</span>
                  <span className="text-sm font-medium">{vendorStats.invoicedPrepayment.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Payments ($)</span>
                  <span className="text-sm font-medium">{vendorStats.payments.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Refunds ($)</span>
                  <span className="text-sm font-medium">{vendorStats.refunds.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Last Payment Date</span>
                  <span className="text-sm font-medium">{vendorStats.lastPaymentDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Amt. Rcd. Not Invd. ($)</span>
                  <span className="text-sm font-medium">{vendorStats.amtRcdNotInvd2.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Outstanding Invoices ($)</span>
                  <span className="text-sm font-medium">{vendorStats.outstandingInvoices2.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Total ($)</span>
                  <span className="text-sm font-medium">{vendorStats.total2.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  )

  // Toolbar content that will be reused across tabs
  const toolbarContent = (
    <div className="bg-[#0a3158] p-2 mt-1 rounded-xl flex items-center gap-2 border-t border-[#0a3158]/20">
      <div className="flex items-center gap-2 text-white">
        <SquarePen className="h-4 w-4" />
        <span className="font-medium">PURCHASE ORDER</span>
      </div>
      <Button variant="ghost" className="text-white h-8 px-2 gap-1">
        ALL
        <ChevronDown className="h-4 w-4" />
      </Button>
      <div className="h-6 border-r border-white/20 mx-1"></div>
      <Button variant="ghost" className="text-white h-8 w-8 p-0">
        <Folder className="h-4 w-4" />
      </Button>
      <Button variant="ghost" className="text-white h-8 w-8 p-0">
        <Search className="h-4 w-4" />
      </Button>
      <Button variant="ghost" className="text-white h-8 w-8 p-0">
        <Lock className="h-4 w-4" />
      </Button>
      <div className="h-6 border-r border-white/20 mx-1"></div>
      <Button variant="ghost" className="text-white h-8 gap-1">
        <Plus className="h-4 w-4" />
        New
      </Button>
      <Button variant="ghost" className="text-white h-8 gap-1">
        <Trash2 className="h-4 w-4" />
        Delete
      </Button>
      <Button variant="ghost" className="text-white h-8 gap-1">
        <Home className="h-4 w-4" />
        Home
        <ChevronDown className="h-4 w-4" />
      </Button>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" className="text-white h-8 w-8 p-0">
          <List className="h-4 w-4" />
        </Button>
        <Button variant="ghost" className="text-white h-8 w-8 p-0">
          <ExternalLink className="h-4 w-4" />
        </Button>
        <Button variant="ghost" className="text-white h-8 w-8 p-0">
          <Printer className="h-4 w-4" />
        </Button>
        <Button variant="ghost" className="text-white h-8 w-8 p-0">
          <Filter className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )

  // Order details content with lines, manage, more options tabs
  const orderDetailsContent = (
    <div className="flex flex-col flex-1">
      <div className="border-b">
        <div className="flex">
          <Button
            variant="ghost"
            className={`rounded-none px-6 py-3 h-auto ${activeLineTab === "lines" ? "bg-white border-b-2 border-[#0a3158]" : "bg-gray-100"}`}
            onClick={() => setActiveLineTab("lines")}
          >
            Lines
          </Button>
          <Button
            variant="ghost"
            className={`rounded-none px-6 py-3 h-auto ${activeLineTab === "manage" ? "bg-white border-b-2 border-[#0a3158]" : "bg-gray-100"}`}
            onClick={() => setActiveLineTab("manage")}
          >
            Manage
          </Button>
          <Button
            variant="ghost"
            className={`rounded-none px-6 py-3 h-auto ${activeLineTab === "more" ? "bg-white border-b-2 border-[#0a3158]" : "bg-gray-100"}`}
            onClick={() => setActiveLineTab("more")}
          >
            More options
          </Button>
        </div>
      </div>

      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full" >
            <div className="min-w-[1000px]">
              <Table>
                <TableHeader className="bg-gray-100 sticky top-0 z-10">
                  <TableRow>
                    <TableHead className="w-[50px]">Select</TableHead>
                    <TableHead className="w-[100px]">Type</TableHead>
                    <TableHead className="w-[100px] relative">
                      <div className="flex items-center">
                        No
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-5 w-5 p-0 ml-1"
                          onClick={() => setShowSortDropdown(!showSortDropdown)}
                        >
                          <ChevronDown className="h-3 w-3" />
                        </Button>
                        {showSortDropdown && (
                          <div className="absolute top-full left-0 bg-white border rounded-md shadow-md z-20 w-[200px]">
                            <div className="p-1 hover:bg-gray-100 flex items-center gap-2">
                              <ArrowUp className="h-4 w-4" />
                              <span>Ascending</span>
                            </div>
                            <div className="p-1 hover:bg-gray-100 flex items-center gap-2">
                              <ArrowDown className="h-4 w-4" />
                              <span>Descending</span>
                            </div>
                            <div className="p-1 hover:bg-gray-100 flex items-center gap-2">
                              <Filter className="h-4 w-4" />
                              <span>Filter</span>
                            </div>
                            <div className="p-1 hover:bg-gray-100 flex items-center gap-2">
                              <Filter className="h-4 w-4" />
                              <span>Filter For Value</span>
                            </div>
                            <div className="p-1 hover:bg-gray-100 flex items-center gap-2">
                              <Eye className="h-4 w-4" />
                              <span>Show Details</span>
                            </div>
                            <div className="p-1 hover:bg-gray-100 flex items-center gap-2">
                              <HelpCircle className="h-4 w-4" />
                              <span>Whats this</span>
                            </div>
                            <div className="p-1 hover:bg-gray-100 flex items-center gap-2">
                              <X className="h-4 w-4" />
                              <span>Clear Filter</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </TableHead>
                    <TableHead className="w-[200px]">Description</TableHead>
                    <TableHead className="w-[150px]">Location Code</TableHead>
                    <TableHead className="w-[150px]">Bin Code</TableHead>
                    <TableHead className="w-[150px]">Bin Code</TableHead>
                    <TableHead className="w-[100px]">Quantity</TableHead>
                    <TableHead className="w-[150px]">Reserved Quantity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lineItems.map((item) => (
                    <TableRow key={item.id} className="bg-gray-50 hover:bg-blue-50">
                      <TableCell>
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onCheckedChange={() => handleItemSelect(item.id)}
                        />
                      </TableCell>
                      <TableCell>
                        {item.type === "Item" && (
                          <div className="flex items-center gap-1">
                            <MoveRight className="h-4 w-4" />
                            <span>{item.type}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>{item.no}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{item.locationCode}</TableCell>
                      <TableCell>{item.binCode}</TableCell>
                      <TableCell>{item.binCode2}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{item.reservedQuantity}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </ScrollArea>
        </div>

        <div className=" border-l">
          <ScrollArea className="h-full">
            <div className="flex w-full justify-between p-4">
            <div className="space-y-2 w-1/2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Subtotal Excl. Tax (USD)</span>
                  <input className="w-32 h-8 text-right" value="0.00" readOnly />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Inv. Discount Amount (USD)</span>
                  <input className="w-32 h-8 text-right" value="0.00" readOnly />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Invoice Discount %</span>
                  <input className="w-32 h-8 text-right" value="0" readOnly />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Excl. Tax (USD)</span>
                  <input className="w-32 h-8 text-right" value="0.00" readOnly />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Tax (USD)</span>
                  <input className="w-32 h-8 text-right" value="0.00" readOnly />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Incl. Tax (USD)</span>
                  <input className="w-32 h-8 text-right" value="0" readOnly />
                </div>
              </div>
              
              <div className="border w-1/3 rounded-md p-4 mb-4">
                <h3 className="font-semibold text-lg mb-4">Buy-from Vendor History</h3>
                <div className="mb-2 flex justify-between">
                  <span>Vendor No.</span>
                  <span className="font-medium">30000</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-[#0a3158] text-white p-3 rounded-md flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">0</span>
                    <span className="text-xs text-center">Quotes</span>
                  </div>
                  <div className="bg-[#0a3158] text-white p-3 rounded-md flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">0</span>
                    <span className="text-xs text-center">Blanket Orders</span>
                  </div>
                  <div className="bg-[#0a3158] text-white p-3 rounded-md flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">1</span>
                    <span className="text-xs text-center">Orders</span>
                  </div>
                  <div className="bg-[#0a3158] text-white p-3 rounded-md flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">0</span>
                    <span className="text-xs text-center">Invoices</span>
                  </div>
                  <div className="bg-[#0a3158] text-white p-3 rounded-md flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">0</span>
                    <span className="text-xs text-center">Return Orders</span>
                  </div>
                  <div className="bg-[#0a3158] text-white p-3 rounded-md flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">1</span>
                    <span className="text-xs text-center">Credit Memos</span>
                  </div>
                </div>
              </div>

              
            </div>
          </ScrollArea>
        </div>
      </div>

      <div className="border-t p-3 flex justify-end gap-2">
        <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
        <Button variant="outline" onClick={() => setOpen(false)}>Save as draft</Button>
        <Button className="bg-[#0a3158] hover:bg-[#0a3158]/90 gap-1" onClick={() => setOpen(false)}>
          Continue
          <MoveRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )

  return (
    <>
    <div className="flex flex-col lg:flex-row gap-2 justify-center lg:justify-between">
    <h1 className='flex items-center gap-2 text-2xl font-bold text-[#003366]'>
            Purchase order details
            <HelpCircle className='h-5 w-5 text-[#003366]' />
          </h1>
          <Button variant="default" onClick={() => setOpen(true)} className="gap-2">
        {/* <FileText className="h-4 w-4" /> */}
        <SquarePen className='mr-2 h-4 w-4' />
        Create Purchase Order
      </Button>
    </div>
      

      <Dialog open={open} onOpenChange={setOpen} >
        <DialogContent
          className="max-w-[90vw] p-0 h-[90vh] overflow-scroll flex flex-col"
          onPointerDownOutside={(e) => e.preventDefault()}
        >
          <DialogHeader className="flex flex-row items-center justify-between p-4 border-b">
            <DialogTitle className="text-xl font-bold text-[#0a3158]">Graphic Designer Institute</DialogTitle>
            <div className="flex gap-2 ">
              {/* <Button variant="ghost" size="icon">
                <ArrowUpRight className="h-5 w-5" />
              </Button> */}
              {/* <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </Button> */}
            </div>
          </DialogHeader>

          <Tabs defaultValue="process" className="flex-1 flex flex-col">
            <div className="bg-[#0a3158] p-0 rounded-xl">
              <TabsList className="bg-transparent h-auto pt-1 gap-0 w-full justify-start">
                <TabsTrigger
                  value="process"
                  className="rounded-none text-white px-6 py-3 h-auto data-[state=active]:bg-white data-[state=active]:rounded-2xl data-[state=active]:text-black"
                >
                  Process
                </TabsTrigger>
                <TabsTrigger
                  value="release"
                  className="rounded-none text-white px-6 py-3 h-auto data-[state=active]:bg-white data-[state=active]:rounded-2xl data-[state=active]:text-black"
                >
                  Release
                </TabsTrigger>
                <TabsTrigger
                  value="posting"
                  className="rounded-none text-white px-6 py-3 h-auto data-[state=active]:bg-white data-[state=active]:rounded-2xl data-[state=active]:text-black"
                >
                  Posting
                </TabsTrigger>
                <TabsTrigger
                  value="order"
                  className="rounded-none text-white px-6 py-3 h-auto data-[state=active]:bg-white data-[state=active]:rounded-2xl data-[state=active]:text-black"
                >
                  Order
                </TabsTrigger>
                <TabsTrigger
                  value="request"
                  className="rounded-none text-white px-6 py-3 h-auto data-[state=active]:bg-white data-[state=active]:rounded-2xl data-[state=active]:text-black"
                >
                  Request to approval
                </TabsTrigger>
                <TabsTrigger
                  value="print"
                  className="rounded-none text-white px-6 py-3 h-auto data-[state=active]:bg-white data-[state=active]:rounded-2xl data-[state=active]:text-black"
                >
                  Print
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="process" className="flex-1 flex flex-col data-[state=active]:flex mt-0 p-0 border-0">
              {toolbarContent}
              {tableContent}
              {orderDetailsContent}
            </TabsContent>

            <TabsContent value="release" className="flex-1 flex flex-col data-[state=active]:flex mt-0 p-0 border-0">
              {toolbarContent}
              {tableContent}
              {orderDetailsContent}
            </TabsContent>

            <TabsContent value="posting" className="flex-1 flex flex-col data-[state=active]:flex mt-0 p-0 border-0">
              {toolbarContent}
              {tableContent}
              {orderDetailsContent}
            </TabsContent>

            <TabsContent value="order" className="flex-1 flex flex-col data-[state=active]:flex mt-0 p-0 border-0">
              {toolbarContent}
              {tableContent}
              {orderDetailsContent}
            </TabsContent>

            <TabsContent value="request" className="flex-1 flex flex-col data-[state=active]:flex mt-0 p-0 border-0">
              {toolbarContent}
              {tableContent}
              {orderDetailsContent}
            </TabsContent>

            <TabsContent value="print" className="flex-1 flex flex-col data-[state=active]:flex mt-0 p-0 border-0">
              {toolbarContent}
              {tableContent}
              {orderDetailsContent}
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  )
}

