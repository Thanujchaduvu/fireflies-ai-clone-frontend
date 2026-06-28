"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import { api } from "@/lib/api";

export default function UploadMeeting() {

  const router = useRouter();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [participants, setParticipants] = useState(1);

  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const handleUpload = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!file) {
      alert("Please choose a transcript file.");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("date", date);
    formData.append("duration", duration);
    formData.append(
      "participants",
      participants.toString()
    );

    formData.append("file", file);

    try {

      setLoading(true);

      await api.post(
        "/upload-meeting",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert("Meeting uploaded successfully!");

      router.push("/");

      router.refresh();

    } catch (err) {

      console.error(err);

      alert("Upload failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <MainLayout>

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-bold mb-2">
          Upload Meeting
        </h1>

        <p className="text-gray-500 mb-8">
          Upload a transcript and create a meeting.
        </p>

        <form
          onSubmit={handleUpload}
          className="space-y-6"
        >

          <div>

            <label className="block mb-2">
              Meeting Title
            </label>

            <input
              className="w-full border rounded-lg p-3"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              required
            />

          </div>

          <div>

            <label className="block mb-2">
              Meeting Date
            </label>

            <input
              className="w-full border rounded-lg p-3"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
              required
            />

          </div>

          <div>

            <label className="block mb-2">
              Duration
            </label>

            <input
              className="w-full border rounded-lg p-3"
              value={duration}
              onChange={(e) =>
                setDuration(e.target.value)
              }
              required
            />

          </div>

          <div>

            <label className="block mb-2">
              Participants
            </label>

            <input
              type="number"
              className="w-full border rounded-lg p-3"
              value={participants}
              onChange={(e) =>
                setParticipants(
                  Number(e.target.value)
                )
              }
            />

          </div>

          <div>

            <label className="block mb-2">
              Transcript File (.txt)
            </label>

            <input
              type="file"
              accept=".txt"
              onChange={(e) =>
                setFile(
                  e.target.files?.[0] || null
                )
              }
              className="w-full border rounded-lg p-3"
            />

          </div>

          <button
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-lg py-3"
          >
            {loading
              ? "Uploading..."
              : "Upload Meeting"}
          </button>

        </form>

      </div>

    </MainLayout>

  );

}