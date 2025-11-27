import { LucideIcon } from "lucide-react";

export interface MenuItem {
    label: string;
    href: string;
    icon: LucideIcon;
    active?: boolean;
    roles?: ("admin" | "customer")[];
}

export interface MenuSection {
    title: string;
    items: MenuItem[];
    roles?: ("admin" | "customer")[];
}

export interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface SidebarItemProps {
    item: MenuItem;
    onClick?: () => void;
}
