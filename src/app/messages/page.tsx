// "use client"

// import { Button } from "@/components/ui/button"
// import { ScrollArea } from "@/components/ui/scroll-area"
// import { Avatar, AvatarImage } from "@/components/ui/avatar"
// import { MoreVertical, RefreshCcw, Paperclip, ImageIcon, Smile, Send } from "lucide-react"
// import { MessageList } from "@/components/organism/messages/messageList"
// import { MessageView } from "@/components/organism/messages/messageView"
// import { useState } from "react"
// // import Image from "next/image"

// export default function MessagingPage() {
//   const [selectedUser, setSelectedUser] = useState("annite-katherine")

//   return (
//     <div className="flex h-screen bg-white">
//       {/* Left Sidebar */}
//       <div className="w-[300px] border-r hidden sm:block">
//         <div className="flex items-center justify-between border-b p-4">
//           <div className="flex gap-2">
//             <Button variant="ghost" size="sm" className="text-blue-600">
//               All Messages
//             </Button>
//           </div>
//           <div className="flex items-center gap-2">
//             <Button variant="ghost" size="icon" className="h-8 w-8">
//               <RefreshCcw className="h-4 w-4" />
//             </Button>
//             <Button variant="ghost" size="icon" className="h-8 w-8">
//               <MoreVertical className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>
//         <MessageList selectedUser={selectedUser} onSelectUser={setSelectedUser} />
//       </div>

//       {/* Main Content */}
//       <div className="flex flex-1 flex-col">
//         <div className="flex items-center justify-between border-b p-4">
//           <div className="flex items-center gap-3">
//             <Avatar className="h-8 w-8">
//               <AvatarImage src="https://avatar.iran.liara.run/public/95" alt="User" />
//             </Avatar>
//             <div>
//               <h3 className="font-medium">Annite Katherine</h3>
//               <p className="text-xs text-muted-foreground">Interview Results</p>
//             </div>
//           </div>
//           <div className="flex items-center gap-2">
//             <Button className="bg-red-500 text-white hover:bg-red-600">VIEW PROFILE</Button>
//             <Button variant="ghost" size="icon" className="h-8 w-8">
//               <MoreVertical className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>

//         <ScrollArea className="flex-1 ">
//           <MessageView />
//         </ScrollArea>

//         <div className="border-t p-4">
//           <div className="flex items-end gap-2">
//             <div className="flex-1">
//               <textarea
//                 className="min-h-[80px] w-full resize-none rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="Type your message..."
//               />
//             </div>
//             <div className="flex flex-col gap-2">
//               <Button variant="ghost" size="icon" className="h-8 w-8">
//                 <Paperclip className="h-4 w-4" />
//               </Button>
//               <Button variant="ghost" size="icon" className="h-8 w-8">
//                 <ImageIcon className="h-4 w-4" />
//               </Button>
//               <Button variant="ghost" size="icon" className="h-8 w-8">
//                 <Smile className="h-4 w-4" />
//               </Button>
//             </div>
//             <Button className="bg-red-500 text-white hover:bg-red-600">
//               <Send className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
import MessageInterface from "@/components/organism/messages/new/MessageInterface"

export default function MessagePage() {
  return <MessageInterface />
}

