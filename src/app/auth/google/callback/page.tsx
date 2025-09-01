// pages/auth/google/callback.js
'use client';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppDispatch } from '@/store/hooks';
import { login } from '@/store/modules/auth/slice';
import { setUser } from '@/store/modules/user/slice';
import { toast } from 'react-toastify';
import { BounceLoader } from 'react-spinners';

export default function GoogleCallback() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Extract token and user from query parameters
        const token = searchParams.get('token');
        const userString = searchParams.get('user');
        const error = searchParams.get('error');

        if (error) {
          throw new Error(error);
        }

        if (!token || !userString) {
          throw new Error('Missing token or user data');
        }

        const user = JSON.parse(decodeURIComponent(userString));

        // Dispatch login and setUser actions
        dispatch(login({ token, user }));
        dispatch(setUser({
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phoneNumber: user.phoneNumber,
          linkedinLink: user.linkedinLink,
          position: user.position,
          twoFactorEnabled: user.twoFactorEnabled,
          companyId: user.companyId,
          profileImage: user.profileImage,
        }));

        toast.success(`Welcome, ${user.name || 'User'}!`, {
          position: 'top-left',
          autoClose: 1500,
        });

        router.push('/dashboard');
      } catch (error) {
        const errorMessage =
          typeof error === 'object' && error !== null && 'message' in error
            ? (error as { message?: string }).message
            : undefined;
        toast.error(errorMessage || 'Google authentication failed. Please try again.', {
          position: 'top-left',
          autoClose: 3000,
        });
        router.push('/');
      }
    };

    handleCallback();
  }, [dispatch, router, searchParams]);

  return (
    <div className='flex justify-center items-center h-screen'>
      <BounceLoader size={60} color='#4f46e5' />
    </div>
  );
}