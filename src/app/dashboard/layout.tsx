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
  Briefcase,
  LayoutGrid,
  Link2,
  Bell,
  User,
  LogOut,
  Rocket,
  Lightbulb,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { usePathname, useRouter } from "next/navigation";
import { useFirebase } from "@/firebase";
import { signOut } from "firebase/auth";

const InvestorNav = () => (
  <>
    <SidebarMenuItem>
      <SidebarMenuButton href="/dashboard/investor" tooltip="Dashboard">
        <LayoutGrid />
        <span>Dashboard</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
      <SidebarMenuButton href="/dashboard/investor#ai-suggestions" tooltip="AI Suggestions">
        <Lightbulb />
        <span>AI Suggestions</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
      <SidebarMenuButton href="/dashboard/investor#connections" tooltip="Connections">
        <Link2 />
        <span>Connections</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </>
);

const StartupNav = () => (
  <>
    <SidebarMenuItem>
      <SidebarMenuButton href="/dashboard/startup" tooltip="Dashboard">
        <LayoutGrid />
        <span>Dashboard</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
      <SidebarMenuButton href="/dashboard/startup#profile" tooltip="My Profile">
        <Rocket />
        <span>My Profile</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
      <SidebarMenuButton href="/dashboard/startup#notifications" tooltip="Notifications">
        <Bell />
        <span>Notifications</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
      <SidebarMenuButton href="/dashboard/startup#connections" tooltip="Connections">
        <Link2 />
        <span>Connections</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </>
);


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { auth, user, isUserLoading } = useFirebase();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const role = pathname.includes('/investor') ? 'investor' : 'startup';

  if (isUserLoading) {
    return <div>Loading...</div>; // Or a proper loading skeleton
  }

  if (!user) {
    router.push('/login');
    return null;
  }
  
  const userName = user.displayName || user.email || (role === 'investor' ? 'Aria Montgomery' : 'Alex Chen');
  const userAvatar = user.photoURL || (role === 'investor' ? 'https://picsum.photos/seed/201/200/200' : 'https://picsum.photos/seed/301/200/200');
  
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
                <SidebarMenuButton href="#" tooltip="Account">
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
                    <AvatarImage src={userAvatar} alt={userName} />
                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
