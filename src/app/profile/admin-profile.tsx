
"use client";

import type { User } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { logout } from "@/services/auth";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Users, Home, ShieldCheck } from "lucide-react";

interface AdminProfileProps {
    user: User;
}

export function AdminProfile({ user }: AdminProfileProps) {
    const router = useRouter();
    
    const handleLogout = async () => {
        await logout();
        router.push("/");
    };

    return (
         <>
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Admin Dashboard
                </h1>
                <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Oversee the platform, manage users, and view analytics.
                </p>
            </div>
            <Card className="mt-12">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-6">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={user.photoURL ?? "https://placehold.co/100x100.png"} data-ai-hint="person avatar" />
                                <AvatarFallback>{user.displayName?.substring(0, 2).toUpperCase() ?? 'A'}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-3xl">{user.displayName}</CardTitle>
                                <CardDescription>Superuser Access</CardDescription>
                            </div>
                        </div>
                        <Badge variant="destructive" className="capitalize">Admin</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <Separator className="my-6" />
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">1,250</div>
                                <p className="text-xs text-muted-foreground">+50 this week</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
                                <Home className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">480</div>
                                <p className="text-xs text-muted-foreground">+12 this week</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                                <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">8</div>
                                <p className="text-xs text-muted-foreground">3 hosts, 5 properties</p>
                            </CardContent>
                        </Card>
                    </div>
                    <Separator className="my-6" />
                    <div>
                        <h3 className="text-lg font-semibold">Admin Actions</h3>
                        <div className="mt-4 flex gap-2">
                            <Button>Manage Users</Button>
                            <Button variant="secondary">Manage Properties</Button>
                            <Button variant="secondary">System Health</Button>
                        </div>
                    </div>
                     <Separator className="my-6" />
                    <div>
                        <h3 className="text-lg font-semibold">Account Actions</h3>
                        <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-muted-foreground">Log out of your admin account.</p>
                            <div className="flex gap-2">
                                <Button variant="outline" onClick={handleLogout}>Log Out</Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}
