// "use client"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Badge } from "@/components/ui/badge"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { cn } from "@/lib/utils"
// import { Package, Plus } from "lucide-react"
// import { useRouter } from "next/navigation"

// export interface ProductItem {
//   name: string
//   accountable: {
//     name: string
//     avatar: string
//     department: string
//   }
//   type: {
//     status: "InProgress" | "Completed" | "Pending"
//   }
//   reference1: string
//   reference2: {
//     etd: string
//     code: string
//   }
// }

// interface ProductListViewProps {
//   products: ProductItem[]
//   title?:string
// }

// export default function ProductListView({ products, title='Legenda' }: ProductListViewProps) {
//   const router = useRouter()

//   return (
//     <div className="relative">
//       <div className="absolute -top-10 left-0 bg-red-400 rounded-t-lg px-6 py-2 z-10">
//         <span className="font-medium text-white">{title}</span>
//       </div>

//       <Table>
//         <TableHeader className="bg-blue-950 text-white">
//           <TableRow>
//             <TableHead className="text-white py-5 pl-8 whitespace-nowrap">NAME</TableHead>
//             <TableHead className="text-white whitespace-nowrap">ACCOUNTABLE</TableHead>
//             <TableHead className="text-white whitespace-nowrap">VERVALDATUM</TableHead>
//             <TableHead className="text-white whitespace-nowrap">TYPE</TableHead>
//             <TableHead className="text-white whitespace-nowrap">REFERENCE 1</TableHead>
//             <TableHead className="text-white whitespace-nowrap">REFERENCE 2</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {products.map((product, index) => (
//             <TableRow
//               key={index}
//               className={cn("h-[72px] hover:cursor-pointer", index % 2 === 0 ? "bg-purple-50" : "bg-blue-50")}
//               onClick={() => router.push(`/products/${product.reference1}`, { scroll: false })}
//             >
//               <TableCell>
//                 <div className="whitespace-nowrap text-sm">{product.name}</div>
//               </TableCell>
//               <TableCell>
//                 <div className="flex items-center gap-2 whitespace-nowrap">
//                   <Avatar className="h-8 w-8">
//                     <AvatarImage src={product.accountable.avatar} />
//                     <AvatarFallback>{product.accountable.name.charAt(0)}</AvatarFallback>
//                   </Avatar>
//                   <div className="flex flex-col">
//                     <span className="text-sm font-medium">{product.accountable.name}</span>
//                     <span className="text-xs text-muted-foreground">{product.accountable.department}</span>
//                   </div>
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <div className="flex justify-center">
//                   <Package className="h-6 w-6 text-blue-950" />
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-300 rounded-md px-2 py-1">
//                   <span className="text-xs">• </span>
//                   {product.type.status}
//                 </Badge>
//               </TableCell>
//               <TableCell className="font-medium">{product.reference1}</TableCell>
//               <TableCell>
//                 <div className="flex flex-col whitespace-nowrap">
//                   <span className="text-sm">ETD {product.reference2.etd} NAC</span>
//                   <span className="text-xs text-muted-foreground">{product.reference2.code}</span>
//                 </div>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>

//       <div className="flex justify-end mt-4">
//         <Button className="bg-green-400 hover:bg-green-500 text-white rounded-md px-4 py-2">
//           <Plus className="h-4 w-4 mr-2" />
//           Add New Line
//         </Button>
//       </div>
//     </div>
//   )
// }

