'use client'

import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import bgProgressbar from '@/assets/orders/bgProgressbar.svg'

interface OrderProgressProps {
  currentStep: number
}

export default function StatusBar({ currentStep = 2 }: OrderProgressProps) {
  const steps = [
    { id: 1, name: 'Issued', subtext: 'June, 2011' },
    { id: 2, name: 'In Progress', subtext: '5/2 Lines' },
    { id: 3, name: 'Shipped', subtext: '' },
    { id: 4, name: 'Delivered', subtext: '' }
  ]

  return (
    <div className='hidden lg:grid grid-cols-1 lg:grid-cols-12  lg:gap-6 mt-4 ' >
    <div className="px-14 pt-10 col-span-8 " style={{
      backgroundImage: `url(${bgProgressbar.src})`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      width: '100%',
      height: '100%',
    }}>
      <div className="relative flex justify-start lg:justify-between mb-4">
        {/* Progress Line */}
        <div className="absolute hidden lg:block top-3 left-0 w-full h-0.5 bg-gray-200" />
        
        {steps.map((step) => (
          <div key={step.id} className="relative z-10 flex flex-col items-center">
            {/* Step Circle and Label */}
            <div className="flex items-center mb-1">
              <div className={`
                w-6 h-6 rounded-full flex items-center justify-center mr-2
                ${step.id < currentStep ? 'bg-green-500' : ''}
                ${step.id === currentStep ? 'bg-white border-2 border-blue-900' : ''}
                ${step.id > currentStep ? 'bg-blue-900 text-white border-2' : ''}
              `}>
                {step.id < currentStep ? (
                  <Check className="w-3 h-3 text-white" />
                ) : (
                  <span className={`
                    text-xs font-medium
                    ${step.id === currentStep ? 'text-white' : 'text-white'}
                  `}>
                    {step.id}
                  </span>
                )}
              </div>
              <span className={`
                text-sm font-medium 
                ${step.id <= currentStep ? 'text-blue-900' : 'text-blue-900'}
              `}>
                {step.name}
              </span>
            </div>
            
            {/* Subtext */}
            {step.subtext && (
              <span className="text-xs text-gray-500 hidden lg:block lg:pl-5">
                {step.subtext}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Input and Button
       */}
    </div>
    <div className='col-span-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2'>
        <input 
          type="textArea" 
          placeholder="Type Your Message" 
          className=" bg-white w-full h-14 rounded-xl px-4 mb-2"
        />
        <Button className="bg-blue-900 text-white hover:bg-blue-800 rounded-3xl text-xs" >
          Send Message
        </Button>
    </div>
    </div>
  )
}

