import {
    LayoutDashboard,
    BookOpen,
    Users,
    ClipboardList,
    History,
    UserCircle,
    BookCopy,
} from "lucide-react";
import { MenuSection } from "./types";

export const menuSections: MenuSection[] = [
    {
        title: "Main",
        items: [
            {
                label: "Dashboard",
                href: route("dashboard"),
                icon: LayoutDashboard,
                roles: ["admin", "customer"],
            },
        ],
        roles: ["admin", "customer"],
    },
    {
        title: "Master Data",
        items: [
            {
                label: "Data Buku",
                href: route("books.index"),
                icon: BookOpen,
                roles: ["admin"],
            },
            {
                label: "Data Pelanggan",
                href: route("customers.index"),
                icon: Users,
                roles: ["admin"],
            },
        ],
        roles: ["admin"],
    },
    {
        title: "Sirkulasi",
        items: [
            {
                label: "Pengajuan Pinjaman",
                href: route("loan-applications.index"),
                icon: ClipboardList,
                roles: ["admin"],
            },
            {
                label: "Data Peminjaman",
                href: route("book-loans.index"),
                icon: History,
                roles: ["admin"],
            },
        ],
        roles: ["admin"],
    },
    {
        title: "Perpustakaan Saya",
        items: [
            {
                label: "Pinjaman Saya",
                href: route("book-loans.index"),
                icon: BookCopy,
                roles: ["customer"],
            },
            {
                label: "Pengajuan Saya",
                href: route("loan-applications.index"),
                icon: ClipboardList,
                roles: ["customer"],
            },
        ],
        roles: ["customer"],
    },
    {
        title: "Pengaturan",
        items: [
            {
                label: "Profile Akun",
                href: route("profile.index"),
                icon: UserCircle,
                roles: ["admin", "customer"],
            },
        ],
        roles: ["admin", "customer"],
    },
];
