"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Lightbulb, Loader2 } from "lucide-react";
import { suggestStartups } from "@/ai/flows/startup-investor-matching";
import type { Startup } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

interface AiSuggestionsProps {
  investorProfile: string;
  startupProfiles: string[];
}

export function AiSuggestions({ investorProfile, startupProfiles }: AiSuggestionsProps) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Startup[]>([]);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setLoading(true);
    setSuggestions([]);
    try {
      const result = await suggestStartups({
        investorProfile,
        startupProfiles,
      });

      const suggestedStartupData = result.suggestedStartups.map(profileString => JSON.parse(profileString));
      setSuggestions(suggestedStartupData);

      if(suggestedStartupData.length === 0){
        toast({ title: "No new matches found.", description: "Your profile is up to date with the best matches." });
      }

    } catch (error) {
      console.error("AI suggestion failed:", error);
      toast({
        title: "Error",
        description: "Could not fetch AI suggestions. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-transparent">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Lightbulb className="text-primary" />
          AI-Powered Suggestions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Let our AI find the best investment opportunities for you based on your profile.
        </p>
        <Button onClick={handleGetSuggestions} disabled={loading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          {loading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
          ) : (
            "Get Suggestions"
          )}
        </Button>
        {suggestions.length > 0 && (
          <div className="space-y-2 pt-4">
            <h4 className="font-semibold">Top Matches:</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              {suggestions.map((startup) => (
                <li key={startup.id} className="hover:text-primary transition-colors cursor-pointer">{startup.name} - <span className="text-xs">{startup.industry}</span></li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
