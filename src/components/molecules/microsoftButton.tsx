import { Button } from '../ui/button'
import Image from 'next/image'
import microsoft from '@/assets/auth/microsoft.svg';
export default function MicrosoftButton() {
  return (
    <Button className='button flex items-center justify-center rounded-full bg-white p-3 text-xs text-black shadow-sm sm:text-base'>
      <Image
        src={microsoft}
        alt='Microsoft'
        className='mr-3 h-4 w-4 sm:h-5 sm:w-5'
      />
      Sign in with Microsoft
    </Button>
  )
}
