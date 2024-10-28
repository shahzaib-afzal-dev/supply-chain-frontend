'use client'
import { useState } from 'react';
import logo from '@/assets/logo.svg'
import Image from 'next/image';

const Header = () => {
  const [search, setSearch] = useState('');

  return (
    <header className="flex justify-between items-center">
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-1/3 p-2 border rounded-md focus:outline-none"
      />
      <div className="flex items-center space-x-4 header  ">
      <Image
          src={logo}
          alt="Profile"
        //   width={200}
          className="w-[80px] h-[80px] rounded-full"
        />
        <div className='block '>
        <span className="text-gray-700">Sammer Ahmed</span>
        <p>Admin</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
