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
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link
                    href="/"
                    className="text-2xl font-bold text-blue-600"
                >
                    UrsTech Solutions
                </Link>

                <div className="flex gap-6">

                    <Link
                        href="/"
                        className="hover:text-blue-600"
                    >
                        Home
                    </Link>

                    {!isLoggedIn && (
                        <>
                            <Link
                                href="/register"
                                className="hover:text-blue-600"
                            >
                                Register
                            </Link>

                            <Link
                                href="/login"
                                className="hover:text-blue-600"
                            >
                                Login
                            </Link>
                        </>
                    )}

                    <Link
                        href="/contact"
                        className="hover:text-blue-600"
                    >
                        Contact
                    </Link>

                    {isLoggedIn && (
                        <button
                            onClick={handleLogout}
                            className="hover:text-blue-600"
                        >
                            Logout
                        </button>
                    )}

                </div>

            </div>
        </nav>
    );
}