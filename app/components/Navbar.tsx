"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem("token"));
    }, [pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        router.push("/login");
    };

    return (
        <nav className="bg-white border-b border-slate-200/80">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link
                    href="/"
                    className="text-xl font-semibold text-slate-950 tracking-tight hover:opacity-80 transition-opacity"
                >
                    UrsTech Solutions
                </Link>

                <div className="flex items-center gap-6">

                    <Link
                        href="/"
                        className={`text-sm font-medium transition-colors ${
                            pathname === "/" ? "text-slate-950 font-semibold" : "text-slate-600 hover:text-slate-950"
                        }`}
                    >
                        Home
                    </Link>

                    {!isLoggedIn && (
                        <>
                            <Link
                                href="/register"
                                className={`text-sm font-medium transition-colors ${
                                    pathname === "/register" ? "text-slate-950 font-semibold" : "text-slate-600 hover:text-slate-950"
                                }`}
                            >
                                Register
                            </Link>

                            <Link
                                href="/login"
                                className={`text-sm font-medium transition-colors ${
                                    pathname === "/login" ? "text-slate-950 font-semibold" : "text-slate-600 hover:text-slate-950"
                                }`}
                            >
                                Login
                            </Link>
                        </>
                    )}

                    <Link
                        href="/contact"
                        className={`text-sm font-medium transition-colors ${
                            pathname === "/contact" ? "text-slate-950 font-semibold" : "text-slate-600 hover:text-slate-950"
                        }`}
                    >
                        Contact
                    </Link>

                    {isLoggedIn && (
                        <button
                            onClick={handleLogout}
                            className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
                        >
                            Logout
                        </button>
                    )}

                </div>

            </div>
        </nav>
    );
}