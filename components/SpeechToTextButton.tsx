'use client';

import { useState, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { transcribeAudio } from '@/lib/openai';

interface SpeechToTextButtonProps {
  onTranscript: (text: string) => void;
}

export default function SpeechToTextButton({ onTranscript }: SpeechToTextButtonProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const { setStatus, setError, openaiApiKey } = useAppStore();

  const startRecording = async () => {
    try {
      if (!openaiApiKey) {
        setError('Veuillez saisir votre clé API OpenAI');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm',
      });

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        stream.getTracks().forEach((track) => track.stop());

        if (timerRef.current) {
          clearInterval(timerRef.current);
        }

        try {
          setStatus('transcribing');
          const text = await transcribeAudio(audioBlob, openaiApiKey);
          onTranscript(text);
          setError(null);
        } catch (error) {
          setError(
            error instanceof Error
              ? error.message
              : 'Erreur lors de la transcription'
          );
        } finally {
          setStatus('idle');
          setRecordingTime(0);
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
      setStatus('recording');

      // Timer
      let seconds = 0;
      timerRef.current = setInterval(() => {
        seconds++;
        setRecordingTime(seconds);
      }, 1000);
    } catch (error) {
      setError('Permission microphone requise. Veuillez autoriser l\'accès au microphone.');
      setStatus('idle');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setStatus('idle');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
          isRecording
            ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse'
            : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
        }`}
        type="button"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isRecording ? (
            <rect x="6" y="6" width="12" height="12" strokeWidth="2" />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
            />
          )}
        </svg>
        {isRecording ? 'Arrêter' : 'Speech to text'}
      </button>

      {isRecording && (
        <span className="text-sm font-mono text-gray-600">
          {formatTime(recordingTime)}
        </span>
      )}
    </div>
  );
}
