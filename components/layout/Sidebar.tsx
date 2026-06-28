"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Upload,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    {
      name: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
    },
    {
      name: "New Meeting",
      href: "/create-meeting",
      icon: PlusCircle,
    },
    {
      name: "Upload Transcript",
      href: "/upload-meeting",
      icon: Upload,
    },
  ];

  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col">

      {/* Logo */}
      <div className="h-20 flex items-center justify-center border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold">
            Fireflies AI
          </h1>
          <p className="text-xs text-slate-400 text-center">
            Meeting Assistant
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                pathname === link.href
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 p-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center font-bold">
            T
          </div>

          <div>
            <p className="font-semibold">
              Thanuj
            </p>

            <p className="text-xs text-slate-400">
              Full Stack Developer
            </p>
          </div>
        </div>
      </div>

    </aside>
  );
}