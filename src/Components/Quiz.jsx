import { useState, useEffect } from "react";

export default function Quiz({ playerName, questions, onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [showNext, setShowNext] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const currentQuestion = questions[currentIndex];

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !showNext) {
      const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (timeLeft === 0 && !showNext) {
      setFeedback(`⏰ Time's up! ${currentQuestion.explanation || ""}`);
      setShowNext(true);
    }
  }, [timeLeft, showNext, currentQuestion]);

  const handleAnswer = (option) => {
    if (showNext) return;
    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore((prev) => prev + 1);
      setFeedback(`✅ Correct! ${currentQuestion.explanation || ""}`);
    } else {
      setFeedback(`❌ Wrong! ${currentQuestion.explanation || ""}`);
    }

    setShowNext(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer("");
      setFeedback("");
      setShowNext(false);
      setTimeLeft(30);
    } else {
      onFinish(score);
    }
  };

  return (
    <div className="text-yellow-100">
      <h2 className="text-2xl font-semibold mb-2 text-yellow-400">
        {playerName}, your challenge awaits!
      </h2>
      <p className="text-lg mb-6 text-yellow-200">
        Question {currentIndex + 1} of {questions.length}
      </p>

      {/* Timer bar */}
      <div className="w-full bg-yellow-900/30 rounded-full h-3 mb-4 overflow-hidden">
        <div
          className={`h-3 rounded-full transition-all duration-500 ${timeLeft <= 5 ? "bg-red-500" : "bg-yellow-400"
            }`}
          style={{ width: `${(timeLeft / 30) * 100}%` }}
        ></div>
      </div>
      <p
        className={`font-semibold mb-4 ${timeLeft <= 5 ? "text-red-400" : "text-yellow-300"
          }`}
      >
        ⏳ Time Left: {timeLeft}s
      </p>

      {/* Question */}
      <div className="bg-[#2b210c]/70 border border-yellow-500/30 p-4 rounded-lg mb-4 shadow-lg">
        <p className="font-medium text-lg">{currentQuestion.question}</p>
      </div>

      {/* Options */}
      <div className="cursor-pointer grid grid-cols-1 sm:grid-cols-2 gap-3">
        {currentQuestion.options?.map((opt, i) => {
          const isCorrect = opt === currentQuestion.answer;
          const isSelected = opt === selectedAnswer;
          const bgColor =
            showNext && isCorrect
              ? "bg-green-600 text-white"
              : showNext && isSelected
                ? "bg-red-600 text-white"
                : "bg-[#1a1a1a]/70 hover:bg-yellow-800/40 text-yellow-100";

          return (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              disabled={showNext}
              className={`cursor-pointer w-full py-3 px-4 rounded-lg border border-yellow-500/30 font-medium transition duration-200 ${bgColor}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {feedback && (
        <p
          className={`mt-4 font-medium ${feedback.startsWith("✅") ? "text-green-400" : "text-red-400"
            }`}
        >
          {feedback}
        </p>
      )}

      {/* Next / Finish */}
      {showNext && (
        <button
          onClick={handleNext}
          className="cursor-pointer mt-6 w-full bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-semibold py-3 rounded-lg shadow-md transition duration-200"
        >
          {currentIndex + 1 === questions.length ? "🏁 Finish Quiz" : "➡️ Next"}
        </button>
      )}
    </div>
  );
}
