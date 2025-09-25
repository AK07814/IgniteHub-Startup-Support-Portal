import { mockStartups, mockInvestors, mockConnections } from "@/lib/data";
import { StartupCard } from "@/components/dashboard/startup-card";
import { AiSuggestions } from "@/components/dashboard/ai-suggestions";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { CheckCircle2, XCircle, Hourglass, Link2 } from "lucide-react";

function ConnectionItem({ connection, startup, investor }: any) {
  const statusIcon = {
    pending: <Hourglass className="h-4 w-4 text-yellow-500" />,
    approved: <CheckCircle2 className="h-4 w-4 text-green-500" />,
    denied: <XCircle className="h-4 w-4 text-red-500" />,
  };
  const user = connection.initiatedBy === 'investor' ? startup : investor;
  
  return (
     <div className="flex items-center gap-4">
        <Avatar>
            <AvatarImage src={user.logoUrl || user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">
                {connection.initiatedBy === 'investor' ? "You initiated a connection" : `${user.name} wants to connect`}
            </p>
        </div>
        <Badge variant={connection.status === 'approved' ? 'default' : connection.status === 'denied' ? 'destructive' : 'secondary'} className="capitalize flex gap-1 items-center">
            {statusIcon[connection.status as keyof typeof statusIcon]}
            {connection.status}
        </Badge>
    </div>
  )
}


export default function InvestorDashboard() {
  const investor = mockInvestors[0];
  const startupProfilesForAI = mockStartups.map(s => JSON.stringify(s));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Discover Startups</h1>
        <p className="text-muted-foreground">
          Browse and connect with the next generation of innovators.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input placeholder="Search startups by name..." className="flex-1" />
            <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by Industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ai">Artificial Intelligence</SelectItem>
                <SelectItem value="healthtech">HealthTech</SelectItem>
                <SelectItem value="sustainability">Sustainability</SelectItem>
                <SelectItem value="fintech">FinTech</SelectItem>
                <SelectItem value="deeptech">Deep Tech</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {mockStartups.map((startup) => (
              <StartupCard key={startup.id} startup={startup} />
            ))}
          </div>
        </div>

        <div className="space-y-8">
           <div id="ai-suggestions">
             <AiSuggestions investorProfile={JSON.stringify(investor)} startupProfiles={startupProfilesForAI} />
           </div>
           
           <div id="connections">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Link2 className="text-primary"/>
                    My Connections
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockConnections.filter(c => c.investorId === investor.id).map(connection => {
                    const startup = mockStartups.find(s => s.id === connection.startupId);
                    return <ConnectionItem key={connection.id} connection={connection} startup={startup} investor={investor}/>
                })}
              </CardContent>
            </Card>
           </div>
        </div>
      </div>
    </div>
  );
}
