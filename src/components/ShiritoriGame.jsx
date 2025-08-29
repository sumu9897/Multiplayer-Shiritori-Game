import { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PlayerCard from "./PlayerCard";
import TimerCard from "./TimerCard";
import WordHistory from "./WordHistory";
import { normalize, lastLetter, LETTERS_RE, validateWithDictionaryAPI } from "../utils/validators";
import GameRules from "./GameRules";

const TURN_TIME = 15; 
const MIN_LENGTH = 4;

export default function ShiritoriGame() {
  const [players, setPlayers] = useState([
    { name: "Player 1", score: 0 },
    { name: "Player 2", score: 0 },
  ]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [wordHistory, setWordHistory] = useState([]);
  const [timer, setTimer] = useState(TURN_TIME);
  const [input, setInput] = useState("");
  const [gameStarted, setGameStarted] = useState(false);
  const timerRef = useRef(null);

  const requiredStart = wordHistory.length
    ? lastLetter(wordHistory[wordHistory.length - 1])
    : null;

  // Timer effect
  useEffect(() => {
    if (!gameStarted) return;

    timerRef.current = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [currentPlayer, gameStarted]);

  useEffect(() => {
    if (timer <= 0 && gameStarted) handleTimeout();
  }, [timer, gameStarted]);

  const handleTimeout = () => {
    clearInterval(timerRef.current);
    toast.error(`${players[currentPlayer].name} ran out of time! -1 point`);
    updateScore(-1);
    switchTurn();
  };

  const switchTurn = () => {
    setCurrentPlayer((prev) => (prev + 1) % players.length);
    setTimer(TURN_TIME);
    setInput("");
  };

  const updateScore = (delta) => {
    setPlayers((prev) =>
      prev.map((p, idx) =>
        idx === currentPlayer ? { ...p, score: p.score + delta } : p
      )
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const word = normalize(input);

    if (word.length < MIN_LENGTH || !LETTERS_RE.test(word)) {
      toast.error(`Invalid word! Use ≥${MIN_LENGTH} letters (A–Z).`);
      updateScore(-1);
      switchTurn();
      return;
    }

    if (wordHistory.includes(word)) {
      toast.warning("Word already used!");
      updateScore(-1);
      switchTurn();
      return;
    }

    if (requiredStart && word[0] !== requiredStart) {
      toast.error(`Word must start with "${requiredStart.toUpperCase()}"`);
      updateScore(-1);
      switchTurn();
      return;
    }

    const isValid = await validateWithDictionaryAPI(word);
    if (!isValid) {
      toast.error("Word not found in dictionary!");
      updateScore(-1);
      switchTurn();
      return;
    }

    // Valid word
    setWordHistory((prev) => [...prev, word]);
    toast.success(`${players[currentPlayer].name} played "${word}"! +1 point`);
    updateScore(1);
    switchTurn();
  };

  const startGame = () => {
    setGameStarted(true);
    setTimer(TURN_TIME);
    toast.info("Game Started!");
  };

  const resetGame = () => {
    clearInterval(timerRef.current);
    setPlayers([
      { name: "Player 1", score: 0 },
      { name: "Player 2", score: 0 },
    ]);
    setCurrentPlayer(0);
    setWordHistory([]);
    setTimer(TURN_TIME);
    setInput("");
    setGameStarted(false);
    toast.info("Game Reset!");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-5 flex flex-col gap-5">
      <h1 className="text-3xl font-bold text-center mt-10 mb-5">Shiritori Game</h1>

      {!gameStarted ? (
        <div className="flex justify-center gap-3">
          <button
            onClick={startGame}
            className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Start Game
          </button>
        </div>
      ) : (
        <>
          <div className="flex gap-5 flex-wrap justify-center">
            {players.map((p, idx) => (
              <PlayerCard key={idx} player={p} isCurrent={idx === currentPlayer} />
            ))}
            <TimerCard
              timer={timer}
              requiredStart={requiredStart}
              hasHistory={wordHistory.length > 0}
            />
          </div>

          <form onSubmit={handleSubmit} className="flex justify-center gap-2 mt-5">
            <input
              type="text"
              className="border rounded px-3 py-2 w-64"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your word..."
            />
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Submit
            </button>
          </form>

          <div className="flex justify-center mt-3">
            <button
              onClick={resetGame}
              className="px-4 py-2 bg-red-400 text-white rounded hover:bg-red-700"
            >
              Reset Game
            </button>
          </div>

          <WordHistory history={wordHistory} />
          <GameRules />
        </>
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
