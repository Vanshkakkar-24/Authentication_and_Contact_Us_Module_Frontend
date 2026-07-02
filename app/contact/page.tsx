"use client";

import { useState, useEffect } from "react";
import { submitContact } from "@/services/contact.service";
import Button from "../components/Button";
import Input from "../components/Input";
import { useRouter } from "next/navigation";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            router.push("/login");
        }
    }, [router]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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

        if (!localStorage.getItem("token")) {
            router.push("/login");
            return;
        }

        try {
            setLoading(true);

            const response = await submitContact(formData);

            alert(response.message);

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });

            router.push("/");

        } catch (error: any) {

            alert(
                error.response?.data?.message ||
                "Failed to submit contact form."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-65px)] flex items-center justify-center bg-slate-50/50 px-4">

            <div className="w-full max-w-lg bg-white rounded-xl border border-slate-200/60 shadow-xs p-8">

                <h1 className="text-2xl font-bold text-slate-900 text-center mb-1">
                    Contact Us
                </h1>

                <p className="text-slate-500 text-center text-sm mb-6">
                    We'd love to hear from you.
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
                        label="Subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                    />

                    <Input
                        label="Message"
                        type="text"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message..."
                    />

                    <Button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Loading..." : "Submit"}
                    </Button>

                </form>

            </div>

        </div>
    );
}