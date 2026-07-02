"use client";

import { useState } from "react";
import { register } from "@/services/auth.service";
import Button from "../components/Button";
import Input from "../components/Input";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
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

            const response = await register(formData);

            localStorage.setItem("token", response.data.token);

            alert(response.message);

            console.log(response);

            setFormData({
                name: "",
                email: "",
                password: "",
            });

            router.push("/");

        } catch (error: any) {
            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-65px)] flex items-center justify-center bg-slate-50/50 px-4">

            <div className="w-full max-w-md bg-white rounded-xl border border-slate-200/60 shadow-xs p-8">

                <h1 className="text-2xl font-bold text-slate-900 text-center mb-1">
                    Register
                </h1>

                <p className="text-slate-500 text-center text-sm mb-6">
                    Create your account
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <Input
                        label="Name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Vansh Kakkar"
                    />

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
                        {loading ? "Loading..." : "Register"}
                    </Button>

                </form>

                <p className="text-center mt-6 text-slate-600 text-sm">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="text-slate-900 font-semibold underline hover:text-slate-700 transition-colors"
                    >
                        Login
                    </Link>
                </p>

            </div>

        </div>
    );
}