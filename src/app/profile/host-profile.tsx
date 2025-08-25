
"use client";

import type { User } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { logout } from "@/services/auth";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Home, DollarSign, BarChart, PlusCircle } from "lucide-react";

interface HostProfileProps {
    user: User;
}

export function HostProfile({ user }: HostProfileProps) {
    const router = useRouter();
    
    const handleLogout = async () => {
        await logout();
        router.push("/");
    };

    return (
         <>
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Host Dashboard
                </h1>
                <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Manage your properties, bookings, and earnings.
                </p>
            </div>
            <Card className="mt-12">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-6">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={user.photoURL ?? "https://placehold.co/100x100.png"} data-ai-hint="person avatar" />
                                <AvatarFallback>{user.displayName?.substring(0, 2).toUpperCase() ?? 'H'}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-3xl">{user.displayName}</CardTitle>
                                <CardDescription>Joined on {user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</CardDescription>
                            </div>
                        </div>
                        <Badge variant="secondary" className="capitalize">Host</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <Separator className="my-6" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">My Properties</CardTitle>
                                <Home className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">5</div>
                                <p className="text-xs text-muted-foreground">3 Active, 2 Draft</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                                <DollarSign className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">$12,450</div>
                                <p className="text-xs text-muted-foreground">+15% from last month</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
                                <BarChart className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">78%</div>
                                <p className="text-xs text-muted-foreground">For active properties</p>
                            </CardContent>
                        </Card>
                        <Button size="lg" className="h-full">
                            <PlusCircle className="mr-2 h-5 w-5" />
                            List New Property
                        </Button>
                    </div>
                    <Separator className="my-6" />
                    <div>
                        <h3 className="text-lg font-semibold">Account Actions</h3>
                        <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-muted-foreground">Log out or view your public profile.</p>
                            <div className="flex gap-2">
                                <Button variant="outline" onClick={handleLogout}>Log Out</Button>
                                <Button variant="secondary">View Public Profile</Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}
