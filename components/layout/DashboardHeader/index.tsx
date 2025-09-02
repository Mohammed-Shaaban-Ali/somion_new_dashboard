"use client";

import { Sidebar } from "../Sidebar";
import { UserCard } from "./UserCard";

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between gap-4 h-[60px]  border-b border-gray-200">
      <div className="flex items-center gap-2 w-full ">
        <div className="lg:hidden">
          <Sidebar />
        </div>
      </div>{" "}
      <UserCard />
    </header>
  );
}
