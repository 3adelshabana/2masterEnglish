import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const AudioRecorder = ({ onRecordingComplete, recording, setRecording }) => {
  const [audioURL, setAudioURL] = useState(null);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        chunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setRecording(true);
      setDuration(0);

      timerRef.current = setInterval(() => {
        setDuration(prev => {
          if (prev >= 90) {
            stopRecording();
            return 90;
          }
          return prev + 1;
        });
      }, 1000);

      toast({
        title: "Recording started",
        description: "Maximum duration: 90 seconds",
      });
    } catch (error) {
      toast({
        title: "Microphone access denied",
        description: "Please allow microphone access to record audio.",
        variant: "destructive",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const togglePlayback = () => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Waveform Visualization */}
      <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center min-h-[200px]">
        {recording ? (
          <div className="flex items-end gap-1 h-24">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-2 bg-[#F97316] rounded-full animate-pulse"
                style={{
                  height: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
        ) : audioURL ? (
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center mx-auto mb-4">
              <Play className="w-12 h-12 text-[#1E3A8A]" />
            </div>
            <p className="text-gray-600">Recording ready</p>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4">
              <Mic className="w-12 h-12 text-gray-400" />
            </div>
            <p className="text-gray-600">Ready to record</p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-4">
        <div className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {formatTime(duration)}
        </div>

        <div className="flex gap-4">
          {!recording && !audioURL && (
            <Button
              onClick={startRecording}
              className="w-16 h-16 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white"
            >
              <Mic className="w-6 h-6" />
            </Button>
          )}

          {recording && (
            <Button
              onClick={stopRecording}
              className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 text-white"
            >
              <Square className="w-6 h-6" />
            </Button>
          )}

          {audioURL && !recording && (
            <Button
              onClick={togglePlayback}
              className="w-16 h-16 rounded-full bg-[#1E3A8A] hover:bg-[#1E40AF] text-white"
            >
              {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </Button>
          )}
        </div>
      </div>

      {audioURL && (
        <audio
          ref={audioRef}
          src={audioURL}
          onEnded={() => setPlaying(false)}
          className="hidden"
        />
      )}
    </div>
  );
};

export default AudioRecorder;