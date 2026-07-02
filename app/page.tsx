import Link from "next/link";

export default function HomePage() {
    return (
        <main className="min-h-[90vh] flex items-center justify-center bg-gray-100">

            <div className="bg-white p-10 rounded-lg shadow-lg text-center">

                <h1 className="text-4xl text-black font-bold mb-4">
                    Welcome
                </h1>

                <p className="text-gray-600 mb-8">
                    Authentication & Contact Form Demo
                </p>

                <div className="flex gap-4 justify-center">

                    <Link
                        href="/register"
                        className="bg-blue-600 text-white px-5 py-2 rounded"
                    >
                        Register
                    </Link>

                    <Link
                        href="/login"
                        className="bg-green-600 text-white px-5 py-2 rounded"
                    >
                        Login
                    </Link>

                    <Link
                        href="/contact"
                        className="bg-gray-700 text-white px-5 py-2 rounded"
                    >
                        Contact
                    </Link>

                </div>

            </div>

        </main>
    );
}