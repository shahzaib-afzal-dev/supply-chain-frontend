"use client"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useRouter } from "next/navigation"

export default function OrdersDataTable() {
  const router = useRouter();
  // Sample data based on the image
  const tableData = [
    {
      id: "106037",
      reference1: "RHB2412NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "GCXU5872924",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "2-10-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "70,732.56",
    },
    {
      id: "106038",
      reference1: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "CMAU8573317",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "67,673.40",
    },
    {
      id: "106039",
      reference1: "RHB2415NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "SEGU4862635",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "78,786.24",
    },
    {
      id: "106040",
      reference1: "RHB2415NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "TCNU2692789",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "70,732.56",
    },
    {
      id: "106040",
      reference1: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "CSNU6433944",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "67,080.00",
    },
    {
      id: "106040",
      reference1: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "FCIU8608805",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "78,786.24",
    },
    {
      id: "106040",
      reference1: "RHB2412NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "CCLU7714254",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "70,732.56",
    },
    {
      id: "106040",
      reference1: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "ODLU8872347",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "78,786.24",
    },
    {
      id: "106037",
      reference1: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "GCXU5872924",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "2-10-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "70,732.56",
    },
    {
      id: "106038",
      reference1: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "CMAU8573317",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "67,673.40",
    },
    {
      id: "106039",
      reference1: "RHB2412NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "SEGU4862635",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "78,786.24",
    },
    {
      id: "106040",
      reference1: "RHB2412NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "TCNU2692789",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "70,732.56",
    },
    {
      id: "106040",
      reference1: "RHB2412NL",
      reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
      googleDriveUrl: "CSNU6433944",
      buyFromVendorNo: "L00440",
      buyFromVendor: "Royal Home",
      documentDate: "21-8-2024",
      status: "001-RHB-1172/2024",
      edocumentStatus: "Released",
      amount: "67,080.00",
    },
  ]

  return (
    <div className="w-full h-[600px] flex flex-col border rounded-md overflow-hidden">
      <div className="overflow-auto flex-1">
        <Table className="relative w-full">
          <TableHeader className="sideBar text-white sticky top-0 z-30 ">
            <TableRow className="border-none">
              <TableHead className="sticky left-0 z-20 sideBar rounded-l-2xl w-[50px] min-w-[50px] p-3 text-white font-normal">
                NO.
              </TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[80px] whitespace-nowrap">REFERENCE 1</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[180px]">REFERENCE 2</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[180px]">GOOGLE <br/> DRIVE ETD URL</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[140px]">BUY-FROM <br/> VENDOR NO.</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[140px]">BUY-FROM<br/> VENDOR</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[140px]">DOCUMENT<br/> DATE</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[180px]">STATUS</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[120px]">EDOCUMENT<br/> STATUS</TableHead>
              <TableHead className="p-3 text-white font-normal min-w-[70px] pl-4">AMOUNT</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((row, index) => (
              <TableRow key={index} className={`hover:cursor-pointer ${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`} onClick={() =>
                router.push(`/orders/create/${row.id}`, { scroll: false })
              }>
                <TableCell className="sticky left-0 z-10 p-3 bg-inherit">
                  <div className="flex items-center gap-2">
                    <Checkbox id={`checkbox-${index}`} />
                    <span>{row.id}</span>
                  </div>
                </TableCell>
                <TableCell className="p-3">{row.reference1}</TableCell>
                <TableCell className="p-3 whitespace-pre-line">{row.reference2}</TableCell>
                <TableCell className="p-3">{row.googleDriveUrl}</TableCell>
                <TableCell className="p-3">{row.buyFromVendorNo}</TableCell>
                <TableCell className="p-3">{row.buyFromVendor}</TableCell>
                <TableCell className="p-3">{row.documentDate}</TableCell>
                <TableCell className="p-3">{row.status}</TableCell>
                <TableCell className="p-3">{row.edocumentStatus}</TableCell>
                <TableCell className="p-3 text-right">{row.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {/* <div className="flex justify-between items-center p-2 bg-gray-100 border-t">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
        </div>
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-gray-500" />
        </div>
      </div> */}
    </div>
  )
}

