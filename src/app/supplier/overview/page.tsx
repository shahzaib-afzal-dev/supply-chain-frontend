'use client'

import SupplierOnBoardingHeader from '@/components/organism/supplier/Header'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import VendorProfile from '@/components/organism/supplier/VendorProfile'
import CompanyDetailsForm from '@/components/organism/supplier/CompanyDetails'
import CompanyProfile from '@/components/organism/supplier/CompanyProfile'
import AddressInfo from '@/components/organism/supplier/AddressInfo'
import BankingInfo from '@/components/organism/supplier/BankingInfo'
import BusinessForm from '@/components/organism/supplier/BusinessForm'
import PaymentLogistics from '@/components/organism/supplier/PaymentLogistics'
import SustainabilityDiversity from '@/components/organism/supplier/SustainabilityDiversity'
import FinalDeclarationsForm from '@/components/organism/supplier/FinalDeclarations'

export default function SupplierOnBoarding() {
  //   const [activeTab, setActiveTab] = useState('company-profile')

  return (
    <div>
      <div className='mb-8 items-center justify-between'>
        <SupplierOnBoardingHeader />
        <div className='min-h-screen rounded-xl bg-[#f0eeff] p-6'>
          <div className='flex flex-col gap-6 lg:flex-row'>
            {/* Main content area with tabs */}
            <div className='flex-1'>
              <Tabs
                defaultValue='company-profile'
                className='w-full'
                // onValueChange={setActiveTab}
              >
                <TabsList className='aboslute element mb-6 md:mb-16 flex w-full space-x-2 overflow-x-scroll overflow-scroll bg-transparent'>
                  {/* Update each TabsTrigger to handle text wrapping properly */}
                  <TabsTrigger
                    value='company-profile'
                    className='whitespace-normal rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Company Profile
                  </TabsTrigger>
                  <TabsTrigger
                    value='company-details'
                    className='whitespace-normal rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Company Details
                  </TabsTrigger>
                  <TabsTrigger
                    value='address-information'
                    className='whitespace-normal rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Address Information
                  </TabsTrigger>
                  <TabsTrigger
                    value='banking-information'
                    className='whitespace-normal rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Banking Information
                  </TabsTrigger>
                  <TabsTrigger
                    value='business-capabilities'
                    className='whitespace-normal rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Business Capabilities
                  </TabsTrigger>
                  <TabsTrigger
                    value='payment-logistics'
                    className=' rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Payments & Logistics
                  </TabsTrigger>
                  <TabsTrigger
                    value='sustainability-diversity'
                    className='whitespace-normal rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Sustainability & Diversity
                  </TabsTrigger>
                  <TabsTrigger
                    value='final-declarations'
                    className='whitespace-normal rounded-lg bg-transparent px-2 py-2 text-[#0a2e52] data-[state=active]:whitespace-nowrap data-[state=active]:bg-[#0a2e52] data-[state=active]:text-white'
                  >
                    Final Declarations
                  </TabsTrigger>
                </TabsList>

                {/* Tab content remains the same */}
                <TabsContent value='company-profile' className='mt-0'>
                  {/* Company profile form content */}
                  <CompanyProfile />
                </TabsContent>

                {/* Other tab contents */}
                <TabsContent value='company-details'>
                  {/* <div className='rounded-lg bg-white p-4'> */}
                  <CompanyDetailsForm />
                  {/* </div> */}
                </TabsContent>

                <TabsContent value='address-information'>
                  <AddressInfo />
                </TabsContent>
                <TabsContent value='banking-information'>
                  <BankingInfo />
                </TabsContent>
                <TabsContent value='business-capabilities'>
                  <BusinessForm/>
                </TabsContent>
                <TabsContent value='payment-logistics'>
                  <PaymentLogistics/>
                </TabsContent>
                <TabsContent value='sustainability-diversity'>
                  <SustainabilityDiversity/>
                </TabsContent>
                <TabsContent value='final-declarations'>
                  <FinalDeclarationsForm/>
                </TabsContent>

                {/* Add similar placeholder content for other tabs */}
              </Tabs>
            </div>

            {/* Vendor Profile Sidebar - now outside the Tabs component */}
            <VendorProfile />
          </div>
        </div>
      </div>
    </div>
  )
}
