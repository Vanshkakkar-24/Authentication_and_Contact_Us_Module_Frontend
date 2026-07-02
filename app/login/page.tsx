"use client";

import { useState } from "react";
import Link from "next/link";
import { login } from "@/services/auth.service";
import Button from "../components/Button";
import Input from "../components/Input";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await login(formData);

            localStorage.setItem("token", response.data.token);

            alert(response.message);

            console.log(response);

            router.push("/");

        } catch (error: any) {
            alert(
                error.response?.data?.message ||
                "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-65px)] flex items-center justify-center bg-slate-50/50 px-4">

            <div className="w-full max-w-md bg-white rounded-xl border border-slate-200/60 shadow-xs p-8">

                <h1 className="text-2xl font-bold text-center text-slate-900 mb-1">
                    Login
                </h1>

                <p className="text-slate-500 text-center text-sm mb-6">
                    Welcome Back
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="urstech@gmail.com"
                    />

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="********"
                    />

                    <Button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Loading..." : "Login"}
                    </Button>

                </form>

                <p className="text-center text-slate-600 mt-6 text-sm">
                    Don't have an account?{" "}
                    <Link
                        href="/register"
                        className="text-slate-900 font-semibold underline hover:text-slate-700 transition-colors"
                    >
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}