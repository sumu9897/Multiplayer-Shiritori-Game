
import { lastLetter } from "../utils/validators";

export default function WordHistory({ history }) {
  return (
    <section className="rounded-2xl border bg-white p-5 shadow">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Word History</h2>
        <div className="text-sm text-slate-500">No repeats allowed</div>
      </div>

      {history.length === 0 ? (
        <div className="text-slate-500">No words yet. Be the first!</div>
      ) : (
        <ol className="flex flex-wrap gap-2">
          {history.map((w, idx) => (
            <li
              key={idx}
              className="px-3 py-1 rounded-full border bg-slate-50 text-sm"
              title={`Ends with '${lastLetter(w).toUpperCase()}'`}
            >
              {w}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
