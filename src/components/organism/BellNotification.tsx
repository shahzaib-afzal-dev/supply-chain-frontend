import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Bell, CheckCheckIcon } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'

interface Notification {
  id: number
  user: {
    name: string
    avatar: string
  }
  action: string
  target: string
  time: string
  tag?: string
}

const notifications: Notification[] = [
  {
    id: 1,
    user: {
      name: 'Ralph Edwards',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'wants to edit Tetryls',
    target: 'Design System',
    time: '5 min ago',
    tag: 'new'
  },
  {
    id: 2,
    user: {
      name: 'Robert Fox',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'added file to',
    target: 'Dark mode',
    time: '11 min ago'
  },
  {
    id: 3,
    user: {
      name: 'Jenny Wilson',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'completed Create',
    target: 'new component',
    time: '59 min ago'
  },
  {
    id: 4,
    user: {
      name: 'Robert Fox',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'added file to',
    target: 'Dark mode',
    time: '1:12pm'
  },
  {
    id: 5,
    user: {
      name: 'Jacob Jones',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'mentioned you in Rewrite',
    target: 'button compo',
    time: '1:15pm'
  },
  {
    id: 6,
    user: {
      name: 'Robert Fox',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'added file to',
    target: 'Dark mode',
    time: '1:22pm'
  },
  {
    id: 7,
    user: {
      name: 'Ralph Edwards',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'wants to edit Tetryls',
    target: 'Design System',
    time: '1:42pm'
  },
  {
    id: 8,
    user: {
      name: 'Annite Black',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'completed Improve',
    target: 'workflow in React',
    time: '1:33pm'
  }
]

export default function BellNotificationPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size='icon' variant='outline'>
          <Bell className='h-5 w-5' />
        </Button>
      </PopoverTrigger>
      <PopoverContent align='end' className='w-[400px] p-0'>
        <Card className='w-[400px] bg-gray-50'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0'>
            <h2 className='font-semibold'>Notifications</h2>
            <Button
              variant='ghost'
              size='sm'
              className='text-blue-600 hover:text-blue-700'
            >
              <CheckCheckIcon className='mr-2 h-4 w-4' />
              Mark As All Read
            </Button>
          </CardHeader>
          <Tabs defaultValue='all' className='w-full'>
            <TabsList className='w-full justify-center rounded-none border-b bg-transparent p-0'>
              <TabsTrigger
                value='all'
                className='rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent'
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value='following'
                className='rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent'
              >
                Following
              </TabsTrigger>
              <TabsTrigger
                value='archive'
                className='rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent'
              >
                Archive
              </TabsTrigger>
            </TabsList>
            <TabsContent value='all' className='mt-0'>
              <CardContent className='element max-h-[400px] space-y-4 overflow-auto px-0 py-4'>
                {notifications.map((notification, index) => (
                  <div
                    key={notification.id}
                    className='flex items-start gap-3 rounded-lg p-2 hover:cursor-pointer hover:bg-blue-50'
                  >
                    <Avatar className='h-8 w-8'>
                      <AvatarImage
                        src={`https://avatar.iran.liara.run/public/2${index}`}
                      />
                    </Avatar>
                    <div className='flex-1'>
                      <div className='flex items-center gap-2'>
                        <span className='whitespace-nowrap text-xs font-medium'>
                          {notification.user.name}
                        </span>
                        <span className='whitespace-nowrap text-xs'>
                          {notification.action}
                        </span>
                        <span className='whitespace-nowrap text-xs'>
                          {notification.target}
                        </span>
                        {notification.tag && (
                          <span className='rounded bg-blue-100 px-1.5 py-0.5 text-xs font-medium text-blue-600'>
                            {notification.tag}
                          </span>
                        )}
                      </div>
                      <p className='text-sm text-gray-500'>
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
              <div className='border-t'>
                <Button
                  variant='ghost'
                  className='w-full justify-center text-blue-600 hover:text-blue-700'
                >
                  View All Notifications
                </Button>
              </div>
            </TabsContent>
            <TabsContent value='following' className='mt-0'>
              <CardContent className='element max-h-[400px] space-y-4 overflow-auto px-0 py-4'>
                {/* {notifications.map((notification) => (
              <div key={notification.id} className="flex items-start gap-3 rounded-lg p-2 hover:cursor-pointer hover:bg-blue-50">
                <Avatar className="h-8 w-8">
                <AvatarImage src='https://avatar.iran.liara.run/public/20' />
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium whitespace-nowrap">{notification.user.name}</span>
                    <span className="text-xs whitespace-nowrap">{notification.action}</span>
                    <span className="text-xs whitespace-nowrap">{notification.target}</span>
                    {notification.tag && (
                      <span className="rounded bg-blue-100 px-1.5 py-0.5 text-xs font-medium text-blue-600">
                        {notification.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{notification.time}</p>
                </div>
              </div>
            ))} */}
              </CardContent>
              <div className='border-t'>
                <Button
                  variant='ghost'
                  className='w-full justify-center text-blue-600 hover:text-blue-700'
                >
                  View All Notifications
                </Button>
              </div>
            </TabsContent>
            <TabsContent value='archive' className='mt-0'>
              <CardContent className='element max-h-[400px] space-y-4 overflow-auto px-0 py-4'>
                {/* {notifications.map((notification) => (
              <div key={notification.id} className="flex items-start gap-3 rounded-lg p-2 hover:cursor-pointer hover:bg-blue-50">
                <Avatar className="h-8 w-8">
                <AvatarImage src='https://avatar.iran.liara.run/public/20' />
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium whitespace-nowrap">{notification.user.name}</span>
                    <span className="text-xs whitespace-nowrap">{notification.action}</span>
                    <span className="text-xs whitespace-nowrap">{notification.target}</span>
                    {notification.tag && (
                      <span className="rounded bg-blue-100 px-1.5 py-0.5 text-xs font-medium text-blue-600">
                        {notification.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{notification.time}</p>
                </div>
              </div>
            ))} */}
              </CardContent>
              <div className='border-t'>
                <Button
                  variant='ghost'
                  className='w-full justify-center text-blue-600 hover:text-blue-700'
                >
                  View All Notifications
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
