export interface FooterLinkProps {
    href: string;
    label: string;
}

export interface FooterSectionProps {
    title: string;
    links: FooterLinkProps[];
}

export interface FooterProps {
    className?: string;
}
