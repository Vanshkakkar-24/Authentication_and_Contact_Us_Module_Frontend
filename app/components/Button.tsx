import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

export default function Button({
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            className="w-full bg-slate-900 text-white py-2.5 px-4 rounded-md hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20 active:bg-slate-950 transition-colors disabled:opacity-50 text-sm font-medium cursor-pointer"
        >
            {children}
        </button>
    );
}