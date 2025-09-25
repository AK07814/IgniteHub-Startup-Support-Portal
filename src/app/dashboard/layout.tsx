"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Bell,
  User,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const InvestorNav = () => (
  <>
  </>
);

const StartupNav = () => (
  <>
  </>
);


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();


  const handleLogout = async () => {
    toast({ title: "Logged Out", description: "You have been successfully logged out." });
    router.push('/login');
  };

  const role = pathname.includes('/investor') ? 'investor' : 'startup';

  const userName = role === 'investor' ? 'Aria Montgomery' : 'Alex Chen';
  
  return (
    <SidebarProvider defaultOpen>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {role === 'investor' ? <InvestorNav /> : <StartupNav />}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="border-t -mx-2 pt-2">
           <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={() => toast({title: "Coming Soon!", description: "Account settings will be available in a future update."})} tooltip="Account">
                    <User />
                    <span>Account</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} tooltip="Log Out">
                    <LogOut />
                    <span>Log Out</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 sticky top-0 z-30">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
                <h1 className="font-semibold text-lg font-headline">{role === 'investor' ? 'Investor' : 'Startup'} Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Toggle notifications</span>
                </Button>
                <Avatar>
                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
