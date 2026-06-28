"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { api } from "@/lib/api";
import MainLayout from "@/components/layout/MainLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import MeetingCard from "@/components/dashboard/MeetingCard";

interface Meeting {
  id: number;
  title: string;
  date: string;
  duration: string;
  participants: number;
}

export default function Home() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      const res = await api.get("/meetings");
      setMeetings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredMeetings = useMemo(() => {
    let data = meetings.filter((meeting) => {
      const q = search.toLowerCase();

      return (
        meeting.title.toLowerCase().includes(q) ||
        meeting.date.toLowerCase().includes(q) ||
        meeting.participants.toString().includes(q)
      );
    });

    switch (sortBy) {
      case "title":
        data.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "oldest":
        data.sort((a, b) => a.id - b.id);
        break;

      default:
        data.sort((a, b) => b.id - a.id);
    }

    return data;
  }, [meetings, search, sortBy]);

  return (
    <MainLayout>
      <div className="space-y-8">

        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              Dashboard
            </h1>

            <p className="text-gray-500">
              Welcome to your Fireflies Workspace
            </p>
          </div>

          <div className="flex gap-3">

            <Link
              href="/create-meeting"
              className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
            >
              + New Meeting
            </Link>

            <Link
              href="/upload-meeting"
              className="rounded-lg bg-green-600 px-5 py-3 text-white hover:bg-green-700"
            >
              📄 Upload Transcript
            </Link>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <StatsCard
            title="Meetings"
            value={meetings.length}
          />

          <StatsCard
            title="Recordings"
            value={34}
          />

          <StatsCard
            title="Minutes"
            value={1280}
          />

        </div>

        <div className="bg-white rounded-xl shadow p-5 flex flex-col md:flex-row gap-4">

          <input
            placeholder="Search meetings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border rounded-lg p-3"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-lg p-3"
          >

            <option value="newest">
              Newest
            </option>

            <option value="oldest">
              Oldest
            </option>

            <option value="title">
              Title A-Z
            </option>

          </select>

        </div>

        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Recent Meetings
          </h2>

          {filteredMeetings.length === 0 ? (

            <div className="bg-white shadow rounded-xl p-10 text-center">
              No meetings found.
            </div>

          ) : (

            <div className="grid gap-4">

              {filteredMeetings.map((meeting) => (

                <MeetingCard
                  key={meeting.id}
                  id={meeting.id}
                  title={meeting.title}
                  date={meeting.date}
                  duration={meeting.duration}
                />

              ))}

            </div>

          )}

        </div>

      </div>
    </MainLayout>
  );
}