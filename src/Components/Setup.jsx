import React from "react";

export default function SetupScreen({
    playerName,
    setPlayerName,
    topic,
    setTopic,
    difficulty,
    setDifficulty,
    numQuestions,
    setNumQuestions,
    message,
    startQuiz,
    showLeaderboard,
    setShowLeaderboard,
}) {
    return (
        <div className=" flex flex-col items-center justify-center  px-4 sm:px-6 py-6">
            <div className="bg-black/80 shadow-[0_0_30px_rgba(255,215,0,0.2)] border border-yellow-500/40 rounded-2xl p-6 sm:p-8 w-full max-w-sm sm:max-w-md text-center text-yellow-100 backdrop-blur-md">
                <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-yellow-400 tracking-wide">
                    Brain Rush
                </h2>

                {message && (
                    <p className="text-red-400 mb-4 font-medium bg-red-900/30 p-2 rounded-lg text-sm sm:text-base">
                        {message}
                    </p>
                )}

                <div className="space-y-4">
                    {/* Name Input */}
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        className="w-full px-4 py-2 sm:py-3 bg-[#2b2b2b] text-yellow-100 border border-yellow-500/30 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none placeholder-yellow-300/50 text-sm sm:text-base"
                    />

                    {/* Topic Selector */}
                    <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-4 py-2 sm:py-3 bg-[#2b2b2b] text-yellow-100 border border-yellow-500/30 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none text-sm sm:text-base"
                    >
                        <option value="gk">General Knowledge</option>
                        <option value="science">Science</option>
                        <option value="sports">Sports</option>
                        <option value="history">History</option>
                        <option value="technology">Technology</option>
                    </select>

                    {/* Difficulty Selector */}
                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className="w-full px-4 py-2 sm:py-3 bg-[#2b2b2b] text-yellow-100 border border-yellow-500/30 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none text-sm sm:text-base"
                    >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>

                    {/* Number Input */}
                    <input
                        type="number"
                        min="1"
                        max="5"
                        value={numQuestions}
                        onChange={(e) => setNumQuestions(Number(e.target.value))}
                        className="w-full px-4 py-2 sm:py-3 bg-[#2b2b2b] text-yellow-100 border border-yellow-500/30 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none text-sm sm:text-base"
                    />

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row justify-between mt-6 gap-3 sm:gap-4">
                        <button
                            onClick={startQuiz}
                            className="cursor-pointer w-full sm:w-1/2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-semibold py-2 sm:py-3 rounded-lg transition duration-200 shadow-md"
                        >
                            Start Quiz
                        </button>
                        <button
                            onClick={() => setShowLeaderboard(true)}
                            className="cursor-pointer w-full sm:w-1/2 bg-gradient-to-r from-yellow-600 to-amber-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-semibold py-2 sm:py-3 rounded-lg transition duration-200 shadow-md"
                        >
                            🥇🥈🥉Leaderboard
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
