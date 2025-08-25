"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { logout } from "@/services/auth";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (loading || !user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1 bg-secondary/40">
        <div className="container mx-auto max-w-4xl px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              My Profile
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              View and manage your account details.
            </p>
          </div>
          <Card className="mt-12">
            <CardHeader>
                <div className="flex items-center gap-6">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={user.photoURL ?? "https://placehold.co/100x100.png"} data-ai-hint="person avatar" />
                        <AvatarFallback>{user.displayName?.substring(0, 2).toUpperCase() ?? 'U'}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-3xl">{user.displayName}</CardTitle>
                        <CardDescription>Joined on {user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</CardDescription>
                        <Button variant="outline" size="sm" className="mt-2">Change Photo</Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
              <Separator className="my-6" />
              <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue={user.displayName ?? ""} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue={user.email ?? ""} disabled />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" defaultValue={user.phoneNumber ?? ""} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="123 Savvy St, San Francisco" />
                </div>
                <div className="md:col-span-2 flex justify-end gap-2 mt-4">
                    <Button variant="ghost">Cancel</Button>
                    <Button>Save Changes</Button>
                </div>
              </form>
              <Separator className="my-6" />
                <div>
                    <h3 className="text-lg font-semibold">Account Actions</h3>
                    <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">Log out of your account or delete it permanently.</p>
                        <div className="flex gap-2">
                             <Button variant="outline" onClick={handleLogout}>Log Out</Button>
                             <Button variant="destructive">Delete Account</Button>
                        </div>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
