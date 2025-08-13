'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Home,
  FileText,
  Building,
  Users,
  Shield,
  Menu,
  LogOut,
  ChevronLeft,
  ChevronRight,
  CalendarClock
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  userLevels: number[];
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/app/dashboard', icon: Home, userLevels: [0,1,2,3,4] },
  { name: 'Properties', href: '/app/property', icon: Building, userLevels: [0,1,2,3,4] },
  { name: "Reservations", href: "/app/bookings", icon: CalendarClock, userLevels: [0,1,2,3,4] },
  { name: 'Logs', href: '/app/logs', icon: FileText, userLevels: [0,1,2,3,4] },
  { name: 'Manage Members', href: '/app/members', icon: Users, userLevels: [4,3,2] },
  { name: 'Access Control', href: '/app/access-control', icon: Shield, userLevels: [4] },
];

interface SidebarProps {
  toggleSideBar: ()=>void;
  mobileView: ()=>void;
}

export default function Sidebar({ toggleSideBar,mobileView }: SidebarProps) {
  const { user } = useAppSelector((state) => state.user);
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      mobileView()
    };

    checkMobile();
    
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = '/';
  };

  // Filter the navigation links based on the user's level
  const filteredNavigation = navigation.filter(item => user && item.userLevels.includes(user.userLevel));

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={cn('flex flex-col h-full', mobile && 'p-4')}>
      <div className="flex items-center h-16 justify-between p-4 border-b">
        <h1 className={cn(
          'font-bold text-xl text-gray-900 transition-all duration-200',
          isCollapsed && !mobile && 'hidden'
        )}>
          Swift Rooms
        </h1>
        {!mobile && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setIsCollapsed(!isCollapsed);
              if (toggleSideBar) toggleSideBar();
            }}
            className="p-1 hover:bg-gray-100 "
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {filteredNavigation.map((item) => { // Use the filtered navigation array here
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                'hover:bg-blue-50 hover:text-blue-700',
                isActive && 'bg-blue-100 text-blue-700 border-r-2 border-blue-700',
                !isActive && 'text-gray-700',
                isCollapsed && !mobile && 'justify-center px-2'
              )}
            >
              <Icon className={cn('h-5 w-5 flex-shrink-0')} />
              <span className={cn(
                'transition-all duration-200',
                isCollapsed && !mobile && 'hidden'
              )}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <Button
          onClick={handleLogout}
          variant="ghost"
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50',
            isCollapsed && !mobile && 'justify-center px-2'
          )}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <span className={cn(
            'transition-all duration-200',
            isCollapsed && !mobile && 'hidden'
          )}>
            Logout
          </span>
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="fixed top-4 left-4 z-50 md:hidden"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72">
          <SidebarContent mobile />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div className={cn(
      'hidden md:flex bg-white border-r border-gray-200 transition-all duration-200',
      isCollapsed ? 'w-16' : 'w-42',
    )}>
      <SidebarContent />
    </div>
  );
}