"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link
                    href="/"
                    className="text-2xl font-bold text-blue-600"
                >
                    Auth App
                </Link>

                <div className="flex gap-6">

                    <Link
                        href="/"
                        className="hover:text-blue-600"
                    >
                        Home
                    </Link>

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

                    <Link
                        href="/contact"
                        className="hover:text-blue-600"
                    >
                        Contact
                    </Link>

                </div>

            </div>
        </nav>
    );
}