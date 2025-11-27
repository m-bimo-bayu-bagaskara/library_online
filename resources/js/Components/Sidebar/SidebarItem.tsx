import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import { SidebarItemProps } from "./types";

export default function SidebarItem({ item, onClick }: SidebarItemProps) {
    const Icon = item.icon;

    return (
        <Link href={item.href} onClick={onClick}>
            <motion.div
                whileHover={{ x: 4 }}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    item.active
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                }`}
            >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-medium">{item.label}</span>
            </motion.div>
        </Link>
    );
}
