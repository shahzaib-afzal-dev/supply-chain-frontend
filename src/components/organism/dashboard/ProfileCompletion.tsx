'use client'
import Image from 'next/image'
// import { useState } from 'react'
import completedicon from '@/assets/dashboard/completed.svg'
import line from '@/assets/dashboard/line.svg'
import rejectedicon from '@/assets/dashboard/profile/rejected.svg'

const ProfileCompletion = () => {
//   const [completion, setCompletion] = useState(90)

  const tasks = [
    { label: 'Upload Photo', completed: true },
    { label: 'Verify Email', completed: false },
    { label: 'Add Number', completed: false },
    { label: 'Add Biography', completed: true }
  ]

  return (
    <aside className='profileSettingbox ml-4 hidden h-5/6 w-64 flex-col items-center mt-1 gap-4 rounded-3xl p-4 shadow-xl xl:flex'>
      <h2 className='hidden w-64 text-center text-xl font-bold text-blue-950 xl:block'>
          Profile Completed
        </h2>
      <div className='text-4xl font-bold text-blue-950'>90%</div>
      <Image className='mb-12' src={line} alt='img'  />

      <div className='w-full space-y-2 px-4 font-bold text-blue-950'>
        {tasks.map((task, index) => (
          <div
            key={index}
            className={`flex flex-col items-center gap-2 rounded-[21px] border bg-white p-2 py-4 text-center`}
          >
            {task.label}
            <Image
              className=''
              src={task.completed ? completedicon : rejectedicon}
              alt='img'
            />
            <div className={`${task.completed ?'bg-green-500':'bg-red-500'} rounded-full py-0.5 px-12 border-2`}></div>
          </div>
        ))}
      </div>
    </aside>
  )
}

export default ProfileCompletion
