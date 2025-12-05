import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { List, Clock, Github, Twitter, Facebook, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default async function Home() {
  const { userId } = auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] dark:bg-[url('/grid-dark.svg')]"></div>
      
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        {/* Hero Section */}
        <Card className="mb-16 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm overflow-hidden">
          <div className="absolute -z-10 inset-0 bg-[radial-gradient(100%_100%_at_top_right,var(--tw-gradient-stops))] from-blue-100 to-transparent dark:from-blue-900/20 dark:to-transparent"></div>
          <CardHeader className="text-center space-y-6">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 mb-4">
              🚀 Now with AI-powered suggestions
            </div>
            <CardTitle className="text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              TaskFlow
            </CardTitle>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              The intuitive way to organize your work and life. Achieve more with less stress.
            </p>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
              <Button asChild size="lg" className="h-12 text-base font-medium w-full">
                <Link href="/sign-up" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  Get Started - It's Free
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 text-base font-medium w-full">
                <Link href="/sign-in">Sign In</Link>
              </Button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No credit card required. Cancel anytime.
            </p>
          </CardContent>
        </Card>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Everything you need to stay productive
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Packed with powerful features to help you manage tasks, projects, and your team efficiently.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <List className="h-6 w-6" />,
                title: "Intuitive Task Management",
                description: "Create, organize, and prioritize tasks with our beautiful, distraction-free interface.",
                color: "from-blue-500 to-indigo-500"
              },
              {
                icon: <Clock className="h-6 w-6" />,
                title: "Smart Time Tracking",
                description: "Monitor your productivity patterns and optimize your workflow with detailed analytics.",
                color: "from-emerald-500 to-teal-500"
              },
              {
                icon: <Users className="h-6 w-6" />,
                title: "Seamless Collaboration",
                description: "Share projects, assign tasks, and communicate with your team in real-time.",
                color: "from-violet-500 to-purple-500"
              },
              {
                icon: <Github className="h-6 w-6" />,
                title: "GitHub Integration",
                description: "Connect with GitHub to track issues and pull requests directly in your workflow.",
                color: "from-rose-500 to-pink-500"
              },
              {
                icon: <Twitter className="h-6 w-6" />,
                title: "Social Media Tools",
                description: "Schedule and manage your social media content alongside your tasks.",
                color: "from-amber-500 to-orange-500"
              },
              {
                icon: <div className="text-2xl">📊</div>,
                title: "Advanced Analytics",
                description: "Get insights into your productivity with beautiful, easy-to-understand reports.",
                color: "from-cyan-500 to-blue-500"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group relative bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-gradient-to-br ${feature.color} text-white`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Button asChild variant="outline" size="lg" className="px-8 py-6 border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors">
              <Link href="/sign-up" className="text-base font-medium">
                Explore all features →
              </Link>
            </Button>
          </div>
        </div>

        {/* Testimonials */}
        <Card className="mb-12 border-none bg-gradient-to-r from-secondary/20 to-primary/20">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">
              What Our Users Say
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <blockquote className="italic text-lg text-muted-foreground">
                &ldquo;TodoMaster has transformed the way our team manages
                projects. It&apos;s intuitive, powerful, and
                indispensable!&rdquo;
                <footer className="text-right font-semibold mt-2">
                  - Sarah J., Project Manager
                </footer>
              </blockquote>
              <blockquote className="italic text-lg text-muted-foreground">
                &ldquo;I&apos;ve tried many task management apps, but TodoMaster
                is by far the best. It&apos;s boosted my productivity
                tenfold!&rdquo;
                <footer className="text-right font-semibold mt-2">
                  - Mark T., Entrepreneur
                </footer>
              </blockquote>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-muted py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="flex justify-center space-x-6 mb-4 md:mb-0">
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">GitHub</span>
              <Github className="h-8 w-8" />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">Twitter</span>
              <Twitter className="h-8 w-8" />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <Facebook className="h-8 w-8" />
            </a>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            &copy; 2023 TodoMaster. All rights reserved. |{" "}
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link href="/terms" className="hover:underline">
              Terms of Service
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
