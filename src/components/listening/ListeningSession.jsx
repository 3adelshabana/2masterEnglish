import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { toast } from '@/components/ui/use-toast';

const ListeningSession = () => {
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState([1]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const session = {
    title: "Academic Lecture: Climate Change",
    duration: "15:30",
    level: "B2",
    questions: [
      {
        id: 1,
        type: "mcq",
        question: "What is the main topic of the lecture?",
        options: [
          "The effects of climate change on polar bears",
          "Global warming causes and solutions",
          "The history of climate science",
          "Renewable energy sources"
        ]
      },
      {
        id: 2,
        type: "short",
        question: "According to the speaker, what percentage of greenhouse gases come from transportation?"
      },
      {
        id: 3,
        type: "mcq",
        question: "Which solution does the speaker emphasize most?",
        options: [
          "Solar panels",
          "Electric vehicles",
          "Reducing consumption",
          "Carbon capture technology"
        ]
      }
    ]
  };

  const handleSubmit = () => {
    const answeredQuestions = Object.keys(answers).length;
    if (answeredQuestions < session.questions.length) {
      toast({
        title: "Incomplete answers",
        description: `Please answer all ${session.questions.length} questions before submitting.`,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Quiz submitted!",
      description: "Your answers have been saved successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Listening Practice
        </h1>
        <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
          Improve your comprehension with interactive audio sessions
        </p>
      </div>

      {/* Audio Player */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-lg bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center">
            <Volume2 className="w-8 h-8 text-[#1E3A8A]" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {session.title}
            </h3>
            <p className="text-sm text-gray-600">
              Duration: {session.duration} • Level: {session.level}
            </p>
          </div>
          <div 
            className="px-3 py-1 rounded-full text-white text-sm font-semibold"
            style={{ backgroundColor: '#10B981' }}
          >
            {session.level}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setPlaying(!playing)}
              className="w-12 h-12 rounded-full bg-[#1E3A8A] hover:bg-[#1E40AF] text-white"
            >
              {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div className="bg-[#1E3A8A] h-2 rounded-full" style={{ width: '35%' }} />
            </div>
            <span className="text-sm text-gray-600">5:20 / 15:30</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 w-20">Speed: {speed[0]}x</span>
            <Slider
              value={speed}
              onValueChange={setSpeed}
              min={0.5}
              max={2}
              step={0.25}
              className="flex-1"
            />
          </div>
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
          {session.questions.map((q, index) => (
            <div key={q.id} className="border-b border-gray-200 pb-6 last:border-0">
              <p className="font-medium text-gray-900 mb-4" style={{ fontFamily: 'Raleway, sans-serif' }}>
                {index + 1}. {q.question}
              </p>

              {q.type === 'mcq' ? (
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
              ) : (
                <input
                  type="text"
                  value={answers[q.id] || ''}
                  onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  placeholder="Type your answer here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              )}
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
    </div>
  );
};

export default ListeningSession;