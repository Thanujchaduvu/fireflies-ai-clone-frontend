"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import { api } from "@/lib/api";

export default function EditMeeting() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [participants, setParticipants] = useState(1);
  const [summary, setSummary] = useState("");

  useEffect(() => {
    loadMeeting();
  }, []);

  const loadMeeting = async () => {
    try {
      const res = await api.get(`/meetings/${id}`);

      setTitle(res.data.title);
      setDate(res.data.date);
      setDuration(res.data.duration);
      setParticipants(res.data.participants);
      setSummary(res.data.summary);

      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      await api.put(`/meetings/${id}`, {
        title,
        date,
        duration,
        participants,
        summary,
      });

      alert("Meeting updated successfully");

      router.push("/");

    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="p-10">
          Loading...
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <div className="max-w-3xl mx-auto bg-white shadow rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          Edit Meeting
        </h1>

        <form
          onSubmit={handleUpdate}
          className="space-y-6"
        >

          <div>

            <label className="block mb-2 font-medium">
              Title
            </label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Date
            </label>

            <input
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Duration
            </label>

            <input
              value={duration}
              onChange={(e) =>
                setDuration(e.target.value)
              }
              className="w-full border rounded-lg p-3"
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
                setParticipants(
                  Number(e.target.value)
                )
              }
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Summary
            </label>

            <textarea
              rows={5}
              value={summary}
              onChange={(e) =>
                setSummary(e.target.value)
              }
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div className="flex gap-4">

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Update Meeting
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