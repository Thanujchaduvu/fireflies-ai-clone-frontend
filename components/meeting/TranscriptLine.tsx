type Props = {
  speaker: string;
  time: string;
  text: string;
};

export default function TranscriptLine({
  speaker,
  time,
  text,
}: Props) {
  return (
    <div className="p-4 border-b cursor-pointer hover:bg-gray-50">
      <div className="flex justify-between mb-1">
        <span className="font-semibold">{speaker}</span>
        <span className="text-blue-600">{time}</span>
      </div>

      <p className="text-gray-700">
        {text}
      </p>
    </div>
  );
}