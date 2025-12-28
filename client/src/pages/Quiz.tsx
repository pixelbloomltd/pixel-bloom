import { useEffect } from "react";
import { QuizProvider, useQuiz } from "@/context/QuizContext";
import QuizComponent from "@/components/QuizComponent";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Wrapper to handle initialization
function QuizContent() {
  const { startQuiz } = useQuiz();

  useEffect(() => {
    startQuiz();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      <Navigation variant="dark" />
      <main className="flex-grow flex items-center justify-center pt-24 pb-12">
        <QuizComponent />
      </main>
      <Footer />
    </div>
  );
}

export default function Quiz() {
  return (
    <QuizProvider>
      <QuizContent />
    </QuizProvider>
  );
}
