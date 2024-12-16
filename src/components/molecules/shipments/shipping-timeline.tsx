import { Circle } from 'lucide-react'

interface TimelineEvent {
  location: string
  subLocation?: string
  flag?: 'SA' | 'USA'
  event: string
  date?: string
  status?: string
  completed: boolean
  hasArrow?: boolean
}

export default function ShippingTimeline() {
  const events: TimelineEvent[] = [
    {
      location: "Container Yard",
      event: "Empty Pickup",
      date: "On Dec 14, 2019",
      completed: true,
      hasArrow: false
    },
    {
      location: "Origin",
      event: "Door Pickup",
      completed: true,
      hasArrow: true
    },
    {
      location: "Jeddah",
      subLocation: "Saudi Arabia",
      flag: "SA",
      event: "Vessel Departure",
      date: "On Dec 17th",
      status: "4 Days Ahead",
      completed: true,
      hasArrow: true
    },
    {
      location: "Long Beach",
      subLocation: "USA",
      flag: "USA",
      event: "Estimated Vessel Arrival",
      date: "On Dec 26th",
      completed: false
    },
    {
      location: "Delivery",
      event: "Door Delivery",
      completed: false
    },
    {
      location: "Container Yard",
      event: "Empty Return",
      completed: false
    }
  ]

  return (
    <div className="hidden md:block relative pt-16 px-4">
      {/* Location Labels */}
      <div className="absolute top-0 left-0 right-0 flex justify-between text-sm">
        {events.map((event, index) => (
          <div key={index} className={`w-48 text-blue-900 px-2 ${index === 0 ? 'text-left' : index === events.length - 1 ? 'text-right' : 'text-center'}`}>
            <div className="font-medium">{event.location}</div>
            {event.subLocation && (
              <div className="flex items-center justify-center gap-1">
                {event.flag === 'SA' && <span className="text-xs">🇸🇦</span>}
                {event.flag === 'USA' && <span className="text-xs">🇺🇸</span>}
                <span className={event.flag === 'SA' ? 'text-green-600' : 'text-blue-600'}>
                  {event.subLocation}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-[14px] left-0 right-0 h-[2px]">
          <div className="relative w-full h-full bg-gray-200">
            <div 
              className="absolute left-0 top-0 h-full bg-blue-900 transition-all duration-500"
              style={{ width: '40%' }}
            />
          </div>
        </div>

        {/* Points and Arrows */}
        <div className="relative flex justify-between items-center">
          {events.map((event, index) => (
            <div key={index} className="relative flex items-center">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center
                ${event.completed ? 'bg-blue-900 border-blue-900' : ' bg-blue-900'}`}>
                {event.completed && (
                  <Circle className="w-2 h-2 text-white fill-current" />
                )}
              </div>
              {event.hasArrow && (
                <div className={`h-3 w-3 absolute left-[-12px] top-2
                  ${event.completed ? 'text-blue-900' : 'text-gray-400'}`}>
                  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 6H12M12 6L6 0M12 6L6 12" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Event Labels */}
        <div className="absolute top-8 left-0 right-0 flex justify-between text-sm pt-2">
          {events.map((event, index) => (
            <div 
              key={index} 
              className={`w-48 text-blue-900 ${index === 0 ? 'text-left' : index === events.length - 1 ? 'text-right' : 'text-center'}`}
            >
              <div>{event.event}</div>
              {event.date && (
                <div className="text-blue-900">{event.date}</div>
              )}
              {event.status && (
                <div className="text-green-600">{event.status}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

