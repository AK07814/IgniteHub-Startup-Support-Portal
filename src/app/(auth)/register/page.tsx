import Link from "next/link";
import { AuthForm } from "@/app/(auth)/components/auth-forms";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegisterPage() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-headline">Create an Account</CardTitle>
        <CardDescription>Join IgniteHub as a Startup or an Investor</CardDescription>
      </CardHeader>
      <CardContent>
        <AuthForm type="register" />
      </CardContent>
      <CardFooter className="text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="underline text-primary ml-1">
          Login
        </Link>
      </CardFooter>
    </Card>
  );
}
