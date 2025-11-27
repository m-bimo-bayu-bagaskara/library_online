import { Link, usePage } from "@inertiajs/react";
import { NavbarProps } from "./types";
import NavbarItem from "./NavbarItem";
import { BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";
import { PageProps } from "@/types";

export default function Navbar({ transparent = false }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { props, url } = usePage<PageProps>();
    const { auth } = props;
    const user = auth.user;

    return (
        <nav
            className={`${
                transparent ? "bg-transparent" : "bg-white shadow-md"
            }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <BookOpen className="h-8 w-8 text-blue-600" />
                            <span className="text-xl font-bold text-gray-900">
                                Library Online
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="flex items-center space-x-4">
                            <NavbarItem href="/" label="Home" />
                            <NavbarItem href="/catalog" label="Catalog" />
                            <NavbarItem href="/about" label="About" />
                            <NavbarItem href="/contact" label="Contact" />
                        </div>
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <Link
                                href={route("dashboard")}
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route("login")}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                                >
                                    Login
                                </Link>
                                <Link
                                    href={route("register")}
                                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
                        >
                            {isOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="space-y-1 px-2 pb-3 pt-2">
                        <NavbarItem href="/" label="Home" />
                        <NavbarItem href="/books" label="Books" />
                        <NavbarItem href="/about" label="About" />
                        <NavbarItem href="/contact" label="Contact" />
                        <div className="border-t border-gray-200 pt-2 mt-2">
                            <Link
                                href="/login"
                                className="block px-4 py-2 text-sm font-medium text-gray-700"
                            >
                                Login
                            </Link>
                            <Link
                                href="/register"
                                className="block px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md mt-2"
                            >
                                Register
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
