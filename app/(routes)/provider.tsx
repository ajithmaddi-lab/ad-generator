"use client";
import React, { useEffect } from 'react';
import { useAuthContext } from '../provider';
import { useRouter } from 'next/navigation';
import { SidebarProvider } from '@/components/ui/sidebar';
import axios from "axios";
import AppHeader from '../_components/AppHeader';
import { AppSidebar } from '../_components/AppSidebar';

interface DashboardProviderProps {
  children: React.ReactNode;
}

function DashboardProvider({ children }: DashboardProviderProps) {

  const user = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (user && !user.user) return router.replace('/');
    if (user?.user) checkUser();
  }, [user]);

  const checkUser = async () => {
    try {
      const result = await axios.post('/api/user', {
        userName: user?.user?.displayName,
        userEmail: user?.user?.email
      });
      console.log(result.data);
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <AppHeader />
        <div className="p-10">{children}</div>
      </main>
    </SidebarProvider>
  );
}

export default DashboardProvider;
