'use client'
import NewDashboard from "@/components/organism/dashboard/Dashboard";
import withAuth from "@/lib/withAuth";

const Dashboard = ()=> {
  return (
    <NewDashboard/>
  )
}

export default withAuth(Dashboard)