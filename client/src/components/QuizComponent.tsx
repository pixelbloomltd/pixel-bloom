import { useQuiz } from "@/context/QuizContext";
import { quizQuestions, getResult } from "@/lib/quizDataEnhanced";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function QuizComponent() {
  const { state, answerQuestion, goBack } = useQuiz();
  const { currentQuestionId, isCompleted, answers } = state;
  const [, setLocation] = useLocation();

  // If completed, redirect to blueprint
  if (isCompleted) {
    const result = getResult(answers);
    // Store answers in sessionStorage for Blueprint page
    sessionStorage.setItem('quizAnswers', JSON.stringify(answers));
    // Use a small timeout to allow the last state update to process if needed, 
    // or just redirect immediately.
    setTimeout(() => {
      setLocation(`/blueprint/${result.id}`);
    }, 0);
    return null;
  }

  // If not started or invalid state, show nothing (or loading)
  if (!currentQuestionId || !quizQuestions[currentQuestionId]) {
    return null; 
  }

  const question = quizQuestions[currentQuestionId];

  return (
    <div className="w-full max-w-3xl mx-auto p-6">
      {/* Progress / Back Button */}
      <div className="mb-8 flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={goBack}
          disabled={state.history.length === 0}
          className={`pl-0 hover:bg-transparent hover:text-[#9D5F8F] transition-colors ${state.history.length === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <ArrowLeft className="mr-2 w-5 h-5" /> Back
        </Button>
        <div className="text-sm font-medium text-gray-400">
          Step {state.history.length + 1}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-3 text-black">
            {question.text}
          </h2>
          {question.subtitle && (
            <p className="text-lg text-gray-500 mb-8">
              {question.subtitle}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 mt-8">
            {question.options.map((option, index) => (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => answerQuestion(question.id, option)}
                className="group relative flex items-center p-6 text-left border border-gray-200 rounded-xl hover:border-[#9D5F8F] hover:bg-gray-50 transition-all duration-300 bg-white shadow-sm hover:shadow-md"
              >
                <div className="flex-1">
                  <span className="text-xl font-medium text-gray-900 group-hover:text-[#2D1B2A] transition-colors">
                    {option.text}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center group-hover:border-[#9D5F8F] transition-colors">
                  <div className="w-4 h-4 rounded-full bg-[#9D5F8F] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
