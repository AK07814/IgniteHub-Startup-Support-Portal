"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Rocket, Bell, Link2, Hourglass, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StartupProfileForm } from "@/components/dashboard/startup-profile-form";
import { formatDistanceToNow } from "date-fns";
import { mockConnections, mockInvestors, mockNotifications, mockStartups } from "@/lib/data";
import type { Startup, Investor, Notification, Connection } from "@/lib/types";
import { useMemo } from "react";


function NotificationItem({ notification }: { notification: Notification }) {
  let message;
  const fromUserName = notification.fromUser.name;
  const fromUserAvatar = notification.fromUser.avatarUrl;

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

function ConnectionRequestItem({ connection } : { connection: Connection & {id: string} }) {
   const investor = mockInvestors.find(i => i.id === connection.investorId);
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
            <p className="font-medium">{investor?.name} <span className="text-muted-foreground text-sm">from their firm</span></p>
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

export default function StartupDashboard() {
  const startup = useMemo(() => mockStartups[0], []);
  const notifications = useMemo(() => mockNotifications.filter(n => n.userId === startup.id), [startup.id]);
  const connections = useMemo(() => mockConnections.filter(c => c.startupId === startup.id), [startup.id]);
  

  if (!startup) {
    return <div>Loading Dashboard...</div>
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
             {connections && connections.length > 0 ? connections.map(c => <ConnectionRequestItem key={c.id} connection={c}/>) : <p className="text-muted-foreground text-center py-8">No connection requests yet.</p>}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
