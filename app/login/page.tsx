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
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">

                <h1 className="text-3xl font-bold text-center text-black mb-2">
                    Login
                </h1>

                <p className="text-gray-500 text-center mb-6">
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

                <p className="text-center text-black mt-6 text-sm">
                    Don't have an account?{" "}
                    <Link
                        href="/register"
                        className="text-blue-600 font-semibold"
                    >
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}