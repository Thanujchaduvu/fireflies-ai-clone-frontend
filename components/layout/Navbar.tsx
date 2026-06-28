"use client";

import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Fireflies AI
        </h1>

        <p className="text-sm text-gray-500">
          AI Meeting Workspace
        </p>
      </div>

      <div className="flex items-center gap-5">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search meetings..."
            className="pl-10 pr-4 py-2 w-72 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <button className="relative">

          <Bell
            size={22}
            className="text-gray-600"
          />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>

        </button>

        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold">
          T
        </div>

      </div>

    </header>
  );
}