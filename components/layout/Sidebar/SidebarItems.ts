"use client";
import { usePathname } from "next/navigation";

import { Home, ClipboardList } from "lucide-react";

export type SidebarItem = {
  label: string;
  Icon: React.ElementType;
  path?: string;
  children?: {
    label: string;
    href: string;
  }[];
};

export const SidebarItems = () => {
  const sidebarItems: SidebarItem[] = [
    {
      label: "Home",
      Icon: Home,
      path: "/",
    },
    {
      label: "Task Management",
      Icon: ClipboardList,
      path: "/tasks",
    },
  ];

  const IsActiveItem = ({ path }: { path: string }) => {
    const pathname = usePathname();
    // return stripLocalePrefix(pathname) == path;
    return pathname == path;
  };

  const IsActiveItemStartsWith = ({ path }: { path: string }) => {
    const pathname = usePathname();
    // return stripLocalePrefix(pathname).startsWith(path);
    return pathname.startsWith(path);
  };

  return { sidebarItems, IsActiveItem, IsActiveItemStartsWith };
};

function stripLocalePrefix(pathname: string): string {
  if (
    ["de", "en", "fr", "it"].some((locale) =>
      pathname.startsWith(`/${locale}/`)
    )
  ) {
    const parts = pathname.split("/").slice(2);
    return parts.length ? `/${parts.join("/")}` : "/";
  }
  return "/";
}
