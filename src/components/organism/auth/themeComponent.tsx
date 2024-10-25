import Image from 'next/image'
import truckimg from '@/assets/auth/truck.svg'
import bg1 from '@/assets/auth/bg1.svg'
import circle from '@/assets/auth/circle.svg'
import themeIcon from '@/assets/auth/theme.svg'
import phone from '@/assets/auth/phone.svg'
import { Button } from '@/components/ui/button'

export default function ThemeComponent() {
  return (
    <>
      {/* Right Section (Banner Section) */}
      <div className='hidden relative xl:block flex-col flex-grow-0 items-center justify-center text-white '>
        {/* Heading */}
        <Image
          className=' hidden md:block absolute md:left-[7px] md:top-[30%]  xl:left-[6px] xl:top-[55%] z-[9999] cursor-pointer'
          src={themeIcon}
          alt='theme image'
          width={35}
          height={35}
        />
        <Image
          className='hidden md:block  absolute right-5 top-3'
          src={circle}
          alt='circle image'
          width={145}
          height={145}
        />
        <Image
          className='hidden md:block absolute top-0  h-full w-full object-cover'
          src={bg1}
          alt='bg1 image'
          width={700}
          height={1020}
        />
        <div className='absolute left-16 top-0 z-[9999] w-2/3 pt-16 !text-left'>
          <h2 className='mb-4 text-3xl font-bold  w-11/12'>
            Ready To Experience Logistics Excellence?
          </h2>
          <p className='mb-16 font-normal text-gray-300 pr-12'>
            Empowering logistics and operations with seamless integration and
            real-time insights.
          </p>

          {/* Call to Action */}
          <Button className='w-9/12 font-bold rounded-full flex justify-center bg-white py-6 text-primary shadow-lg transition hover:bg-gray-100'>
            <Image src={phone} alt='phone img' className='mx-1' height={16} width={20}/>
            Book a Call
          </Button>
        </div>

        {/* Truck Image */}
        <div className=' hidden md:block absolute md:bottom-20 md:right-4 lg:-bottom-4 lg:right-6 xl:-bottom-10 xl:right-6 w-full overflow-hidden'>
          <Image
            src={truckimg} // Replace with the truck image URL
            alt='Truck'
            priority
            width={1900}
            height={800}
            className='bottom-0 -ml-5 w-[1900px]'
          />
        </div>
      </div>
    </>
  )
}
