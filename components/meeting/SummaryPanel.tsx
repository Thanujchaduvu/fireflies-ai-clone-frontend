export default function SummaryPanel() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="font-bold text-xl mb-4">
        AI Summary
      </h2>

      <p className="text-gray-700 mb-6">
        The team discussed the dashboard,
        transcript module and backend APIs.
      </p>

      <h3 className="font-semibold mb-2">
        Action Items
      </h3>

      <ul className="list-disc ml-5 space-y-2">
        <li>Finish Transcript Page</li>
        <li>Build Backend APIs</li>
        <li>Connect SQLite</li>
      </ul>
    </div>
  );
}