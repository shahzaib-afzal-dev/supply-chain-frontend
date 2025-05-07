import FinancialFilterHeader from '@/components/organism/financial/FilterHeader'
import FinancialTable from '@/components/organism/financial/FinancialTable'
import FinancialHeaderCards from '@/components/organism/financial/HeaderCards'
import React from 'react'

export default function FinancialManagement() {
  return (
    <div>
        <FinancialHeaderCards/>
        <FinancialFilterHeader/>
        <FinancialTable/>
    </div>
  )
}
