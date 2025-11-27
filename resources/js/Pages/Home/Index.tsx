import GuestLayout from "@/Layouts/GuestLayout";
import Hero from "./Partials/Hero";

export default function Home() {
    return (
        <GuestLayout>
            <div className="-mt-12 -mx-4 sm:-mx-6 lg:-mx-8">
                <Hero />
            </div>
        </GuestLayout>
    );
}
