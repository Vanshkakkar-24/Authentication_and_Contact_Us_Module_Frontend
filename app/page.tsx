"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomePage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem("token"));
    }, []);

    return (
        <main className="min-h-[calc(100vh-65px)] flex items-center justify-center bg-slate-50/50 px-4">

            <div className="bg-white p-8 rounded-xl border border-slate-200/60 shadow-xs text-center max-w-md w-full">

                <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
                    Welcome
                </h1>

                <p className="text-slate-500 text-sm mb-6">
                    Authentication & Contact Form
                </p>

                <div className="flex gap-3 justify-center">

                    {!isLoggedIn && (
                        <>
                            <Link
                                href="/register"
                                className="bg-slate-900 text-white px-5 py-2.5 rounded-md hover:bg-slate-800 transition-colors text-sm font-medium shadow-xs cursor-pointer"
                            >
                                Register
                            </Link>

                            <Link
                                href="/login"
                                className="bg-white text-slate-700 border border-slate-200 px-5 py-2.5 rounded-md hover:bg-slate-50 transition-colors text-sm font-medium shadow-xs cursor-pointer"
                            >
                                Login
                            </Link>
                        </>
                    )}

                    <Link
                        href="/contact"
                        className="bg-white text-slate-700 border border-slate-200 px-5 py-2.5 rounded-md hover:bg-slate-50 transition-colors text-sm font-medium shadow-xs cursor-pointer"
                    >
                        Contact
                    </Link>

                </div>

            </div>

        </main>
    );
}