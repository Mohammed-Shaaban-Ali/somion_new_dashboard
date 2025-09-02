"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SidebarItem, SidebarItems } from "./SidebarItems";
import { ChevronDown, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

const sidebarData = SidebarItems();

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const { IsActiveItem, sidebarItems, IsActiveItemStartsWith } = sidebarData;

  return (
    <>
      <aside className="hidden lg:flex w-64  flex-col gap-2">
        <div className="flex items-center h-12 bg-red-200 w-full justify-center p-4"></div>
        <section className="p-4 flex flex-col gap-2.5 max-h-[calc(100vh-80px)] overflow-y-auto">
          {sidebarItems?.map((item: SidebarItem, index) => (
            <SidebarItemRenderer
              key={index}
              item={item}
              IsActiveItem={IsActiveItem}
              IsActiveItemStartsWith={IsActiveItemStartsWith}
            />
          ))}
        </section>
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-4">
          <div className="flex items-center h-12 bg-red-200 w-full justify-center p-4"></div>

          <section className="flex flex-col gap-2.5">
            {sidebarItems?.map((item: SidebarItem, index) => (
              <SidebarItemRenderer
                key={index}
                item={item}
                IsActiveItem={IsActiveItem}
                IsActiveItemStartsWith={IsActiveItemStartsWith}
                onItemClick={() => setOpen(false)}
              />
            ))}
          </section>
        </SheetContent>
      </Sheet>
    </>
  );
}

// New component to handle the conditional rendering logic
function SidebarItemRenderer({
  item,
  IsActiveItem,
  IsActiveItemStartsWith,
  onItemClick,
}: {
  item: SidebarItem;
  IsActiveItem: (props: { path: string }) => boolean;
  IsActiveItemStartsWith: (props: { path: string }) => boolean;
  onItemClick?: () => void;
}) {
  const isRoot = item.path === "/";
  const isActive = isRoot
    ? IsActiveItem({ path: item.path ?? "" })
    : IsActiveItemStartsWith({ path: item.path ?? "" });

  if (!item.children && item.path) {
    return (
      <Link href={item.path}>
        <Button
          variant={isActive ? "default" : "ghost"}
          className="w-full justify-start gap-2 "
          onClick={onItemClick}
        >
          <item.Icon width={20} height={20} className="h-5 w-5" />
          {item.label}
        </Button>
      </Link>
    );
  }

  return (
    <SidebarItemWithChildren
      IsActiveItem={IsActiveItemStartsWith}
      item={item}
      onItemClick={onItemClick}
    />
  );
}

function SidebarItemWithChildren({
  item,
  IsActiveItem,
  onItemClick,
}: {
  item: SidebarItem;
  IsActiveItem: (props: { path: string }) => boolean;
  onItemClick?: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const children = item.children ?? [];
  const isActive = children.some((child) => IsActiveItem({ path: child.href }));

  useEffect(() => {
    if (isActive) {
      setIsOpen(true);
    }
  }, [isActive]);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
      <CollapsibleTrigger className="text-16" asChild>
        <Button
          variant={isActive ? "default" : "ghost"}
          className={cn("w-full justify-between transition-all duration-300")}
        >
          <item.Icon width={20} height={20} className="h-5 w-5" />
          {item.label}
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-300 ml-auto",
              isOpen && "transform rotate-180"
            )}
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="animate-collapsible-down">
        <div className="flex flex-col gap-2 mt-2 px-2">
          {children.map((child, index) => (
            <Link href={child.href} key={index}>
              <Button
                variant={
                  IsActiveItem({ path: child.href }) ? "activeGhost" : "ghost"
                }
                className="w-full h-10 justify-start text-gray-500 !rounded-md"
                onClick={onItemClick}
              >
                <span>{child.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default Sidebar;
