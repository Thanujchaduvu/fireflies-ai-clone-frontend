"use client";

import {
  CalendarDays,
  FileAudio,
  Clock3,
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
}

export default function StatsCard({
  title,
  value,
}: StatsCardProps) {

  const getIcon = () => {

    switch (title) {

      case "Meetings":
        return <CalendarDays size={28} />;

      case "Recordings":
        return <FileAudio size={28} />;

      case "Minutes":
        return <Clock3 size={28} />;

      default:
        return <CalendarDays size={28} />;

    }

  };

  const getGradient = () => {

    switch (title) {

      case "Meetings":
        return "from-blue-500 to-cyan-500";

      case "Recordings":
        return "from-purple-500 to-pink-500";

      case "Minutes":
        return "from-emerald-500 to-green-500";

      default:
        return "from-blue-500 to-cyan-500";

    }

  };

  return (

    <div
      className={`bg-gradient-to-r ${getGradient()} text-white rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 p-6`}
    >

      <div className="flex items-center justify-between">

        <div>

          <p className="text-white/80 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {value}
          </h2>

        </div>

        <div className="bg-white/20 p-4 rounded-xl">

          {getIcon()}

        </div>

      </div>

    </div>

  );

}