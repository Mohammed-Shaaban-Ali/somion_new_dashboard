import { DashboardHeader } from "@/components/layout/DashboardHeader";
import dynamic from "next/dynamic";

const Sidebar = dynamic(() => import("@/components/layout/Sidebar"));
export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen max-w-screen flex bg-gray-100">
      <section className="hidden lg:block  max-h-screen ">
        <Sidebar />
      </section>
      <section className="flex flex-col flex-1 bg-white m-1 lg:m-2.5 ml-0 rounded-2xl border overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-auto  p-2.5 md:p-4 md:pt-6 ">
          {children}
        </main>
      </section>
    </section>
  );
}
