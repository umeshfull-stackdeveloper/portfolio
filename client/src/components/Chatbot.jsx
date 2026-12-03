import { useState, useEffect, useRef } from 'react';
let chatbotMsgId = 100;
import { MessageSquare, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { VERIFIED_STATS } from '../data/portfolioData';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi there! I'm Umesh's AI Assistant. How can I help you find information about his experience, skills, or projects today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickQuestions = [
    "Tell me about Umesh's skills",
    "What internships has he done?",
    "Show featured projects",
    "How can I contact him?",
    "Download his Resume"
  ];

  const getBotResponse = (input) => {
    const text = input.toLowerCase();
    if (text.includes('skill') || text.includes('tech') || text.includes('languages') || text.includes('stack') || text.includes('security')) {
      return "Umesh is a Java Full Stack Developer & B.Tech CSE (Cyber Security) student skilled in Java, Spring Boot, React.js, Node.js, Express.js, REST APIs, JDBC, MySQL, MongoDB, Git/GitHub, and secure coding fundamentals (OWASP Top 10, Input Validation, CORS, HTTP Headers).";
    }
    if (text.includes('internship') || text.includes('experience') || text.includes('work') || text.includes('eduskills') || text.includes('codesoft') || text.includes('thiranx')) {
      return `Umesh has completed/enrolled in ${VERIFIED_STATS.internshipsCompleted} internships:\n1. ThiranX — Full Stack Development Intern\n2. EduSkills Foundation — Prompt Engineering for AI Intern (AICTE–EduSkills)\n3. CodeSoft — Python Programming Intern\n\nHe also holds ${VERIFIED_STATS.certificationsEarned} verified certifications including Qualcomm 5G, NPTEL Cyber Security and Privacy (IIT Madras), Oracle AI Database, Deloitte Cyber Job Simulation, TCS iON, and EduSkills.`;
    }
    if (text.includes('project') || text.includes('portfolio') || text.includes('apps')) {
      return "Umesh has built 15+ completed projects, including:\n- Personal Portfolio Website (React, Node.js, Express, MongoDB)\n- Student Management System (Java, MySQL, JDBC)\n- Online Food Ordering System (MERN Stack)\n- Task Management Application (MERN Stack)\n\nCheck out the Projects section for full case studies and GitHub links!";
    }
    if (text.includes('contact') || text.includes('email') || text.includes('phone') || text.includes('call') || text.includes('reach') || text.includes('hire')) {
      return "You can reach Umesh directly via:\n- Email: dunnaumesh2006@gmail.com\n- Phone: +91 8143211258\n- Location: Palasa, Andhra Pradesh, India\n\nOr submit a message using the Contact Form at the bottom of the page!";
    }
    if (text.includes('resume') || text.includes('cv') || text.includes('pdf') || text.includes('download')) {
      return "You can preview Umesh's resume in the Resume section or click the 'Download Resume' / 'Download PDF' buttons in the Hero, Navbar, or Resume sections.";
    }
    if (text.includes('hello') || text.includes('hi') || text.includes('hey') || text.includes('greetings')) {
      return "Hello! How can I help you explore Umesh's developer qualifications?";
    }
    return "Thank you for asking! I can share details on Umesh's skills, Cyber Security background, internships, projects, certifications, resume, or contact information.";
  };

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: ++chatbotMsgId,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot thinking and typing
    setTimeout(() => {
      const responseText = getBotResponse(text);
      const botMsg = {
        id: ++chatbotMsgId,
        sender: 'bot',
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999 }}>
      {/* Floating Trigger Bubble */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            onClick={() => setIsOpen(true)}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'var(--accent-gradient)',
              border: 'none',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(var(--accent-rgb), 0.35)',
              zIndex: 100
            }}
            aria-label="Open chat assistant"
          >
            <MessageSquare size={26} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window (Framer Motion Animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="glass"
            style={{
              width: '380px',
              height: '520px',
              borderRadius: '24px',
              border: '1px solid var(--border-color)',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-secondary)'
            }}
          >
            {/* Header */}
            <div style={{
              background: 'var(--accent-gradient)',
              padding: '1.25rem 1.5rem',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  boxShadow: '0 0 10px #10b981',
                  animation: 'pulseGlow 2s infinite'
                }}></div>
                <div>
                  <h4 style={{ fontWeight: 800, fontSize: '0.98rem', margin: 0, fontFamily: 'var(--font-display)' }}>Umesh's AI Assistant</h4>
                  <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>Recruiter Support Bot</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'}
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Area */}
            <div style={{
              flexGrow: 1,
              padding: '1.5rem 1.25rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              backgroundColor: 'var(--bg-secondary)',
              transition: 'background-color var(--transition-normal)'
            }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '82%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}
                >
                  <div style={{
                    padding: '0.85rem 1.15rem',
                    borderRadius: msg.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                    backgroundColor: msg.sender === 'user' ? 'var(--accent)' : 'var(--bg-tertiary)',
                    color: msg.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
                    fontSize: '0.88rem',
                    lineHeight: 1.45,
                    whiteSpace: 'pre-line',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                    border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)'
                  }}>
                    {msg.text}
                  </div>
                  <span style={{
                    fontSize: '0.65rem',
                    color: 'var(--text-muted)',
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    margin: '4px 6px 0 6px',
                    fontWeight: 500
                  }}>
                    {msg.time}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div style={{
                  alignSelf: 'flex-start',
                  display: 'flex',
                  gap: '4px',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '20px 20px 20px 4px',
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)'
                }}>
                  <span className="typing-dot" style={{ animationDelay: '0ms' }}></span>
                  <span className="typing-dot" style={{ animationDelay: '200ms' }}></span>
                  <span className="typing-dot" style={{ animationDelay: '400ms' }}></span>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Click Questions */}
            <div style={{
              padding: '0.75rem 0.5rem',
              display: 'flex',
              gap: '0.5rem',
              overflowX: 'auto',
              backgroundColor: 'var(--bg-primary)',
              borderTop: '1px solid var(--border-color)',
              scrollbarWidth: 'none',
              whiteSpace: 'nowrap'
            }}>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    padding: '0.4rem 0.85rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'all var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.backgroundColor = 'rgba(var(--accent-rgb), 0.06)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Panel */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              style={{
                display: 'flex',
                padding: '0.85rem 1rem',
                backgroundColor: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border-color)',
                gap: '0.75rem',
                alignItems: 'center'
              }}
            >
              <input
                type="text"
                placeholder="Ask me something..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isTyping}
                style={{
                  flexGrow: 1,
                  padding: '0.65rem 1.15rem',
                  borderRadius: '14px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-tertiary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all var(--transition-fast)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '14px',
                  backgroundColor: inputValue.trim() ? 'var(--accent)' : 'var(--border-color)',
                  border: 'none',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .typing-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--text-muted);
          display: inline-block;
          animation: chatBounce 1.4s infinite ease-in-out both;
        }
        @keyframes chatBounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
          70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        @media (max-width: 480px) {
          div[style*="width: 380px"] {
            width: calc(100vw - 2rem) !important;
            height: 480px !important;
            right: 1rem !important;
            bottom: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;
