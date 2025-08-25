import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LifeBuoy, BookOpen, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function SupportPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1 bg-secondary/40">
        <div className="container mx-auto max-w-5xl px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Support Center
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              We're here to help. Find the resources you need below.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Link href="/faq">
              <Card className="h-full text-center transition-all hover:scale-105 hover:shadow-lg">
                <CardHeader>
                  <BookOpen className="mx-auto h-12 w-12 text-primary" />
                  <CardTitle className="mt-4 text-2xl">FAQ</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Find quick answers to common questions in our frequently asked questions section.
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/contact">
              <Card className="h-full text-center transition-all hover:scale-105 hover:shadow-lg">
                <CardHeader>
                  <MessageSquare className="mx-auto h-12 w-12 text-primary" />
                  <CardTitle className="mt-4 text-2xl">Contact Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Get in touch with our support team directly for personalized assistance.
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Card className="h-full text-center transition-all hover:scale-105 hover:shadow-lg">
              <CardHeader>
                <LifeBuoy className="mx-auto h-12 w-12 text-primary" />
                <CardTitle className="mt-4 text-2xl">24/7 Helpline</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  For urgent issues, call our 24/7 support line at +1 (555) 123-4567.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
