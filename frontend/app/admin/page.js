import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata = {
  title: "Owner Console",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminPage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-[1440px] mx-auto">
          <AdminDashboardClient />
        </div>
      </main>
      <Footer />
    </div>
  );
}
