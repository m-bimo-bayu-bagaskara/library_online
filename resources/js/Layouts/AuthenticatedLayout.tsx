import { PropsWithChildren, ReactNode, useState } from "react";
import { Sidebar } from "@/Components/Sidebar";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { BreadcrumbItem } from "@/Components/Breadcrumb/types";

export default function Authenticated({
    children,
    breadcrumbs,
}: PropsWithChildren<{
    header?: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}>) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <Sidebar
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Header */}
                    <Header onMenuClick={() => setSidebarOpen(true)} />

                    {/* Breadcrumb */}
                    {breadcrumbs && breadcrumbs.length > 0 && (
                        <Breadcrumb items={breadcrumbs} />
                    )}

                    {/* Main Content */}
                    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
