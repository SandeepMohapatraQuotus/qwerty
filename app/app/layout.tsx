// components/layout/AppLayout.tsx
'use client';

import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import { useState } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSideBarOpen] = useState<boolean>(true)
  const [isMobile, setIsMobile] = useState<boolean>(false)
  const toggleSideBar = () => {
    setSideBarOpen(!isSidebarOpen)
  }
  const mobileView = () => {
    setIsMobile(!isMobile)
  }
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar toggleSideBar={toggleSideBar} mobileView={mobileView} />
      <div className={`flex flex-col flex-1 ${isMobile ? "w-[100vw]" : isSidebarOpen ? "w-[calc(100vw-42rem)] ml-42" : "w-[calc(100vw-16rem)]"}`}>
        <Navbar />
        <main className={`flex-1 overflow-y-auto `}>
          <div className="p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}