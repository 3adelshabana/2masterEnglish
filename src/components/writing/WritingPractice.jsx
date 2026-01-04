import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PenTool, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';

const WritingPractice = () => {
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);

  const prompt = {
    title: "Technology and Education",
    description: "Some people believe that technology has made learning easier and more accessible, while others argue that it has created distractions and reduced critical thinking skills. Discuss both views and give your own opinion.",
    minWords: 250,
    level: "B2"
  };

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    const words = newText.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  };

  const handleSubmit = () => {
    if (wordCount < prompt.minWords) {
      toast({
        title: "Word count too low",
        description: `Please write at least ${prompt.minWords} words. Current: ${wordCount}`,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Essay submitted!",
      description: "Your writing has been saved and will be reviewed by an instructor.",
    });
  };

  const handleSaveDraft = () => {
    toast({
      title: "Draft saved",
      description: "Your progress has been saved successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Writing Practice
        </h1>
        <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
          Develop your writing skills with structured prompts
        </p>
      </div>

      {/* Prompt */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {prompt.title}
            </h3>
            <p className="text-gray-700" style={{ fontFamily: 'Raleway, sans-serif' }}>
              {prompt.description}
            </p>
          </div>
          <div 
            className="px-3 py-1 rounded-full text-white text-sm font-semibold ml-4"
            style={{ backgroundColor: '#10B981' }}
          >
            {prompt.level}
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>Minimum words: {prompt.minWords}</span>
          <span>•</span>
          <span>Current: {wordCount}</span>
        </div>
      </motion.div>

      {/* Editor */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <Textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Start writing your essay here..."
          className="min-h-[400px] resize-none text-base"
          style={{ fontFamily: 'Raleway, sans-serif' }}
        />

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PenTool className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-600">
              {wordCount} / {prompt.minWords} words
            </span>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handleSaveDraft}
              variant="outline"
              className="rounded-full"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full"
            >
              Submit for Review
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WritingPractice;