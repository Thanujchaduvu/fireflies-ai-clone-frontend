"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import MainLayout from "@/components/layout/MainLayout";
import { api } from "@/lib/api";

interface Transcript {
  speaker: string;
  time: string;
  text: string;
}

interface ActionItem {
  task: string;
  completed: boolean;
}

interface Meeting {
  id: number;
  title: string;
  date: string;
  duration: string;
  participants: number;
  summary: string;
  key_topics: string;
  transcript: Transcript[];
  action_items: ActionItem[];
}

export default function MeetingPage() {

  const params = useParams();

  const id = params.id;

  const [meeting, setMeeting] = useState<Meeting | null>(null);

  const [search, setSearch] = useState("");

  useEffect(() => {

    api
      .get(`/meetings/${id}`)
      .then((res) => setMeeting(res.data))
      .catch(console.error);

  }, [id]);

  if (!meeting) {

    return (

      <MainLayout>

        <div className="p-12 text-center text-xl">

          Loading...

        </div>

      </MainLayout>

    );

  }

  const filteredTranscript = meeting.transcript.filter(

    (line) =>

      line.text.toLowerCase().includes(search.toLowerCase()) ||

      line.speaker.toLowerCase().includes(search.toLowerCase())

  );

  const topics =
    meeting.key_topics.length > 0
      ? meeting.key_topics.split(",")
      : [];

  return (

    <MainLayout>

      <div className="space-y-8">

        {/* Header */}

        <div className="bg-white rounded-xl shadow p-6">

          <h1 className="text-4xl font-bold">

            {meeting.title}

          </h1>

          <div className="flex gap-6 mt-3 text-gray-500">

            <span>📅 {meeting.date}</span>

            <span>⏱ {meeting.duration}</span>

            <span>👥 {meeting.participants} Participants</span>

          </div>

        </div>

        {/* AI Summary */}

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-4">

            🤖 AI Summary

          </h2>

          <p className="leading-8">

            {meeting.summary}

          </p>

        </div>

        {/* Topics */}

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-4">

            🏷 Key Topics

          </h2>

          <div className="flex flex-wrap gap-3">

            {topics.map((topic, index) => (

              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium"
              >

                {topic.trim()}

              </span>

            ))}

          </div>

        </div>

        {/* Search */}

        <div className="bg-white rounded-xl shadow p-5">

          <input
            placeholder="Search transcript..."
            className="w-full border rounded-lg p-3"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        {/* Transcript */}

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5">

            📝 Transcript

          </h2>

          <div className="space-y-5">

            {filteredTranscript.map((line, index) => (

              <div
                key={index}
                className="border-b pb-4 last:border-none"
              >

                <div className="flex gap-3 mb-2">

                  <span className="font-bold">

                    {line.speaker}

                  </span>

                  <span className="text-gray-500">

                    {line.time}

                  </span>

                </div>

                <p className="leading-7">

                  {line.text}

                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Action Items */}

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5">

            ✅ Action Items

          </h2>

          <div className="space-y-3">

            {meeting.action_items.map((item, index) => (

              <label
                key={index}
                className="flex items-center gap-3"
              >

                <input
                  type="checkbox"
                  checked={item.completed}
                  readOnly
                />

                <span>

                  {item.task}

                </span>

              </label>

            ))}

          </div>

        </div>

      </div>

    </MainLayout>

  );

}