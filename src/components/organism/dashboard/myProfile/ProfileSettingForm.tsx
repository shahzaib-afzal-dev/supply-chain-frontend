'use client';

import { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectUser } from '@/store/modules/auth/selectors';
import { updateProfileAsync } from '@/store/modules/auth/thunks';
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/Input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import Image from 'next/image';
import fileUploadIcon from '@/assets/dashboard/fileUpload.svg';
import deleteIcon from '@/assets/dashboard/profile/delete.svg';

export default function ProfileSettingForm() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  // Pre-fill from Redux user
  useEffect(() => {
    console.log('User data:', user);
    if (user?.name) {
      const [first, ...last] = user.name.split(' ');
      setFirstName(first || '');
      setLastName(last.join(' ') || '');
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;

    const updatedName = `${firstName} ${lastName}`.trim();
    dispatch(
      updateProfileAsync({
        id: user.id,
        name: updatedName
      })
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sm:grid sm:grid-cols-2 sm:gap-2 sm:gap-x-24 sm:px-16 sm:pt-8"
    >
      <Input
        label="First Name"
        placeholder="Type here"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <Input
        label="Last Name"
        placeholder="Type here"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <Input label="Position" placeholder="Enter your position" />
      <Input label="Phone Number" placeholder="Enter phone number" />
      <Input label="Linkedin Profile" placeholder="Type here" />

      <div className="py-2">
        <label className="mb-1 block text-base font-medium text-blue-900">
          Picture
        </label>
        <div className="bg-white px-6 pt-6 pb-2 rounded-2xl">
          <div className="flex w-full flex-col cursor-pointer items-center rounded-2xl border border-dashed border-gray-600 p-5 focus:ring-2 focus:ring-blue-400">
            <Image src={fileUploadIcon} alt="img" width={55} />
            <p className="text-xs">Upload Image</p>
          </div>
          <div className="flex items-center gap-4 justify-end pr-3 rounded-2xl py-2 mt-2 bg-gray-100">
            <p>No Selected File</p>
            <span>-</span>
            <Image
              src={deleteIcon}
              alt="delete image"
              className="cursor-pointer"
              width={15}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:-mt-36 lg:gap-y-2">
        <label className="block font-medium text-[#012F53]">
          Select Language{' '}
        </label>
        <Select>
          <SelectTrigger className="countryDropdown p-4 py-6">
            <SelectValue placeholder="Select Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="est">English (US)</SelectItem>
              <SelectItem value="cst">English (UK)</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <label className="block font-medium text-[#012F53]">
          Specify email notification frequency{' '}
        </label>
        <Select>
          <SelectTrigger className="countryDropdown p-4 py-6">
            <SelectValue placeholder="Select email notification Time" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>North America</SelectLabel>
              <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
              <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <label className="block font-medium text-[#012F53]">
          Manage your email notification subscriptions{' '}
        </label>
        <Select>
          <SelectTrigger className="countryDropdown p-4 py-6">
            <SelectValue placeholder="Select email subscription" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>North America</SelectLabel>
              <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
              <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="mx-auto mt-4 rounded-2xl bg-white p-1 px-8 text-center sm:col-span-2 sm:rounded-full sm:p-3">
        <Button
          variant="ghost"
          className="rounded-2xl bg-white hover:bg-transparent text-blue-900 sm:mr-12"
          type="button"
        >
          Cancel
        </Button>
        <Button className="rounded-3xl xl:px-8 xl:py-6" type="submit">
          Save Changes
        </Button>
      </div>
    </form>
  );
}
