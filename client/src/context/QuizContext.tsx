import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface AnswerOption {
  id: string;
  text: string;
  image?: string;
  nextQuestionId?: string; // For branching logic
  value?: string; // Value to store for scoring/logic
}

export interface Question {
  id: string;
  text: string;
  subtitle?: string;
  options: AnswerOption[];
}

export interface QuizResult {
  id: string;
  title: string;
  description: string;
  diagnosis: string;
  bottleneck: string;
  recommendedPackage: {
    name: string;
    features: string[];
    priceRange?: string;
  };
  ctaText: string;
  ctaLink: string;
}

interface QuizState {
  currentQuestionId: string | null;
  answers: Record<string, string>; // questionId -> answerValue
  isCompleted: boolean;
  history: string[]; // Track path for back navigation
}

interface QuizContextType {
  state: QuizState;
  startQuiz: () => void;
  answerQuestion: (questionId: string, answer: AnswerOption) => void;
  goBack: () => void;
  resetQuiz: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<QuizState>({
    currentQuestionId: null,
    answers: {},
    isCompleted: false,
    history: [],
  });

  const startQuiz = () => {
    setState({
      currentQuestionId: 'q1', // Assuming 'q1' is always the start
      answers: {},
      isCompleted: false,
      history: [],
    });
  };

  const answerQuestion = (questionId: string, answer: AnswerOption) => {
    setState((prev) => {
      const nextQuestionId = answer.nextQuestionId || null;
      const isCompleted = !nextQuestionId;

      return {
        ...prev,
        answers: { ...prev.answers, [questionId]: answer.value || answer.id },
        currentQuestionId: nextQuestionId,
        isCompleted,
        history: [...prev.history, questionId],
      };
    });
  };

  const goBack = () => {
    setState((prev) => {
      if (prev.history.length === 0) return prev;
      const newHistory = [...prev.history];
      const lastQuestionId = newHistory.pop();
      
      // Remove the answer for the question we are going back to (optional, but cleaner)
      const newAnswers = { ...prev.answers };
      // We actually want to go back to the *previous* question, so current becomes the last one in history
      // Wait, history stores the *path taken*. 
      // If history is [q1, q2], and we are at q3. Back should take us to q2.
      // So currentQuestionId becomes the popped value? No, the popped value is the *previous* question.
      
      // Let's refine history. History should store the sequence of question IDs visited.
      // If I am at q1, history is [].
      // Answer q1 -> go to q2. History becomes ['q1'].
      // Answer q2 -> go to q3. History becomes ['q1', 'q2'].
      // Back from q3 -> pop 'q2'. Current becomes 'q2'. History becomes ['q1'].
      
      const prevQuestionId = newHistory[newHistory.length - 1] || 'q1'; // Fallback to start if empty?
      // Actually if history is empty, we are at start.
      
      // Correct logic:
      // If history is empty, we can't go back (or we go to start screen).
      // If we are at q2, history is ['q1']. Pop 'q1'. Set current to 'q1'. History becomes [].
      
      const previousQuestionId = newHistory.length > 0 ? newHistory[newHistory.length - 1] : 'q1';
      
      // If we are just popping the last one, we need to handle the array correctly.
      // Let's just pop the last element from history to get the previous question ID?
      // No, the last element IS the previous question ID.
      // We need to remove it from history so we don't get stuck in a loop.
      
      const updatedHistory = prev.history.slice(0, -1);
      const targetQuestionId = prev.history[prev.history.length - 1]; 

      // Wait, if I am at Q2. History is ['Q1'].
      // I want to go back to Q1.
      // Target is 'Q1'.
      // New History is [].
      
      if (prev.history.length === 0) {
         // Can't go back further than start
         return prev;
      }

      return {
        ...prev,
        currentQuestionId: targetQuestionId,
        history: updatedHistory,
        isCompleted: false, // If we go back, we are definitely not done
      };
    });
  };

  const resetQuiz = () => {
    setState({
      currentQuestionId: null,
      answers: {},
      isCompleted: false,
      history: [],
    });
  };

  return (
    <QuizContext.Provider value={{ state, startQuiz, answerQuestion, goBack, resetQuiz }}>
      {children}
    </QuizContext.Provider>
  );
};
