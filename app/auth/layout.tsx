import { AuthSlider } from "@/components/auth/shared/AuthSlider";

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main
      className="
        min-h-screen p-3 overflow-hidden
        grid grid-cols-1 gap-10 lg:grid-cols-7
      "
    >
      {/* form - will appear first on small screens */}
      <section className="order-1 lg:order-2 lg:col-span-3 md:p-10">
        <div className="w-full max-w-[180px] h-[60px] bg-gray-300 text-gray-500 flex items-center justify-center font-bold text-2xl rounded-md">
          Logo
        </div>
        {children}
      </section>

      {/* slider - will appear after form on small screens */}

      <AuthSlider />
    </main>
  );
}
