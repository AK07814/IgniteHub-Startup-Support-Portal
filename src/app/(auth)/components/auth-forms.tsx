"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Briefcase, Rocket } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useFirebase } from "@/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { collection, doc, getDoc, setDoc } from "firebase/firestore";
import { v4 as uuidv4 } from 'uuid';


type AuthFormProps = {
  type: "login" | "register";
};

export function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState("startup");
  const { auth, firestore } = useFirebase();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      if (type === "register") {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        const userDocRef = doc(firestore, "users", user.uid);
        const userData = {
            id: user.uid,
            email: user.email,
            userType: role,
        };
        await setDoc(userDocRef, userData);
        
        if (role === 'startup') {
            const startupId = uuidv4();
            const startupDocRef = doc(firestore, "startups", startupId);
            await setDoc(startupDocRef, {
                id: startupId,
                userId: user.uid,
                name: (form.elements.namedItem("name") as HTMLInputElement).value || "New Startup",
                description: "Describe your startup here.",
                industry: "Tech",
                location: "Not specified",
                website: "",
                contactEmail: email,
                fundingStage: "Idea",
                logoUrl: `https://picsum.photos/seed/${startupId}/200/200`
            });
        } else {
            const investorId = uuidv4();
            const investorDocRef = doc(firestore, "investors", investorId);
            await setDoc(investorDocRef, {
                id: investorId,
                userId: user.uid,
                name: (form.elements.namedItem("name") as HTMLInputElement).value || "New Investor",
                type: "Angel",
                investmentFocus: [],
                location: "Not specified",
                contactEmail: email,
                avatarUrl: `https://picsum.photos/seed/${investorId}/200/200`
            });
        }

        toast({
          title: "Registration Successful",
          description: "Please log in to continue.",
        });
        router.push('/login');

      } else { // Login
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        const userDocRef = doc(firestore, "users", user.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          const userData = userDoc.data();
          const targetRole = userData.userType;
          toast({
              title: 'Login Successful',
              description: `Redirecting to ${targetRole} dashboard...`,
          });
          router.push(`/dashboard/${targetRole}`);
        } else {
           throw new Error("User data not found.");
        }
      }
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: error.message || "An unexpected error occurred.",
      });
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
