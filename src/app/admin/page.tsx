"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginModal from "@/components/LoginModal";
import { useAuth } from "@/context/AuthContext";

// Owner-only sign-in. Not linked from the public site.
export default function AdminPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && user) router.replace("/dashboard");
    }, [user, loading, router]);

    return (
        <main className="min-h-screen bg-[#0e0e0e]">
            {!loading && !user && <LoginModal isOpen onClose={() => router.push("/")} />}
        </main>
    );
}
