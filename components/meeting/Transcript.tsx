import SearchTranscript from "./SearchTranscript";
import TranscriptLine from "./TranscriptLine";

const transcript = [
  {
    speaker: "John",
    time: "00:05",
    text: "Welcome everyone to today's sprint meeting.",
  },
  {
    speaker: "Alice",
    time: "00:18",
    text: "The dashboard UI has been completed.",
  },
  {
    speaker: "John",
    time: "00:35",
    text: "Let's finish the transcript module next.",
  },
  {
    speaker: "Sarah",
    time: "01:12",
    text: "I'll connect the frontend with the backend API.",
  },
  {
    speaker: "Mike",
    time: "02:05",
    text: "We also need SQLite integration for meeting data.",
  },
];

export default function Transcript() {
  return (
    <div className="bg-white rounded-xl shadow">
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold">Transcript</h2>
      </div>

      {/* Search */}
      <div className="p-4">
        <SearchTranscript />
      </div>

      {/* Transcript */}
      <div className="max-h-125 overflow-y-auto">
        {transcript.map((item, index) => (
          <TranscriptLine
            key={index}
            speaker={item.speaker}
            time={item.time}
            text={item.text}
          />
        ))}
      </div>
    </div>
  );
}