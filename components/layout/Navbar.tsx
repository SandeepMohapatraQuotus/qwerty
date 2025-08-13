// components/layout/Navbar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, Bell } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { usePathname } from 'next/navigation';
import AxiosInstance from "@/components/axiosInstance";
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { setUser, clearUser } from '@/redux/userSlice';
import toast from 'react-hot-toast';

// Your User interface (should match backend)
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  userLevel: string;
  name?: string;
  level0Property: string;
}

export default function Navbar() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.user);
  const axiosInstance = AxiosInstance();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axiosInstance.get('/user/me');
        if (response.data.success) {
          const userData = response.data.data;
          dispatch(setUser(userData));
        } else {
          toast.error(response.data?.message || "Failed to fetch user data.");
        }
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Error fetching user data.");
        dispatch(clearUser());
      }
    };

    fetchUser();
  }, [dispatch]);

  // Get display name and initials for avatar
  const avatarFallback = user
    ? `${user.firstName?.[0] || ''}`.toUpperCase()
    : 'U';

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b shadow-sm">
      <div className="container h-16 flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center">
          <Link href="/app/dashboard" className="font-bold text-xl text-gray-900 mr-6">
            Swift Rooms
          </Link>
        </div>

        <div className="flex items-center space-x-4">


          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8 border">
              {
                <AvatarFallback className='text-black bg-gray-100'>{avatarFallback}</AvatarFallback>
              }
            </Avatar>
          </div>
        </div>

      </div>
    </header>
  );
}