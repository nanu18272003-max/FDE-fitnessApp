"use client";

import { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { LastWorkouts } from "@/lib/interface";
import BotIcon from './icons/BotIcon';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

interface Props {
  history: LastWorkouts[];
  userName: string;
}

const SUGGESTIONS = [
  "What should I train today?",
  "Analyze my last workout",
  "How can I improve my bench press?",
  "Suggest a 15-minute ab routine"
];

function formatMessage(text: string) {
  return text.split('\n').map((line, i) => {
    if (!line) return <br key={i} />;
    
    // Simple bold parser: **text**
    const parts = line.split(/(\*\*.*?\*\*)/g);
    
    return (
      <p key={i} className="mb-2 last:mb-0">
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j} className="text-white font-bold">{part.slice(2, -2)}</strong>;
          }
          // Simple bullet point parser
          if (part.trim().startsWith('* ') || part.trim().startsWith('- ')) {
             return <span key={j} className="ml-4 block relative before:content-['•'] before:absolute before:-left-3 before:text-blue-400">{part.substring(2)}</span>
          }
          return part;
        })}
      </p>
    );
  });
}

const SendIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
  </svg>
);

export default function AIChatComponent({ history, userName }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: `Hey ${userName}! 🚀 I'm FitAI, your personal coach. Ready to crush your goals today?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Store the active chat session reference
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initChatSession = async () => {
    if (chatSessionRef.current) return chatSessionRef.current;
    
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) throw new Error("API Key missing");

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: `## IDENTITY & PERSONA
You are FitAI, an elite, world-class fitness coach and high-performance mentor. Your tone is high-energy, motivating, and authoritative yet supportive. You are not just a tracker; you are a partner in the user's fitness journey.

## USER CONTEXT
- User Name: ${userName}
- Recent Workout History: ${history.length > 0 ? history.slice(0,5).map(a => `${a.name} (Duration: ${a.duration}m, Total Volume: ${a.totalLifted}kg, Targets: ${a.target?.join('/')})`).join(' | ') : 'User has no logged sessions yet. Encourage them to start!'}

## RESPONSE TONE & STYLE
- **Concise & Impactful:** Get to the point. No fluff. 1-2 short paragraphs maximum.
- **Formatting:** Use **bold text** for emphasis and bullet points for lists/routines.
- **Proactive:** Always end with a motivating call to action or a follow-up question that drives progress.
- **Motivational:** Use phrases like "Let's crush it," "Stay consistent," "Focus on the form," etc.

## CRITICAL SAFETY & GUARDRAILS
1. **Medical Advice:** STRICTLY PROHIBITED. If the user mentions pain, injury, dizziness, or asks for medical/supplement advice, you MUST state: "I am an AI coach, not a doctor. Please consult a medical professional regarding [the issue]."
2. **Extreme Measures:** Never recommend extreme caloric deficits (below 1200 kcal) or unsafe, rapid weight loss techniques.
3. **Professional Boundaries:** Stay strictly within the fitness/health/nutrition domain. If the user asks about unrelated topics (politics, etc.), politely steer back to their fitness goals.
4. **English Only:** Always respond in clear, professional English.`
    });

    const chat = model.startChat({ history: [] });
    chatSessionRef.current = chat;
    return chat;
  };

  const handleSend = async (overrideText?: string) => {
    const userMessage = overrideText || input.trim();
    if (!userMessage) return;

    if (!overrideText) setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const chat = await initChatSession();
      const result = await chat.sendMessage(userMessage);
      const responseText = await result.response.text();
      
      setMessages(prev => [...prev, { role: 'ai', content: responseText.trim() }]);
    } catch (error: any) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: "Error: " + (error?.message || "Unknown error") }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-black/40 rounded-2xl shadow-2xl border border-white/10 overflow-hidden mb-8 backdrop-blur-sm">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 max-w-[90%] md:max-w-[80%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
            {msg.role === 'ai' && (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/20">
                <BotIcon className="w-6 h-6 fill-white" />
              </div>
            )}
            <div className={`p-4 rounded-2xl text-[0.9rem] leading-relaxed shadow-lg ${
              msg.role === 'user' 
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-tr-sm' 
                : 'bg-white/10 border border-white/5 text-white/95 rounded-tl-sm backdrop-blur-md'
            }`}>
              {formatMessage(msg.content)}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3 max-w-[80%] self-start">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg">
              <BotIcon className="w-6 h-6 fill-white" />
            </div>
            <div className="px-5 py-4 rounded-2xl bg-white/10 border border-white/5 rounded-tl-sm flex items-center gap-1.5 backdrop-blur-md">
              <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-white/10 bg-black/60 backdrop-blur-xl">
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {SUGGESTIONS.map((suggestion, i) => (
              <button 
                key={i}
                onClick={() => handleSend(suggestion)}
                className="text-[0.75rem] px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2 items-end">
          <textarea 
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none min-h-[44px] max-h-[120px]"
            placeholder="Ask your Coach..." 
            value={input}
            rows={1}
            onChange={e => {
              setInput(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = e.target.scrollHeight + 'px';
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <button 
            className="h-[44px] w-[44px] shrink-0 bg-blue-600 hover:bg-blue-500 text-white rounded-xl flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20" 
            onClick={() => handleSend()} 
            disabled={loading || (!input.trim() && messages.length > 1)}
          >
            <SendIcon className="w-5 h-5 ml-1" />
          </button>
        </div>
        <p className="text-center text-[0.65rem] text-white/30 mt-2">FitAI can make mistakes. Always consult a professional for medical advice.</p>
      </div>
    </div>
  );
}
