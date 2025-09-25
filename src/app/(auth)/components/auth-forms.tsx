"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Briefcase, Rocket } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

type AuthFormProps = {
  type: "login" | "register";
};

export function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState("startup");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (type === "register") {
      toast({
        title: "Registration Submitted",
        description: "In a real app, you'd be signed up!",
      });
      // Redirect to login to simulate a successful registration flow
      router.push('/login');
    } else {
      // In a real app, you'd check credentials.
      // Here, we'll just redirect based on some logic.
      // For this demo, let's assume we can determine the role after login.
      const targetRole = Math.random() > 0.5 ? 'investor' : 'startup';
      toast({
        title: 'Login Successful',
        description: `Redirecting to ${targetRole} dashboard...`,
      });
      router.push(`/dashboard/${targetRole}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {type === "register" && (
        <div className="grid gap-2">
          <Label>Full Name</Label>
          <Input id="name" type="text" placeholder="John Doe" required />
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="m@example.com" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" required />
      </div>
      {type === "register" && (
        <div className="grid gap-2">
          <Label>I am a...</Label>
          <RadioGroup defaultValue="startup" onValueChange={setRole} className="grid grid-cols-2 gap-4">
            <div>
              <RadioGroupItem value="startup" id="startup" className="peer sr-only" />
              <Label
                htmlFor="startup"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <Rocket className="mb-3 h-6 w-6" />
                Startup
              </Label>
            </div>
            <div>
              <RadioGroupItem value="investor" id="investor" className="peer sr-only" />
              <Label
                htmlFor="investor"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <Briefcase className="mb-3 h-6 w-6" />
                Investor
              </Label>
            </div>
          </RadioGroup>
        </div>
      )}
      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
        {type === "login" ? "Login" : "Create Account"}
      </Button>
    </form>
  );
}
