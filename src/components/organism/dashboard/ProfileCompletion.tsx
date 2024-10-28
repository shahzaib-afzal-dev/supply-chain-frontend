'use client'
import Image from 'next/image'
import { useState } from 'react'
import completedicon from '@/assets/dashboard/completed.svg'
import line from '@/assets/dashboard/line.svg'

const ProfileCompletion = () => {
  const [completion, setCompletion] = useState(90)

  const tasks = [
    { label: 'Upload Photo', completed: true },
    { label: 'Verify Email', completed: true },
    { label: 'Add Number', completed: true },
    { label: 'Add Biography', completed: true }
  ]

  return (
    <aside className='childSection ml-4 hidden h-full w-64 flex-col items-center mt-8 gap-4 rounded-3xl p-4 shadow-xl xl:flex'>
      
      <div className='text-4xl font-bold text-blue-900'>{completion}%</div>
      <Image className='mb-12' src={line} alt='img'  />

      <div className='w-full space-y-2 px-4 font-bold text-blue-900'>
        {tasks.map((task, index) => (
          <div
            key={index}
            className={`flex flex-col items-center gap-2 rounded-md border bg-white p-2 py-4 text-center`}
          >
            {task.label}
            <Image
              className=''
              src={task.completed ? completedicon : ''}
              alt='img'
            />
          </div>
        ))}
      </div>
    </aside>
  )
}

export default ProfileCompletion
