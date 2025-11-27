import { Link } from "@inertiajs/react";
import { NavbarItemProps } from "./types";

export default function NavbarItem({
    href,
    label,
    active = false,
}: NavbarItemProps) {
    return (
        <Link
            href={href}
            className={`
                px-4 py-2 rounded-md text-sm font-medium transition-colors
                ${
                    active
                        ? "bg-gray-900 text-white"
                        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                }
            `}
        >
            {label}
        </Link>
    );
}
