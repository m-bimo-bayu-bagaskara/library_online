import { usePage, Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    Bell,
    Search,
    Settings,
    User,
    LogOut,
    ChevronDown,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { PageProps } from "@/types";
import { HeaderProps } from "./types";

export default function Header({ onMenuClick }: HeaderProps) {
    const { props, url } = usePage<PageProps>();
    const { auth } = props;
    const user = auth.user;

    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const profileMenuRef = useRef<HTMLDivElement>(null);
    const notificationRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                profileMenuRef.current &&
                !profileMenuRef.current.contains(event.target as Node)
            ) {
                setShowProfileMenu(false);
            }
            if (
                notificationRef.current &&
                !notificationRef.current.contains(event.target as Node)
            ) {
                setShowNotifications(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Mock notifications (replace with real data)
    const notifications = [
        {
            id: 1,
            title: "New Book Added",
            message: "The Great Gatsby has been added to the library",
            time: "5 min ago",
            read: false,
            type: "info" as const,
        },
        {
            id: 2,
            title: "Loan Due Soon",
            message: "Your loan is due in 2 days",
            time: "1 hour ago",
            read: false,
            type: "warning" as const,
        },
        {
            id: 3,
            title: "Book Returned",
            message: "Your book has been successfully returned",
            time: "2 hours ago",
            read: true,
            type: "success" as const,
        },
    ];

    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
            <div className="px-4 py-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Left Section */}
                    <div className="flex items-center space-x-4">
                        {/* Mobile Menu Button */}
                        <button
                            onClick={onMenuClick}
                            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                            <Menu className="h-6 w-6" />
                        </button>

                        {/* Search Bar */}
                        <div className="hidden md:block">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Search className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Search..."
                                    className="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center space-x-4">
                        {/* Search Icon for Mobile */}
                        <button className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                            <Search className="h-5 w-5" />
                        </button>

                        {/* Notifications */}
                        <div className="relative" ref={notificationRef}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() =>
                                    setShowNotifications(!showNotifications)
                                }
                                className="relative p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                                <Bell className="h-5 w-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                                        {unreadCount}
                                    </span>
                                )}
                            </motion.button>

                            {/* Notifications Dropdown */}
                            <AnimatePresence>
                                {showNotifications && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden"
                                    >
                                        <div className="p-4 border-b border-gray-200">
                                            <h3 className="text-sm font-semibold text-gray-900">
                                                Notifications
                                            </h3>
                                        </div>
                                        <div className="max-h-96 overflow-y-auto">
                                            {notifications.length > 0 ? (
                                                notifications.map(
                                                    (notification) => (
                                                        <div
                                                            key={
                                                                notification.id
                                                            }
                                                            className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                                                                !notification.read
                                                                    ? "bg-blue-50"
                                                                    : ""
                                                            }`}
                                                        >
                                                            <div className="flex items-start space-x-3">
                                                                <div
                                                                    className={`flex-shrink-0 h-2 w-2 mt-2 rounded-full ${
                                                                        notification.type ===
                                                                        "info"
                                                                            ? "bg-blue-500"
                                                                            : notification.type ===
                                                                              "warning"
                                                                            ? "bg-yellow-500"
                                                                            : notification.type ===
                                                                              "success"
                                                                            ? "bg-green-500"
                                                                            : "bg-red-500"
                                                                    }`}
                                                                />
                                                                <div className="flex-1 min-w-0">
                                                                    <p className="text-sm font-medium text-gray-900">
                                                                        {
                                                                            notification.title
                                                                        }
                                                                    </p>
                                                                    <p className="text-sm text-gray-500 mt-1">
                                                                        {
                                                                            notification.message
                                                                        }
                                                                    </p>
                                                                    <p className="text-xs text-gray-400 mt-1">
                                                                        {
                                                                            notification.time
                                                                        }
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )
                                                )
                                            ) : (
                                                <div className="p-8 text-center">
                                                    <Bell className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                                    <p className="text-sm text-gray-500">
                                                        No notifications
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-3 bg-gray-50 text-center">
                                            <Link
                                                href="/dashboard/notifications"
                                                className="text-sm font-medium text-blue-600 hover:text-blue-500"
                                            >
                                                View all notifications
                                            </Link>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Profile Dropdown */}
                        <div className="relative" ref={profileMenuRef}>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() =>
                                    setShowProfileMenu(!showProfileMenu)
                                }
                                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="h-8 w-8 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                                        <span className="text-white font-medium text-sm">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                )}
                                <div className="hidden md:block text-left">
                                    <p className="text-sm font-medium text-gray-900">
                                        {user.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {user.role === "admin"
                                            ? "Admin"
                                            : "Customer"}
                                    </p>
                                </div>
                                <ChevronDown className="hidden md:block h-4 w-4 text-gray-400" />
                            </motion.button>

                            {/* Profile Dropdown Menu */}
                            <AnimatePresence>
                                {showProfileMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden"
                                    >
                                        <div className="p-3 border-b border-gray-200">
                                            <p className="text-sm font-medium text-gray-900">
                                                {user.name}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {user.email}
                                            </p>
                                        </div>
                                        <div className="py-2">
                                            <Link
                                                href={route("profile.edit")}
                                                className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                            >
                                                <User className="h-4 w-4" />
                                                <span>Profile</span>
                                            </Link>
                                            <Link
                                                href="/dashboard/settings"
                                                className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                            >
                                                <Settings className="h-4 w-4" />
                                                <span>Settings</span>
                                            </Link>
                                        </div>
                                        <div className="border-t border-gray-200">
                                            <Link
                                                href={route("logout")}
                                                method="post"
                                                as="button"
                                                className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                            >
                                                <LogOut className="h-4 w-4" />
                                                <span>Logout</span>
                                            </Link>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
