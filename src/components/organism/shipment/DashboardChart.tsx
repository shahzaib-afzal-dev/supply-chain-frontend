'use client'

import dynamic from 'next/dynamic'

// Dynamically import the card components
const DndAnalyticsCard = dynamic(() => import('./analyticsCards/DndAnalyticsCard'), {
  ssr: false,
  loading: () => <div className="h-[300px] flex items-center justify-center">Loading DND Analytics...</div>
})

const StatusAnalyticsCard = dynamic(() => import('./analyticsCards/StatusAnalyticsCard'), {
  ssr: false,
  loading: () => <div className="h-[300px] flex items-center justify-center">Loading Status Analytics...</div>
})

const VolumeByVesselCard = dynamic(() => import('./analyticsCards/VolumeByVesselCard'), {
  ssr: false,
  loading: () => <div className="h-[300px] flex items-center justify-center">Loading Vessel Volume...</div>
})

const TotalChargesCard = dynamic(() => import('./analyticsCards/TotalChargesCard'), {
  ssr: false,
  loading: () => <div className="h-[300px] flex items-center justify-center">Loading Total Charges...</div>
})

export default function DashboardChart() {
  return (
    <div className='grid grid-cols-1 gap-4 p-4 md:grid-cols-2'>
      <DndAnalyticsCard />
      <StatusAnalyticsCard />
      <VolumeByVesselCard />
      <TotalChargesCard />
    </div>
  )
}
