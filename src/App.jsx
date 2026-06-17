import { useState } from "react";
import Quiz from "./Components/Quiz";
import SetupScreen from "./Components/Setup";
import Result from "./Components/Result";
import Leaderboard from "./Components/Leaderboard";
import { QUESTION_POOL } from "./Data/questions";

export default function App() {
    const [playerName, setPlayerName] = useState("");
    const [topic, setTopic] = useState("gk");
    const [difficulty, setDifficulty] = useState("easy");
    const [numQuestions, setNumQuestions] = useState(3);
    const [quizStarted, setQuizStarted] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [selectedQuestions, setSelectedQuestions] = useState([]);
    const [finalScore, setFinalScore] = useState(0);
    const [scores, setScores] = useState(
        JSON.parse(localStorage.getItem("quizScores")) || []
    );
    const [message, setMessage] = useState("Welcome to the BrainRush! 👑");
    const [showLeaderboard, setShowLeaderboard] = useState(false);

    const startQuiz = () => {
        if (!playerName.trim()) {
            setMessage("⚠️ Please enter your name before starting.");
            return;
        }

        const filtered = QUESTION_POOL.filter(
            (q) => q.topic === topic && q.difficulty === difficulty
        ).slice(0, numQuestions);

        setSelectedQuestions(filtered);
        setQuizStarted(true);
        setShowLeaderboard(false);
        setShowResult(false);
    };

    const handleFinish = (score) => {
        const newScores = [
            ...scores,
            {
                name: playerName,
                score,
                topic,
                difficulty,
                date: new Date().toLocaleString(),
            },
        ];

        setScores(newScores);
        localStorage.setItem("quizScores", JSON.stringify(newScores));

        setQuizStarted(false);
        setFinalScore(score);
        setShowResult(true);
    };

    const clearLeaderboard = () => {
        setScores([]);
        localStorage.removeItem("quizScores");
    };

    const goHome = () => {
        setShowLeaderboard(false);
        setShowResult(false);
        setQuizStarted(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0d0d0d] via-[#2b210c] to-[#3a2c0f] flex items-center justify-center p-4 text-yellow-100 font-[Poppins] transition-all duration-500 ease-in-out">
            <div className="w-full max-w-2xl">
                {showLeaderboard ? (
                    <div className="bg-black/70 border border-yellow-500/40 rounded-2xl shadow-[0_0_30px_rgba(255,215,0,0.25)] p-6 backdrop-blur-md">
                        <Leaderboard scores={scores} onClear={clearLeaderboard} onBack={goHome} />
                    </div>
                ) : showResult ? (
                    <div className="">
                        <Result
                            playerName={playerName}
                            score={finalScore}
                            total={numQuestions}
                            onHome={goHome}
                            onLeaderboard={() => setShowLeaderboard(true)}
                        />
                    </div>
                ) : quizStarted ? (
                    <div className="bg-black/70 border border-yellow-500/40 rounded-2xl shadow-[0_0_30px_rgba(255,215,0,0.25)] p-6 backdrop-blur-md">
                        <Quiz
                            playerName={playerName}
                            questions={selectedQuestions}
                            topic={topic}
                            difficulty={difficulty}
                            onFinish={handleFinish}
                        />
                    </div>
                ) : (
                    <div className="">
                        <SetupScreen
                            playerName={playerName}
                            setPlayerName={setPlayerName}
                            topic={topic}
                            setTopic={setTopic}
                            difficulty={difficulty}
                            setDifficulty={setDifficulty}
                            numQuestions={numQuestions}
                            setNumQuestions={setNumQuestions}
                            message={message}
                            startQuiz={startQuiz}
                            showLeaderboard={showLeaderboard}
                            setShowLeaderboard={setShowLeaderboard}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
