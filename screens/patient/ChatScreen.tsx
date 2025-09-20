import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Message, ChatResponse } from '../../types';
import { geminiService } from '../../services/geminiService';
import { PaperClipIcon } from '../../constants';

const initialMessage: Message = { 
    id: '1', 
    text: "Hello, I'm your personal AI health assistant. You can ask me about symptoms, medications, or any other health-related questions. How can I help you today?", 
    sender: 'ai', 
    avatar: 'https://picsum.photos/id/10/40/40', 
    timestamp: Date.now() 
};


const ChatScreen: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [quickReplies, setQuickReplies] = useState<string[]>([]);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  useEffect(() => {
    geminiService.startChat();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isLoading, quickReplies]);

  const handleSend = async (messageToSend?: string) => {
    const currentInput = messageToSend || input;
    if (currentInput.trim() === '' || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: currentInput,
      sender: 'user',
      avatar: 'https://picsum.photos/id/1005/40/40',
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setQuickReplies([]);
    setIsLoading(true);

    try {
        const response: ChatResponse = await geminiService.sendMessage(currentInput);
        
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: response.text,
          sender: 'ai',
          avatar: 'https://picsum.photos/id/10/40/40',
          timestamp: Date.now(),
        };
        setMessages(prev => [...prev, aiMessage]);

        if (response.followUpQuestions && response.followUpQuestions.length > 0) {
          setQuickReplies(response.followUpQuestions.slice(0, 3)); // Show up to 3 quick replies
        }

        if (response.action === 'navigateToPharmacy') {
            setTimeout(() => navigate('/pharmacy'), 500);
        }
        if (response.action === 'navigateToFindDoctor') {
             setTimeout(() => navigate('/find-doctor'), 500);
        }

    } catch (error) {
        const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: "Sorry, something went wrong. Please try again.",
            sender: 'ai',
            avatar: 'https://picsum.photos/id/10/40/40',
            timestamp: Date.now(),
        };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleQuickReply = (reply: string) => {
    handleSend(reply);
  };
  
  const handleAttach = () => {
    const imageMessage: Message = {
      id: Date.now().toString(),
      text: '',
      sender: 'user',
      avatar: 'https://picsum.photos/id/1005/40/40',
      timestamp: Date.now(),
      imageUrl: 'https://picsum.photos/seed/attachment/300/200',
    };
    setMessages(prev => [...prev, imageMessage]);
  };
  
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <header className="flex-shrink-0 bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700">
        <div className="px-4 h-16 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="text-slate-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-slate-100">AI Assistant</h1>
          <div className="w-6"></div>
        </div>
      </header>

      <div className="flex-grow p-4 overflow-y-auto">
        <div className="space-y-2">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`flex items-end gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <img src={msg.avatar} alt={msg.sender} className="w-8 h-8 rounded-full" />
                  <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${msg.sender === 'user' ? 'bg-emerald-500 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>
                     {msg.text && <p className="text-sm whitespace-pre-wrap">{msg.text}</p>}
                     {msg.imageUrl && (
                        <img src={msg.imageUrl} alt="attachment" className={`rounded-lg max-w-full h-auto ${msg.text ? 'mt-2' : ''}`} />
                     )}
                  </div>
                </div>
                 <p className="text-xs text-slate-500 mt-1 px-12">{formatTimestamp(msg.timestamp)}</p>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-3 justify-start">
               <img src="https://picsum.photos/id/10/40/40" alt="AI" className="w-8 h-8 rounded-full" />
                <div className="bg-slate-700 px-4 py-3 rounded-2xl rounded-bl-none">
                    <div className="flex items-center space-x-1">
                        <span className="h-2 w-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-emerald-400 rounded-full animate-bounce"></span>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {quickReplies.length > 0 && (
        <div className="flex-shrink-0 px-4 pt-2 pb-1 flex gap-2 overflow-x-auto">
            {quickReplies.map((reply, index) => (
                <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="flex-shrink-0 bg-slate-700 text-emerald-300 text-sm font-semibold px-4 py-2 rounded-full hover:bg-slate-600 transition"
                >
                    {reply}
                </button>
            ))}
        </div>
      )}

      <div className="flex-shrink-0 p-4 bg-slate-900 border-t border-slate-700">
        <div className="flex items-center bg-slate-800 rounded-full p-1">
          <button onClick={handleAttach} className="p-2 text-slate-400 hover:text-white">
              <PaperClipIcon className="h-6 w-6" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-grow bg-transparent text-white px-2 py-2 focus:outline-none"
            disabled={isLoading}
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || input.trim() === ''}
            className="bg-emerald-500 text-white rounded-full p-2.5 disabled:bg-slate-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;