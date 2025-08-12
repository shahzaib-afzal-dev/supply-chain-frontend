"use client"
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type React from "react";
import { useMemo, useState, useEffect } from "react";

const Sidebar = dynamic(() => import("./Sidebar"), { ssr: false });
const Header = dynamic(() => import('@/components/organism/dashboard/Header'), { ssr: false });

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname();
  
  // Memoize the URL computation to avoid recalculating on every render
  const breadcrumb = useMemo(() => {
    const parts = pathname.replaceAll("/", " ").trim().toUpperCase().split(" ");
    return parts.length === 0 || parts.join("") === "DASHBOARD"
      ? "DASHBOARD > OVERVIEW"
      : `${parts[0]} > ${parts[1] || "OVERVIEW"}`;
  }, [pathname]);

  // Detect if it's mobile screen using client-side check
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1280); // xl breakpoint is typically 1280px
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="grid grid-cols-12 bg-slate-50 h-screen overflow-hidden">
      {!isMobile && (
        <div className="xl:col-span-2 hidden xl:block">
          <Sidebar />
        </div>
      )}
      <main className="col-span-12 xl:col-span-10 flex flex-col lg:py-6 px-12 h-full overflow-y-auto">
        <div className="flex-shrink-0">
          <Header />
          <div className="px-2">
            <h4 className="text-blue-900 font-bold text-3xl mt-4">Admin Dashboard</h4>
            <p className="font-semibold">{breadcrumb}</p>
          </div>
        </div>
        {/* Scrollable content area */}
        <div className="flex-grow mt-4">{children}</div>
      </main>
      {/* Mobile sidebar overlay */}
      {isMobile && (
        <div className="xl:hidden">
          <Sidebar />
        </div>
      )}
    </div>
  );
}