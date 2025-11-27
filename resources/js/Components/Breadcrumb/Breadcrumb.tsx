import { Home } from "lucide-react";
import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import BreadcrumbItem from "./BreadcrumbItem";
import { BreadcrumbProps } from "./types";

export default function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white border-b border-gray-200 px-4 py-3 sm:px-6 lg:px-8"
            aria-label="Breadcrumb"
        >
            <ol className="flex items-center space-x-2">
                {/* Home Icon */}
                <li>
                    <Link
                        href="/dashboard"
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <Home className="h-4 w-4" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>

                {/* Breadcrumb Items */}
                {items.map((item, index) => (
                    <BreadcrumbItem
                        key={index}
                        item={item}
                        isLast={index === items.length - 1}
                    />
                ))}
            </ol>
        </motion.nav>
    );
}
