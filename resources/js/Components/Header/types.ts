export interface HeaderProps {
    onMenuClick: () => void;
}

export interface NotificationItem {
    id: number;
    title: string;
    message: string;
    time: string;
    read: boolean;
    type: "info" | "warning" | "success" | "error";
}
