import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Square, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AudioRecorder from '@/components/speaking/AudioRecorder';
import ScoringDashboard from '@/components/speaking/ScoringDashboard';
import { toast } from '@/components/ui/use-toast';

const SpeakingPractice = () => {
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [scores, setScores] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRecordingComplete = (blob) => {
    setAudioBlob(blob);
    setRecording(false);
  };

  const handleSubmit = async () => {
    if (!audioBlob) return;

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockScores = {
        transcript: "This is a sample transcript of the recorded audio. The user spoke clearly about their favorite hobbies and interests.",
        overall_score: 78,
        cefr_band: 'B2',
        ielts_band: 6.5,
        pte_band: 65,
        toefl_toeic_estimates: { toefl: 85, toeic: 780 },
        pronunciation_score: 75,
        fluency_score: 80,
        grammar_score: 82,
        vocabulary_score: 76,
        coherence_score: 79
      };

      setScores(mockScores);
      setLoading(false);

      toast({
        title: "Analysis complete!",
        description: "Your speaking has been evaluated.",
      });
    }, 2000);
  };

  const handleReset = () => {
    setAudioBlob(null);
    setScores(null);
    setRecording(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Speaking Practice
        </h1>
        <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
          Record your voice and get instant AI-powered feedback
        </p>
      </div>

      {!scores ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-8 shadow-sm border border-gray-200"
        >
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Today's Topic
              </h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <p className="text-gray-800" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  Describe your favorite hobby and explain why you enjoy it. Talk about when you started, how often you practice it, and what benefits it brings to your life.
                </p>
              </div>
            </div>

            <AudioRecorder
              onRecordingComplete={handleRecordingComplete}
              recording={recording}
              setRecording={setRecording}
            />

            <div className="flex gap-4 mt-6">
              {audioBlob && !recording && (
                <>
                  <Button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-full"
                  >
                    {loading ? 'Analyzing...' : 'Submit for Analysis'}
                  </Button>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="rounded-full"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-6">
          <ScoringDashboard scores={scores} />
          <div className="flex justify-center">
            <Button
              onClick={handleReset}
              className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full"
            >
              Record Another
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpeakingPractice;