import Link from "next/link";
import { AuthForm } from "@/app/(auth)/components/auth-forms";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
        <CardDescription>Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <AuthForm type="login" />
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <div className="text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="underline text-primary">
            Register
          </Link>
        </div>
        <div className="relative w-full">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with demo</span>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4 w-full">
            <Link href="/dashboard/investor" className="text-primary underline-offset-4 hover:underline text-sm text-center">Investor Dashboard</Link>
            <Link href="/dashboard/startup" className="text-primary underline-offset-4 hover:underline text-sm text-center">Startup Dashboard</Link>
        </div>
      </CardFooter>
    </Card>
  );
}
