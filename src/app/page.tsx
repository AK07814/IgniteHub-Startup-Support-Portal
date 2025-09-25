import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, Briefcase, Zap, Bell, Link2 } from 'lucide-react';
import { Logo } from '@/components/logo';

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
  return (
    <Card className="bg-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="bg-primary/10 text-primary p-3 rounded-full">
          <Icon className="w-6 h-6" />
        </div>
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm border-b fixed top-0 w-full z-50">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Logo />
          <span className="sr-only">IgniteHub</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Button variant="ghost" asChild>
            <Link href="/login" prefetch={false}>
              Login
            </Link>
          </Button>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/register" prefetch={false}>
              Register
            </Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full pt-24 md:pt-32 lg:pt-40 border-b relative">
          <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-[0.02]"></div>
          <div className="container px-4 md:px-6 space-y-10 xl:space-y-16 relative">
            <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16 items-center">
              <div>
                <h1 className="lg:leading-tighter text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem]">
                  The spark for your next big thing starts at <span className="text-primary">IgniteHub</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                  We connect passionate founders with visionary investors to build the future, together.
                  Find your perfect match and accelerate your growth.
                </p>
                <div className="space-x-4 mt-6">
                  <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link href="/register">I'm a Startup</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/register">I'm an Investor</Link>
                  </Button>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                 <div className="relative w-full max-w-md">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-25"></div>
                    <Card className="relative">
                      <CardHeader>
                        <CardTitle className="font-headline text-lg flex items-center gap-2">
                          <Rocket className="text-primary" /> New Match: InnovateAI
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">AI-driven market analysis platform. Seeking seed funding.</p>
                        <div className="flex justify-end mt-4">
                          <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">View Profile</Button>
                        </div>
                      </CardContent>
                    </Card>
                 </div>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container space-y-12 px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Fueling Connections, Igniting Growth</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform provides all the tools you need to find the right partners and get your venture off the ground.
                </p>
              </div>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <FeatureCard 
                icon={Rocket}
                title="Startup Profiles"
                description="Showcase your vision with a comprehensive profile. Detail your mission, team, and funding needs to attract the right investors."
              />
              <FeatureCard 
                icon={Briefcase}
                title="Investor Directory"
                description="Browse detailed investor profiles. Understand their investment thesis, portfolio, and what they look for in a startup."
              />
              <FeatureCard 
                icon={Zap}
                title="AI-Powered Matching"
                description="Our intelligent algorithm suggests the most promising startup-investor pairings based on deep profile analysis."
              />
              <FeatureCard 
                icon={Link2}
                title="Seamless Connections"
                description="Investors can express interest and request connections. Startups get notified instantly and can manage all requests in one place."
              />
               <FeatureCard 
                icon={Bell}
                title="Real-time Notifications"
                description="Never miss an opportunity. Get instant alerts when an investor shows interest or sends a connection request."
              />
               <FeatureCard 
                icon={Briefcase}
                title="Curated Opportunities"
                description="Investors get a personalized dashboard with a curated list of startups that match their criteria, saving time and effort."
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 IgniteHub. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}

// Add a simple background pattern
const css = `
.bg-grid-pattern {
  background-image: linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px);
  background-size: 40px 40px;
}
`;
const style = typeof document !== 'undefined' ? document.createElement('style') : null;
if (style) {
  style.innerHTML = css;
  document.head.appendChild(style);
}
