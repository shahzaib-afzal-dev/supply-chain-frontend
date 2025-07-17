// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// import { Separator } from "@/components/ui/separator"
// import { AlertCircle, Trash2, Edit } from "lucide-react"
// import Image from "next/image"
// import FavSvg from "@/assets/fav.svg"

// interface MenuTrigger{
//     trigger: React.ReactNode,
//     align?: "start" | "center" | "end"
// }
// export default function MenuPopover({trigger, align="end"}: MenuTrigger) {
//   return (
//     // <div className="flex items-center justify-center bg-gray-50">
//       <Popover>
//         <PopoverTrigger asChild>
//           {trigger}
//         </PopoverTrigger>
//         <PopoverContent className="w-48 p-1 productdevelopmentpopup rounded-2xl" align={align}>
//           <div className="space-y-1">
//             {/* Add to favorites */}
//             <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors">
//               {/* <Star className="h-4 w-4 text-orange-500 fill-orange-500" /> */}
//               <Image src={FavSvg} alt="fav svg"/>
//               <span className="text-gray-700">Add to favorites</span>
//             </button>

//             <Separator className="my-1" />

//             {/* Details */}
//             <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors">
//               <AlertCircle className="h-4 w-4 text-gray-600" />
//               <span className="text-gray-700">Details</span>
//             </button>

//             {/* Delete */}
//             <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors">
//               <Trash2 className="h-4 w-4 text-gray-600" />
//               <span className="text-gray-700">Delete</span>
//             </button>

//             {/* Edit */}
//             <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors">
//               <Edit className="h-4 w-4 text-gray-600" />
//               <span className="text-gray-700">Edit</span>
//             </button>
//           </div>
//         </PopoverContent>
//       </Popover>
//     // </div>
//   )
// }

"use client"

import type React from "react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { AlertCircle, Trash2, Edit } from "lucide-react"
import Image from "next/image"
import FavSvg from "@/assets/fav.svg"

interface MenuTrigger {
  trigger: React.ReactNode
  align?: "start" | "center" | "end"
  onDelete?: () => void
  onEdit?: () => void
}

export default function MenuPopover({ trigger, align = "end", onDelete, onEdit }: MenuTrigger) {
  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent className="w-48 p-1 productdevelopmentpopup rounded-2xl" align={align}>
        <div className="space-y-1">
          {/* Add to favorites */}
          <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors">
            <Image src={FavSvg || "/placeholder.svg"} alt="fav svg" />
            <span className="text-gray-700">Add to favorites</span>
          </button>
          <Separator className="my-1" />
          {/* Details */}
          <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors">
            <AlertCircle className="h-4 w-4 text-gray-600" />
            <span className="text-gray-700">Details</span>
          </button>
          {/* Delete */}
          <button
            className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4 text-gray-600" />
            <span className="text-gray-700">Delete</span>
          </button>
          {/* Edit */}
          <button
            className="flex items-center gap-3 w-full px-3 py-2 text-sm text-left hover:bg-gray-50 rounded-sm transition-colors"
            onClick={onEdit}
          >
            <Edit className="h-4 w-4 text-gray-600" />
            <span className="text-gray-700">Edit</span>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
