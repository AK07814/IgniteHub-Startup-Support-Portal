
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Startup } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { useFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";

const profileFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  industry: z.string().min(1, "Please select an industry."),
  fundingStage: z.enum(["Idea", "Prototype", "Seed", "Growth"]),
  location: z.string().min(2, "Location is required."),
  website: z.string().url("Please enter a valid URL."),
  description: z.string().min(50, "Please provide a more detailed description."),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

interface StartupProfileFormProps {
  startup: Startup & { id: string };
}

export function StartupProfileForm({ startup }: StartupProfileFormProps) {
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: startup.name || "",
      industry: startup.industry || "",
      fundingStage: startup.fundingStage || "Idea",
      location: startup.location || "",
      website: startup.website || "",
      description: startup.description || "",
    },
    mode: "onChange",
  });

  function onSubmit(data: ProfileFormValues) {
    if (!firestore || !startup.id) return;
    
    const startupDocRef = doc(firestore, 'startups', startup.id);
    updateDocumentNonBlocking(startupDocRef, data);

    toast({
      title: "Profile Updated!",
      description: "Your startup profile has been successfully saved.",
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Company Name</FormLabel>
                <FormControl>
                    <Input placeholder="Your amazing startup" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Website</FormLabel>
                <FormControl>
                    <Input placeholder="https://example.com" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
             <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Industry</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Artificial Intelligence">Artificial Intelligence</SelectItem>
                            <SelectItem value="HealthTech">HealthTech</SelectItem>
                            <SelectItem value="Sustainability">Sustainability</SelectItem>
                            <SelectItem value="FinTech">FinTech</SelectItem>
                            <SelectItem value="Deep Tech">Deep Tech</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
             />
            <FormField
                control={form.control}
                name="fundingStage"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Stage</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your current stage" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Idea">Idea</SelectItem>
                            <SelectItem value="Prototype">Prototype</SelectItem>
                            <SelectItem value="Seed">Seed</SelectItem>
                            <SelectItem value="Growth">Growth</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
             />
             <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                    <Input placeholder="City, Country" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        
        <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Full Description</FormLabel>
                <FormControl>
                    <Textarea
                    placeholder="Tell us more about your mission, product, and market."
                    className="min-h-[150px]"
                    {...field}
                    />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />
        <div className="flex justify-end">
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground" disabled={!form.formState.isDirty}>Save Changes</Button>
        </div>
      </form>
    </Form>
  );
}
