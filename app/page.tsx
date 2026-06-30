"use client";

import { useState } from "react";
import Avatar from "@/components/Avatar";

// Tell TypeScript that these experimental features exist on the window object
declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

export default function Home() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [transcript, setTranscript] = useState("");

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onstart = () => {
      console.log("Started");
    };

    recognition.onspeechstart = () => {
      console.log("Speech detected");
    };

    recognition.onspeechend = () => {
      console.log("Speech ended");
    };

    let silenceTimer: NodeJS.Timeout;

    recognition.onresult = async (event: any) => {
      const userText = event.results[0][0].transcript;

      setTranscript(userText);
      clearTimeout(silenceTimer);

      silenceTimer = setTimeout(async () => {
        await getAIResponse(userText);
      }, 1500);
    };

    recognition.onerror = (event: any) => {
      console.log("ERROR:", event.error);
    };

    recognition.onend = () => {
      console.log("Ended");
    };

    recognition.start();
  };

  const getAIResponse = async (text: string) => {
    setIsThinking(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error("API call failed");

      const data = await res.json();
      setIsThinking(false);

      if (data.text) {
        speak(data.text);
      } else {
        console.error("No text in response:", data);
      }
    } catch (error) {
      setIsThinking(false);
      alert("Check your Groq API key in .env.local!");
      console.error("Error", error);
    }
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <main
      className="
        flex flex-col items-center justify-center
        min-h-screen
        p-4
      "
    >
      {/* The Avatar */}
      <Avatar isSpeaking={isSpeaking} isThinking={isThinking} />

      {/* HUD Style Transcript */}
      <div
        className="
          h-12
          mt-4
          text-center text-blue-400 font-medium
        "
      >
        {transcript && `"${transcript}"`}
      </div>
      <button
        onClick={handleVoiceInput}
        disabled={isSpeaking || isThinking}
        className={`mt-10 w-20 h-20 rounded-full flex items-center justify-center transition-all ${
          isThinking
            ? "bg-yellow-500 animate-pulse"
            : "bg-blue-600 hover:scale-110"
        }`}
      >
        <span
          className="
            text-3xl
          "
        >
          🎤
        </span>
      </button>

      <p
        className="
          mt-4
          text-gray-500 text-xs uppercase tracking-widest
        "
      >
        Tap to Speak
      </p>
    </main>
  );
}
