"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import MainLayout from "@/components/layout/MainLayout";

export default function CreateMeeting() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [participants, setParticipants] = useState(1);
  const [summary, setSummary] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post("/meetings", {
        title,
        date,
        duration,
        participants,
        summary,
      });

      alert("Meeting created successfully!");

      router.push("/");
      router.refresh();

    } catch (error) {
      console.error(error);
      alert("Failed to create meeting.");
    }
  };

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto bg-white shadow rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          Create Meeting
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label className="block mb-2 font-medium">
              Meeting Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Date
            </label>

            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="June 28, 2026"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Duration
            </label>

            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="45 mins"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Participants
            </label>

            <input
              type="number"
              value={participants}
              onChange={(e) =>
                setParticipants(Number(e.target.value))
              }
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Summary
            </label>

            <textarea
              rows={5}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Save Meeting
            </button>

            <button
              type="button"
              onClick={() => router.push("/")}
              className="bg-gray-300 px-6 py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}