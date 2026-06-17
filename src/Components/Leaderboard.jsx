export default function Leaderboard({ scores, onClear, onBack }) {
    const sorted = [...scores].sort((a, b) => b.score - a.score).slice(0, 5);

    return (
        <div className="text-yellow-100">
            <h2 className="text-3xl font-semibold mb-6 text-center text-yellow-400 tracking-wide">
                🏆 Top Players
            </h2>

            {sorted.length === 0 ? (
                <p className="text-center text-yellow-300">No scores yet! Play a quiz first 🎮</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border border-yellow-500/40 rounded-lg overflow-hidden text-sm sm:text-base">
                        <thead className="bg-gradient-to-r from-yellow-700 to-yellow-800 text-yellow-100 uppercase text-sm">
                            <tr>
                                <th className="py-3 px-2 sm:px-4 text-left">Rank</th>
                                <th className="py-3 px-2 sm:px-4 text-left">Name</th>
                                <th className="py-3 px-2 sm:px-4 text-left">Score</th>
                                <th className="py-3 px-2 sm:px-4 text-left">Topic</th>
                                <th className="py-3 px-2 sm:px-4 text-left">Difficulty</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sorted.map((s, i) => (
                                <tr
                                    key={i}
                                    className={`${i % 2 === 0 ? "bg-[#1a1a1a]/70" : "bg-[#2b210c]/60"
                                        } hover:bg-yellow-900/30 transition duration-200`}
                                >
                                    <td className="py-3 px-2 sm:px-4 font-medium text-yellow-400">
                                        #{i + 1}
                                    </td>
                                    <td className="py-3 px-2 sm:px-4">{s.name}</td>
                                    <td className="py-3 px-2 sm:px-4">{s.score}</td>
                                    <td className="py-3 px-2 sm:px-4 capitalize">{s.topic}</td>
                                    <td className="py-3 px-2 sm:px-4 capitalize">{s.difficulty}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between mt-6 gap-3">
                <button
                    onClick={onBack}
                    className="cursor-pointer w-full sm:w-[48%] bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-semibold py-2 rounded-lg shadow-md transition duration-200"
                >
                    ⬅️ Back
                </button>

                <button
                    onClick={onClear}
                    className="cursor-pointer w-full sm:w-[48%] bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-yellow-200 font-semibold py-2 rounded-lg shadow-md transition duration-200"
                >
                    🧹 Clear Leaderboard
                </button>
            </div>
        </div>
    );
}
