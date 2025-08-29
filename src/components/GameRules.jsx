

export default function GameRules() {
  return (
    <section className="rounded-2xl border bg-white p-5 shadow text-sm text-slate-600">
      <details>
        <summary className="cursor-pointer select-none font-medium text-slate-800">
          Game Rules & Scoring
        </summary>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Two players alternate turns on the same screen.</li>
          <li>First move can be any valid English word with at least <strong>4</strong> letters.</li>
          <li>Next words must start with the last letter of the previous accepted word.</li>
          <li>Words cannot be repeated. Alphabetic characters only.</li>
          <li><strong>+1</strong> point for each valid word; <strong>-1</strong> for invalid entries or timeout.</li>
        </ul>
      </details>
    </section>
  );
}
