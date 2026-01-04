import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const ReadingPractice = () => {
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});

  const passage = {
    title: "The Impact of Artificial Intelligence on Modern Society",
    level: "C1",
    text: "Artificial Intelligence (AI) has rapidly transformed from a concept of science fiction into a fundamental component of modern society. From virtual assistants that manage our schedules to sophisticated algorithms that drive autonomous vehicles, AI systems have become increasingly integrated into our daily lives. The technology's influence extends far beyond consumer applications, revolutionizing industries such as healthcare, finance, and education. In medicine, AI-powered diagnostic tools can analyze medical images with unprecedented accuracy, often detecting conditions that human practitioners might overlook. Financial institutions employ machine learning algorithms to detect fraudulent transactions in real-time, protecting billions of dollars annually. However, this technological revolution brings significant ethical considerations. Questions about data privacy, algorithmic bias, and the potential displacement of human workers demand careful examination. As AI systems become more autonomous, society must grapple with establishing appropriate regulatory frameworks that balance innovation with responsibility. The future relationship between humans and AI will likely be collaborative rather than competitive, with each complementing the other's strengths.",
    questions: [
      {
        id: 1,
        question: "According to the passage, AI in healthcare is primarily used for:",
        options: [
          "Managing patient schedules",
          "Analyzing medical images",
          "Prescribing medications",
          "Training medical students"
        ]
      },
      {
        id: 2,
        question: "The author suggests that the future of AI will be:",
        options: [
          "Completely automated without human input",
          "Limited to consumer applications",
          "Collaborative between humans and machines",
          "Focused solely on financial applications"
        ]
      },
      {
        id: 3,
        question: "What concern is NOT mentioned in the passage?",
        options: [
          "Data privacy",
          "Job displacement",
          "Environmental impact",
          "Algorithmic bias"
        ]
      }
    ]
  };

  useEffect(() => {
    let timer;
    if (started && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      toast({
        title: "Time's up!",
        description: "The reading practice has ended.",
      });
    }
    return () => clearInterval(timer);
  }, [started, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setStarted(true);
  };

  const handleSubmit = () => {
    const answeredQuestions = Object.keys(answers).length;
    if (answeredQuestions < passage.questions.length) {
      toast({
        title: "Incomplete answers",
        description: `Please answer all ${passage.questions.length} questions.`,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Submitted successfully!",
      description: "Your answers have been saved.",
    });
    setStarted(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Reading Practice
          </h1>
          <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Improve your reading comprehension and speed
          </p>
        </div>
        {started && (
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-200">
            <Clock className="w-5 h-5 text-[#F97316]" />
            <span className="text-lg font-semibold text-gray-900">
              {formatTime(timeLeft)}
            </span>
          </div>
        )}
      </div>

      {!started ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 text-center"
        >
          <BookOpen className="w-16 h-16 text-[#1E3A8A] mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {passage.title}
          </h2>
          <p className="text-gray-600 mb-6" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Level: {passage.level} • Time: 20 minutes • Questions: {passage.questions.length}
          </p>
          <Button
            onClick={handleStart}
            className="bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-full"
          >
            Start Practice
          </Button>
        </motion.div>
      ) : (
        <>
          {/* Passage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {passage.title}
              </h3>
              <div 
                className="px-3 py-1 rounded-full text-white text-sm font-semibold"
                style={{ backgroundColor: '#3B82F6' }}
              >
                {passage.level}
              </div>
            </div>
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Raleway, sans-serif' }}>
                {passage.text}
              </p>
            </div>
          </motion.div>

          {/* Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Comprehension Questions
            </h3>

            <div className="space-y-6">
              {passage.questions.map((q, index) => (
                <div key={q.id} className="border-b border-gray-200 pb-6 last:border-0">
                  <p className="font-medium text-gray-900 mb-4" style={{ fontFamily: 'Raleway, sans-serif' }}>
                    {index + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((option, optIndex) => (
                      <label
                        key={optIndex}
                        className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={option}
                          checked={answers[q.id] === option}
                          onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                          className="w-4 h-4 text-[#1E3A8A]"
                        />
                        <span className="text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                onClick={handleSubmit}
                className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full"
              >
                Submit Answers
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default ReadingPractice;