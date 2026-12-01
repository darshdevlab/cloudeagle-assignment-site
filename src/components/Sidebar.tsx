"use client";

import { navTree } from "@/lib/nav-tree";
import NavTree from "./NavTree";
import SidebarProfile from "./SidebarProfile";

export default function Sidebar({ pathname }: { pathname: string }) {
  return (
    <div className="sidebar-col flex min-h-full flex-col bg-surface px-5 pb-6 pt-6 text-ink">
      <SidebarProfile />
      <NavTree nodes={navTree()} pathname={pathname} />
    </div>
  );
}
