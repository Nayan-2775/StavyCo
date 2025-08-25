"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { GuestProfile } from "./guest-profile";
import { HostProfile } from "./host-profile";
import { AdminProfile } from "./admin-profile";

export default function ProfilePage() {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
        <div className="flex min-h-dvh w-full items-center justify-center">
            {/* You can add a spinner here if you want */}
        </div>
    );
  }

  const renderProfileByRole = () => {
    switch (role) {
      case "host":
        return <HostProfile user={user} />;
      case "admin":
        return <AdminProfile user={user} />;
      case "guest":
      default:
        return <GuestProfile user={user} />;
    }
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1 bg-secondary/40">
        <div className="container mx-auto max-w-4xl px-4 py-16">
          {renderProfileByRole()}
        </div>
      </main>
      <Footer />
    </div>
  );
}
