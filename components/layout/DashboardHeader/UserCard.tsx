"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppDispatch } from "@/redux/app/hooks";
import { useLogoutUserMutation } from "@/redux/features/auth/authApi";
import { logoutUser } from "@/redux/features/auth/authSlice";
import { useGetProfileQuery } from "@/redux/features/profile/profileApi";

import { ChevronDown, Loader, LogOut, UserPen } from "lucide-react";
import { useRouter } from "next/navigation";

export function UserCard() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { data, isLoading } = useGetProfileQuery();
  const [logout, { isLoading: isLogoutLoading }] = useLogoutUserMutation();

  const handleLogout = async () => {
    await logout().unwrap();
    dispatch(logoutUser());
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-1 border border-gray-200 rounded-lg !p-1 cursor-pointer hover:bg-gray-50 transition-all duration-300 !px-2 mr-1.5">
          {!isLoading ? (
            <>
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={data?.data?.avatar}
                  alt={data?.data?.firstName + " " + data?.data?.lastName}
                />
                <AvatarFallback className="bg-primary/20">
                  {data?.data?.firstName?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="sm:flex flex-col -gap-1 items-start hidden">
                <span className="text-14 line-clamp-1">
                  {data?.data?.firstName + " " + data?.data?.lastName}
                </span>
                <span className="text-12 text-black/60 line-clamp-1">
                  {data?.data?.email}
                </span>
              </div>
            </>
          ) : (
            <div className="w-full flex items-center gap-1">
              <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
              <div className="flex flex-col gap-1 items-start">
                <div className="w-32 h-2 rounded-full bg-gray-200 animate-pulse"></div>
                <div className="w-32 h-2 rounded-full bg-gray-200 animate-pulse"></div>
              </div>
            </div>
          )}
          <ChevronDown className="h-4 w-4 ms-2 md:ms-4" />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className=" md:w-48">
        <DropdownMenuItem
          onClick={() => router.push("/profile")}
          className="hover:bg-gray-100 cursor-pointer transition-all duration-300"
        >
          <UserPen className="mr-2 h-4 w-4" />
          Profile
        </DropdownMenuItem>
        <div className="h-px w-full bg-gray-200 my-1 px-2"></div>
        <DropdownMenuItem
          onClick={handleLogout}
          disabled={isLogoutLoading}
          className="hover:!bg-red-50 cursor-pointer transition-all duration-300"
        >
          {isLogoutLoading ? (
            <Loader className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <LogOut className="mr-2 h-4 w-4" />
          )}
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
