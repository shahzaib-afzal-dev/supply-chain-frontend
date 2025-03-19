"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { CheckCircle2, MoreVertical, Ship, Building, ShieldCheck, MessageCircle } from "lucide-react"
import { LineItemsTable } from "./line-items-table"
import { InvoiceTable } from "./invoice-table"
import PurchaseOrderPopover from "./purchaseOrderPopover"

export default function PurchaseOrderDetails() {
  const [status, setStatus] = useState("Active")
  // const [contact, setContact] = useState({
  //   name: "John Doe",
  //   accountNumber: "1234567890",
  //   address: "123 Main Street, Apartment 2",
  // })
  const contact = {
    name: "John Doe",
    accountNumber: "1234567890",
    address: "123 Main Street, Apartment 2",
  }
    // console.log(setContact({
    //   name: "John Doe",
    //   accountNumber: "1234567890",
    //   address: "123 Main Street, Apartment 2",
    // }))
  return (
    <div className=" mx-auto py-3 bg-slate-50 min-h-screen">
      
      {/* <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-blue-900">Purchase order details</h1>
          <HelpCircle className="w-5 h-5 text-blue-900" />
        </div> */}
        {/* <Button className="bg-[#003057] rounded-full hover:bg-[#00254a]">
          <SquarePen className="w-4 h-4 mr-2" />
          Create Purchase Order
        </Button> */}
        <PurchaseOrderPopover/>
      {/* </div> */}
      <div className="rounded-[30px] bg-blue-50 px-4 py-6">
      <Card className="mb-8 bg-[#003057] text-white rounded-2xl overflow-hidden">
        <CardContent className="p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12 border-2 border-white">
                <AvatarImage src="https://avatar.iran.liara.run/public/6" alt="User" />
                <AvatarFallback className="bg-orange-300 text-white">JD</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-lg font-semibold">Order: DQ2390829823</h2>
              </div>
            </div>
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="bg-white text-[#003057] hover:bg-gray-100 rounded-md">
                    Manage Contact
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Manage Contact</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div>
                      <p>Contact information for this purchase order</p>
                      <p className="text-sm text-muted-foreground">
                        {contact.name}, Account Number: {contact.accountNumber}
                      </p>
                    </div>
                    <DialogClose asChild>
                      <Button>Save Changes</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="bg-white text-[#003057] hover:bg-gray-100 rounded-md">
                    Change Status
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Change Status</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="flex flex-col gap-2">
                      <Button
                        variant={status === "Active" ? "default" : "outline"}
                        onClick={() => setStatus("Active")}
                        className={status === "Active" ? "bg-green-600 hover:bg-green-700" : ""}
                      >
                        Active
                      </Button>
                      <Button
                        variant={status === "Pending" ? "default" : "outline"}
                        onClick={() => setStatus("Pending")}
                        className={status === "Pending" ? "bg-yellow-600 hover:bg-yellow-700" : ""}
                      >
                        Pending
                      </Button>
                      <Button
                        variant={status === "Completed" ? "default" : "outline"}
                        onClick={() => setStatus("Completed")}
                        className={status === "Completed" ? "bg-blue-600 hover:bg-blue-700" : ""}
                      >
                        Completed
                      </Button>
                    </div>
                    <DialogClose asChild>
                      <Button>Save Changes</Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-white text-[#003057] hover:bg-gray-100 h-10 w-10 rounded-md"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Export as PDF</DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">Delete Order</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Vendor to Card */}
        <Card className=" createOrdercardblue text-white rounded-[30px] overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5" />
              <h3 className="font-semibold">Vendor to</h3>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-[#00254a] h-8 w-8">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Edit Vendor</DropdownMenuItem>
                <DropdownMenuItem>View Details</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <CardContent className="p-4 pt-0">
            <div className="space-y-4">
              <div>
                <p className="font-medium">Amazon Internal Account</p>
                <p className="text-sm text-gray-300 mt-1">
                  John Doe, Account Number: 123456,
                  <br />
                  Address: 123 Main Street, Apartment 2
                </p>
              </div>
              <div>
                <p className="font-medium">Payment terms</p>
                <p className="text-sm text-gray-300 mt-1">Net 0 Days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ship to Card */}
        <Card className="createOrdercards rounded-[30px] overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <Ship className="w-5 h-5 text-[#003057]" />
              <h3 className="font-semibold text-[#003057]">Ship to</h3>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#003057] hover:bg-gray-100 h-8 w-8">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Edit Shipping</DropdownMenuItem>
                <DropdownMenuItem>View Details</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <CardContent className="p-4 pt-0">
            <div className="space-y-4">
              <div>
                <p className="font-medium text-[#003057]">Amazon Internal Account</p>
                <p className="text-sm text-gray-600 mt-1">
                  John Doe, Account Number: 123456,
                  <br />
                  Address: 123 Main Street, Apartment 2
                </p>
              </div>
              <div>
                <p className="font-medium text-[#003057]">Contact</p>
                <p className="text-sm text-gray-600 mt-1">0 Contact</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vendor from Card */}
        <Card className="createOrdercards rounded-[30px] overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#003057]" />
              <h3 className="font-semibold text-[#003057]">Vendor from</h3>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#003057] hover:bg-gray-100 h-8 w-8">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Edit Vendor</DropdownMenuItem>
                <DropdownMenuItem>View Details</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <CardContent className="p-4 pt-0">
            <div className="space-y-1">
              <div>
                <p className="font-medium text-[#003057]">Amazon Web Services Inc.</p>
                <p className="text-sm text-gray-600 mt-1">
                  John Doe, Account Number: 123456,
                  <br />
                  Address: 123 Main Street, Apartment 2
                </p>
              </div>
              <div>
                <p className="font-medium text-[#003057]">Currency</p>
                <p className="text-sm text-gray-600 mt-1">USD</p>
              </div>
              <div>
                <p className="font-medium text-[#003057]">Balance amount</p>
                <p className="text-sm text-gray-600 mt-1">--</p>
              </div>
              <div>
                <p className="font-medium text-[#003057]">Total value</p>
                <p className="text-sm text-gray-600 mt-1">--</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status Card */}
        <Card className="createOrdercards rounded-[30px] overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#003057] fill-current" />
              <h3 className="font-semibold text-[#003057]">Status</h3>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#003057] hover:bg-gray-100 h-8 w-8">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View History</DropdownMenuItem>
                <DropdownMenuItem>Export Status</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <CardContent className="p-4 pt-0">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <p className="font-medium text-green-500">{status}</p>
              </div>
              <div>
                <p className="font-medium text-[#003057]">Effective month</p>
                <p className="text-sm text-gray-600 mt-1">Oct 2021</p>
              </div>
              <div>
                <p className="font-medium text-[#003057]">Expiration month</p>
                <p className="text-sm text-gray-600 mt-1">Nov 2021</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      </div>
      <LineItemsTable />
      <InvoiceTable />
    </div>
  )
}

