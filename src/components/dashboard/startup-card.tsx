import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Building, DollarSign } from "lucide-react";
import type { Startup } from "@/lib/types";
import { toast } from "@/hooks/use-toast";

interface StartupCardProps {
  startup: Startup;
}

export function StartupCard({ startup }: StartupCardProps) {

  const handleInterest = () => {
    toast({
        title: "Interest Shown!",
        description: `A notification has been sent to ${startup.name}.`
    });
  }

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="flex flex-row items-start gap-4">
        <Image
          src={startup.logoUrl}
          alt={`${startup.name} logo`}
          width={64}
          height={64}
          className="rounded-lg border"
          data-ai-hint="logo"
        />
        <div>
          <CardTitle className="font-headline text-xl">{startup.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{startup.shortDescription}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Building className="h-4 w-4" />
          <span>{startup.industry}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{startup.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            <span>Seeking ${startup.fundingSought.toLocaleString()}</span>
        </div>
        <div className="pt-2">
            <Badge variant="secondary">{startup.stage}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline">View Details</Button>
        <Button onClick={handleInterest} className="bg-accent hover:bg-accent/90 text-accent-foreground">Show Interest</Button>
      </CardFooter>
    </Card>
  );
}
