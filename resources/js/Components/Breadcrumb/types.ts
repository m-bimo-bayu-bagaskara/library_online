export interface BreadcrumbItem {
    label: string;
    href?: string;
    active?: boolean;
}

export interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export interface BreadcrumbItemProps {
    item: BreadcrumbItem;
    isLast: boolean;
}
