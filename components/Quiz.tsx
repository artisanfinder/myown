import React, { useState, useEffect, useCallback } from 'react';
import { QuizQuestion } from '../types';
import { generateMathQuestion } from '../services/geminiService';
import { CheckCircleIcon, XCircleIcon, ArrowLeftIcon } from './icons';

interface QuizProps {
  topicKey: string;
  topicName: string;
  onBack: () => void;
}

const Quiz: React.FC<QuizProps> = ({ topicKey, topicName, onBack }) => {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestion = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setQuestion(null);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setIsCorrect(null);
    setExplanation(null);
    try {
      const q = await generateMathQuestion(topicKey);
      setQuestion(q);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [topicKey]);

  useEffect(() => {
    fetchQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = () => {
    if (!selectedAnswer || !question) return;

    setIsSubmitted(true);
    const correct = selectedAnswer === question.correct_answer;
    setIsCorrect(correct);

    if (!correct) {
      setExplanation(question.explanation);
    }
  };

  const getOptionClasses = (option: string) => {
    if (!isSubmitted) {
      return selectedAnswer === option
        ? 'bg-indigo-600 text-white ring-2 ring-indigo-500'
        : 'bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600';
    }
    if (option === question?.correct_answer) {
      return 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 ring-2 ring-green-500';
    }
    if (option === selectedAnswer) {
      return 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300 ring-2 ring-red-500';
    }
    return 'bg-white dark:bg-slate-700 opacity-60';
  };

  const Loader = () => (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      <p className="mt-4 text-lg font-semibold">Ndirikugadzira mubvunzo...</p>
      <p className="text-slate-500 dark:text-slate-400">Izvi zvinogona kutora nguva diki.</p>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
      <button onClick={onBack} className="flex items-center gap-2 mb-6 text-indigo-600 dark:text-indigo-400 hover:underline">
        <ArrowLeftIcon className="w-5 h-5" />
        Dzokera kuMisoro Yezvidzidzo
      </button>
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl overflow-hidden">
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Chidzidzo: <span className="text-indigo-600 dark:text-indigo-400">{topicName}</span></h2>
          
          {isLoading && <Loader />}
          {error && <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">{error}</div>}
          
          {question && !isLoading && (
            <div className="mt-6">
              <p className="text-lg font-medium text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{question.question}</p>
              
              <div className="mt-6 space-y-4">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => !isSubmitted && setSelectedAnswer(option)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-4 rounded-lg border dark:border-slate-600 transition-all duration-200 font-medium flex items-center justify-between ${getOptionClasses(option)}`}
                  >
                    <span>{option}</span>
                    {isSubmitted && option === question.correct_answer && <CheckCircleIcon className="w-6 h-6 text-green-500" />}
                    {isSubmitted && option === selectedAnswer && option !== question.correct_answer && <XCircleIcon className="w-6 h-6 text-red-500" />}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={!selectedAnswer}
                    className="w-full sm:w-auto flex-1 bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300"
                  >
                    Tumira Mhinduro
                  </button>
                ) : (
                  <button
                    onClick={fetchQuestion}
                    className="w-full sm:w-auto flex-1 bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors duration-300"
                  >
                    Mubvunzo Unotevera
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
        
        {isSubmitted && isCorrect !== null && (
          <div className={`p-6 sm:p-8 border-t-4 ${isCorrect ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 'border-red-500 bg-red-50 dark:bg-red-900/20'}`}>
              {isCorrect ? (
                <div className="flex items-center gap-3">
                  <CheckCircleIcon className="w-8 h-8 text-green-500"/>
                  <h3 className="text-xl font-bold text-green-800 dark:text-green-300">Wagona! Mhinduro chaiyo!</h3>
                </div>
              ) : (
                <div>
                   <div className="flex items-center gap-3">
                    <XCircleIcon className="w-8 h-8 text-red-500"/>
                    <h3 className="text-xl font-bold text-red-800 dark:text-red-300">Wapotsa.</h3>
                  </div>
                  <div className="mt-4 prose prose-slate dark:prose-invert max-w-none">
                    <h4 className="font-semibold">Tsananguro:</h4>
                    {explanation ? (
                      <p className="whitespace-pre-wrap">{explanation}</p>
                    ) : (
                      <p>...</p> 
                    )}
                  </div>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
