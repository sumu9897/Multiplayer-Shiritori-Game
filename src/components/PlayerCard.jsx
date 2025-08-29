export default function PlayerCard({ player, isCurrent }) {
  return (
    <div
      className={`rounded-2xl border bg-white p-4 shadow flex flex-col ${
        isCurrent ? "ring-2 ring-green-500" : ""
      }`}
    >
      <div className="flex items-center gap-3 justify-between">
        <span className="text-lg font-semibold">{player.name}</span>
        {isCurrent && (
          <span className="text-xs px-2 py-1 rounded-full bg-orange-400 text-white">
            Your turn
          </span>
        )}
      </div>
      <div className="mt-3 text-4xl font-bold">{player.score}</div>
    </div>
  );
}
