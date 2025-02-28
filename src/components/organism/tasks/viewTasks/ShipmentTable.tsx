import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { ChevronDown, Edit } from "lucide-react"

interface ShipmentItem {
  id: string
  createdBy: {
    name: string
    avatar: string
    initials: string
  }
  assignedTo: {
    name: string
    avatar: string
    initials: string
  }
  shipmentNumber: string
  status: string
  time: string
}

export default function TasksViewShipmentTable() {
  const shipments: ShipmentItem[] = [
    {
      id: "1",
      createdBy: {
        name: "Ruther Ford",
        avatar: "https://avatar.iran.liara.run/public/12",
        initials: "RF",
      },
      assignedTo: {
        name: "Alin Donald",
        avatar: "https://avatar.iran.liara.run/public/13",
        initials: "AD",
      },
      shipmentNumber: "SN6564665",
      status: "Shipment to be reviewed",
      time: "01:04",
    },
    {
      id: "2",
      createdBy: {
        name: "Sunil Devis",
        avatar: "https://avatar.iran.liara.run/public/14",
        initials: "SD",
      },
      assignedTo: {
        name: "Sam Carlos",
        avatar: "https://avatar.iran.liara.run/public/15",
        initials: "SC",
      },
      shipmentNumber: "SN6564868",
      status: "Line rejected: \"Sorry we don't sell this item Anymore",
      time: "02:08",
    },
    {
      id: "3",
      createdBy: {
        name: "Ruther Ford",
        avatar: "https://avatar.iran.liara.run/public/16",
        initials: "RF",
      },
      assignedTo: {
        name: "Lisa Carolos",
        avatar: "https://avatar.iran.liara.run/public/12",
        initials: "LC",
      },
      shipmentNumber: "SN6564000",
      status: "Line rejected: \"Sorry we don't sell this item Anymore",
      time: "12:09",
    },
    {
      id: "4",
      createdBy: {
        name: "Sunil Devis",
        avatar: "https://avatar.iran.liara.run/public/17",
        initials: "SD",
      },
      assignedTo: {
        name: "Jina Carolos",
        avatar: "https://avatar.iran.liara.run/public/13",
        initials: "JC",
      },
      shipmentNumber: "SN6564511",
      status: "Shipment to be reviewed",
      time: "12:03",
    },
    {
      id: "5",
      createdBy: {
        name: "Katherine",
        avatar: "https://avatar.iran.liara.run/public/13",
        initials: "KA",
      },
      assignedTo: {
        name: "Ambrose",
        avatar: "https://avatar.iran.liara.run/public/18",
        initials: "AM",
      },
      shipmentNumber: "SN6564764",
      status: "Line rejected: \"Sorry we don't sell this item Anymore",
      time: "12:04",
    },
    {
      id: "6",
      createdBy: {
        name: "Elin Ford",
        avatar: "https://avatar.iran.liara.run/public/12",
        initials: "EF",
      },
      assignedTo: {
        name: "John",
        avatar: "https://avatar.iran.liara.run/public/14",
        initials: "JO",
      },
      shipmentNumber: "SN6564665",
      status: "Shipment to be reviewed",
      time: "12:02",
    },
    {
      id: "7",
      createdBy: {
        name: "Ruther Ford",
        avatar: "https://avatar.iran.liara.run/public/14",
        initials: "RF",
      },
      assignedTo: {
        name: "Sarah John",
        avatar: "https://avatar.iran.liara.run/public/17",
        initials: "SJ",
      },
      shipmentNumber: "SN6564665",
      status: "Shipment to be reviewed",
      time: "12:03",
    },
    {
      id: "8",
      createdBy: {
        name: "Sunil Devis",
        avatar: "https://avatar.iran.liara.run/public/12",
        initials: "SD",
      },
      assignedTo: {
        name: "Kath Niazi",
        avatar: "https://avatar.iran.liara.run/public/16",
        initials: "KN",
      },
      shipmentNumber: "SN6564665",
      status: "Line rejected: \"Sorry we don't sell this item Anymore",
      time: "12:08",
    },
  ]

  return (
    <div className="w-full max-w-6xl mt-6 rounded-lg overflow-scroll element shadow-sm px-4 py-8 tasksViewCard">
      {shipments.map((shipment, index) => (
        <div
          key={shipment.id}
          className={`grid grid-cols-[auto,1fr,1fr,1fr,2fr,auto] w-fit p-2 md:w-full items-center rounded-lg mb-2 hover:cursor-pointer border md:p-4 gap-2 ${
            index % 2 === 0 ? "bg-[#FDE2FD80] " : "bg-[#00C8FF0D]"
          }`}>
          <div className="flex items-center justify-center">
            <Checkbox id={`shipment-${shipment.id}`} />
          </div>

          <div className="flex items-center gap-2 whitespace-nowrap">
            <Avatar className="h-8 w-8">
              <AvatarImage src={shipment.createdBy.avatar} alt={shipment.createdBy.name} />
              <AvatarFallback>{shipment.createdBy.initials}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{shipment.createdBy.name}</span>
              <span className="text-xs text-gray-500">Sell hardware</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={shipment.assignedTo.avatar} alt={shipment.assignedTo.name} />
              <AvatarFallback>{shipment.assignedTo.initials}</AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium">{shipment.assignedTo.name}</span>
              <Edit className="h-4 w-4 text-gray-500" />
            </div>
          </div>

          <div>
            <a href="#" className="text-sm font-medium text-blue-600">
              {shipment.shipmentNumber}
            </a>
          </div>

          <div className="text-sm whitespace-nowrap">{shipment.status}</div>

          <div className="flex items-center justify-end gap-1">
            <span className="text-sm">{shipment.time}</span>
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      ))}
    </div>
  )
}

