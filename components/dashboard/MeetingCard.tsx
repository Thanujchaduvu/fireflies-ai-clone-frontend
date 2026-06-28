"use client";

import Link from "next/link";
import { api } from "@/lib/api";
import {
  Calendar,
  Clock,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

interface MeetingCardProps {
  id: number;
  title: string;
  date: string;
  duration: string;
}

export default function MeetingCard({
  id,
  title,
  date,
  duration,
}: MeetingCardProps) {
  const handleDelete = async () => {
    const confirmDelete = confirm(
      "Delete this meeting?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/meetings/${id}`);

      alert("Meeting deleted successfully");

      window.location.reload();
    } catch (err) {
      console.error(err);

      alert("Failed to delete meeting.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">

      {/* Header */}
      <div className="flex items-start justify-between">

        <div>

          <h3 className="text-xl font-bold text-gray-800">
            {title}
          </h3>

          <div className="flex items-center gap-5 mt-3 text-gray-500 text-sm">

            <div className="flex items-center gap-2">
              <Calendar size={16} />
              {date}
            </div>

            <div className="flex items-center gap-2">
              <Clock size={16} />
              {duration}
            </div>

          </div>

        </div>

        <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
          AI Meeting
        </span>

      </div>

      {/* Buttons */}

      <div className="flex gap-3 mt-8">

        <Link
          href={`/meeting/${id}`}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          <Eye size={16} />
          View
        </Link>

        <Link
          href={`/edit-meeting/${id}`}
          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
        >
          <Pencil size={16} />
          Edit
        </Link>

        <button
          onClick={handleDelete}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
        >
          <Trash2 size={16} />
          Delete
        </button>

      </div>

    </div>
  );
}