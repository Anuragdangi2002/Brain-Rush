export default function Result({ playerName, score, total, onHome, onLeaderboard }) {
    return (
        <div className="flex items-center justify-center  p-4">
            <div className="bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md border border-yellow-400/20 text-center">

                <h2 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-4">
                    🎯 Quiz Result
                </h2>

                <p className="text-lg mb-2">
                    {playerName}, you scored{" "}
                    <span className="text-yellow-400 font-semibold">{score}</span> out of{" "}
                    <span className="text-yellow-400 font-semibold">{total}</span>.
                </p>

                <p className="text-gray-300 mb-6">
                    {score === total
                        ? "🏅 Perfect Score! You nailed it!"
                        : score > total / 2
                            ? "👏 Good job! Keep practicing!"
                            : "💪 Don’t worry, try again — you’ll get better!"}
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
                    <button
                        onClick={onHome}
                        className="cursor-pointer w-full sm:w-1/2 bg-yellow-400 hover:bg-yellow-500 text-[#1a1a2e] font-semibold py-2 rounded-md transition"
                    >
                        🔁 Play Again
                    </button>

                    <button
                        onClick={onLeaderboard}
                        className="cursor-pointer w-full sm:w-1/2 bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#1a1a2e] font-semibold py-2 rounded-md transition"
                    >
                        🏆Leaderboard
                    </button>
                </div>
            </div>
        </div>
    );
}
