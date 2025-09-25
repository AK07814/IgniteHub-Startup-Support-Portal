"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Rocket, Bell, Link2, Hourglass, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StartupProfileForm } from "@/components/dashboard/startup-profile-form";
import { formatDistanceToNow } from "date-fns";
import { useCollection, useDoc, useFirebase, useMemoFirebase } from "@/firebase";
import { collection, doc, query, where } from "firebase/firestore";
import type { Startup, Investor, Notification, Connection } from "@/lib/types";

function NotificationItem({ notification }: { notification: Notification }) {
  let message;
  // Note: fromUser would need to be fetched, simplified for now
  const fromUserName = "An Investor";
  const fromUserAvatar = "https://picsum.photos/seed/205/200/200";

  switch (notification.type) {
    case "INTEREST":
      message = <p><span className="font-semibold">{fromUserName}</span> showed interest in your startup.</p>;
      break;
    case "CONNECTION_REQUEST":
       message = <p><span className="font-semibold">{fromUserName}</span> wants to connect with you.</p>;
       break;
    default:
        return null;
  }

  return (
    <div className="flex items-start gap-4 p-4 hover:bg-muted/50 rounded-lg transition-colors">
        <Avatar>
            <AvatarImage src={fromUserAvatar} alt={fromUserName} />
            <AvatarFallback>{fromUserName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
            {message}
            <p className="text-sm text-muted-foreground">{formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}</p>
        </div>
        {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>}
    </div>
  )
}

function ConnectionRequestItem({ connection } : { connection: Connection & {id: string}, investor?: (Investor & {id: string}) | null }) {
   const statusIcon = {
    pending: <Hourglass className="h-4 w-4 text-yellow-500" />,
    approved: <CheckCircle2 className="h-4 w-4 text-green-500" />,
    denied: <XCircle className="h-4 w-4 text-red-500" />,
  };

  return (
     <div className="flex items-center gap-4 p-4 border rounded-lg">
        <Avatar>
            <AvatarImage src={investor?.avatarUrl} alt={investor?.name} />
            <AvatarFallback>{investor?.name?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
            <p className="font-medium">{investor?.name} <span className="text-muted-foreground text-sm">from {investor?.firmName}</span></p>
            <p className="text-sm text-muted-foreground">
                {connection.initiatedBy === 'investor' ? "Wants to connect with you." : "Connection request sent."}
            </p>
        </div>
        {connection.status === 'pending' && connection.initiatedBy === 'investor' ? (
            <div className="flex gap-2">
                <Button size="sm" variant="outline">Deny</Button>
                <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">Approve</Button>
            </div>
        ) : (
             <Badge variant={connection.status === 'approved' ? 'default' : connection.status === 'denied' ? 'destructive' : 'secondary'} className="capitalize flex gap-1 items-center">
                {statusIcon[connection.status as keyof typeof statusIcon]}
                {connection.status}
            </Badge>
        )}
    </div>
  )
}

function InvestorDetail({ investorId }: { investorId: string }) {
    const { firestore } = useFirebase();
    const investorRef = useMemoFirebase(() => doc(firestore, 'investors', investorId), [firestore, investorId]);
    const { data: investor, isLoading } = useDoc<Investor>(investorRef);

    if (isLoading || !investor) {
        return <div>Loading investor...</div>;
    }

    return <span>{investor.name}</span>
}

export default function StartupDashboard() {
  const { user, firestore } = useFirebase();

  const startupQuery = useMemoFirebase(() => user ? query(collection(firestore, 'startups'), where('userId', '==', user.uid)) : null, [firestore, user]);
  const { data: startups, isLoading: isLoadingStartups } = useCollection<Startup>(startupQuery);
  const startup = startups?.[0];

  const notificationsQuery = useMemoFirebase(() => startup ? query(collection(firestore, 'notifications'), where('userId', '==', startup.id)) : null, [firestore, startup]);
  const { data: notifications, isLoading: isLoadingNotifications } = useCollection<Notification>(notificationsQuery);

  const connectionsQuery = useMemoFirebase(() => startup ? query(collection(firestore, 'connectionRequests'), where('startupId', '==', startup.id)) : null, [firestore, startup]);
  const { data: connections, isLoading: isLoadingConnections } = useCollection<Connection>(connectionsQuery);

  const investorsQuery = useMemoFirebase(() => {
      if (!connections || connections.length === 0) return null;
      const investorIds = [...new Set(connections.map(c => c.investorId))];
      if (investorIds.length === 0) return null;
      return query(collection(firestore, 'investors'), where('id', 'in', investorIds));
  }, [firestore, connections]);
  const { data: investors, isLoading: isLoadingInvestors } = useCollection<Investor>(investorsQuery);


  const isLoading = isLoadingStartups || isLoadingNotifications || isLoadingConnections || isLoadingInvestors;

  if (isLoading) {
    return <div>Loading Dashboard...</div>
  }

  if (!startup) {
    return <div>No startup profile found for this user.</div>
  }

  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-6">
        <TabsTrigger value="profile"><Rocket className="w-4 h-4 mr-2"/>My Profile</TabsTrigger>
        <TabsTrigger value="notifications"><Bell className="w-4 h-4 mr-2"/>Notifications</TabsTrigger>
        <TabsTrigger value="connections"><Link2 className="w-4 h-4 mr-2"/>Connections</TabsTrigger>
      </TabsList>
      <TabsContent value="profile" id="profile">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Startup Profile</CardTitle>
            <CardDescription>
              Keep your profile up-to-date to attract the best investors.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <StartupProfileForm startup={startup} />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="notifications" id="notifications">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Notifications</CardTitle>
            <CardDescription>
              Recent activity and interest from investors.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {notifications && notifications.length > 0 ? notifications.map(n => <NotificationItem key={n.id} notification={n} />) : <p className="text-muted-foreground text-center py-8">No new notifications.</p>}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="connections" id="connections">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Connection Requests</CardTitle>
            <CardDescription>
              Manage connection requests from interested investors.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {connections && connections.length > 0 ? connections.map(c => {
                 const investor = investors?.find(i => i.id === c.investorId);
                 return <ConnectionRequestItem key={c.id} connection={c} investor={investor}/>
             }) : <p className="text-muted-foreground text-center py-8">No connection requests yet.</p>}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
