import { Link } from "@inertiajs/react";
import { ChevronRight } from "lucide-react";
import { BreadcrumbItemProps } from "./types";

export default function BreadcrumbItem({ item, isLast }: BreadcrumbItemProps) {
    return (
        <li className="flex items-center">
            {item.href && !isLast ? (
                <Link
                    href={item.href}
                    className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
                >
                    {item.label}
                </Link>
            ) : (
                <span
                    className={`text-sm font-medium ${
                        isLast ? "text-gray-900" : "text-gray-500"
                    }`}
                >
                    {item.label}
                </span>
            )}
            {!isLast && (
                <ChevronRight className="h-4 w-4 text-gray-400 mx-2 flex-shrink-0" />
            )}
        </li>
    );
}
