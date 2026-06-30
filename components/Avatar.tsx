"use client";

import { motion } from "framer-motion";

interface AvatarProps {
    isSpeaking: boolean;
    isThinking: boolean;
}

export default function Avatar({ isSpeaking, isThinking }: AvatarProps) {
    return (
        <div className="relative flex items-center justify-center w-64 h-64 md:w-96 md:h-96">
            {/* Background Glow - pulses when AI is thinking */}
            {isThinking && (
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl"
                />
            )}

            <svg
                viewBox="0 0 200 200"
                className="w-full h-full drop-shadow-2xl"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Head/Face Shape */}
                <circle cx="100" cy="100" r="80" fill="#2A2A2A" stroke="#4A4A4A" strokeWidth="2" />

                {/* Eyes */}
                <motion.g
                    animate={{ scaleY: [1, 1, 0.1, 1] }} // Blinking effect
                    transition={{ repeat: Infinity, duration: 4, times: [0, 0.9, 0.95, 1] }}
                >
                    <circle cx="70" cy="85" r="6" fill="#00D1FF" />
                    <circle cx="130" cy="85" r="6" fill="#00D1FF" />
                </motion.g>

                {/* Mouth - This is the "Talking" part */}
                <motion.path
                    d={isSpeaking ? "M 70 130 Q 100 160 130 130" : "M 80 135 Q 100 135 120 135"}
                    stroke="#00D1FF"
                    strokeWidth="4"
                    strokeLinecap="round"
                    animate={isSpeaking ? {
                        d: [
                            "M 80 135 Q 100 135 120 135", // Closed
                            "M 70 130 Q 100 170 130 130", // Wide open
                            "M 75 130 Q 100 150 125 130"  // Mid open
                        ]
                    } : {}}
                    transition={isSpeaking ? {
                        repeat: Infinity,
                        duration: 0.2,
                        ease: "easeInOut"
                    } : {}}
                />
            </svg>
        </div>
    );
}