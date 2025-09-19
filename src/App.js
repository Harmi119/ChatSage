import React, { useState, useEffect, useRef } from 'react';

const App = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [wisdomStreak, setWisdomStreak] = useState(0);
  const [streakVisible, setStreakVisible] = useState(false);
  const messagesEndRef = useRef(null);

  
  const adviceDatabase = {
    greetings: [
      "Hello! I'm your wisdom companion. What's on your mind today?",
      "Hi there! Ready to explore some life wisdom together?",
      "Welcome! I'm here to chat and share some insights. What would you like to talk about?",
      "Hey! Great to see you. What's something you'd like advice or perspective on?"
    ],
    motivation: [
      "Success is not final, failure is not fatal: it is the courage to continue that counts. Every setback is a setup for a comeback!",
      "The only way to do great work is to love what you do. Passion is the fuel that drives excellence.",
      "Believe you can and you're halfway there. Your mindset is your most powerful tool.",
      "Don't watch the clock; do what it does. Keep going, one step at a time.",
      "The future belongs to those who believe in the beauty of their dreams. Dream big, then make it happen!",
      "It is during our darkest moments that we must focus to see the light. Every challenge carries the seed of opportunity.",
      "Your limitation—it's only your imagination. The biggest barriers are often the ones we create in our minds."
    ],
    life: [
      "Life is what happens to you while you're busy making other plans. Embrace the unexpected moments.",
      "The purpose of our lives is to be happy. But remember, happiness is a practice, not a destination.",
      "Life is really simple, but we insist on making it complicated. Sometimes the best solution is the simplest one.",
      "Life is 10% what happens to you and 90% how you react to it. You always have the power to choose your response.",
      "The only true wisdom is in knowing you know nothing. Stay curious, keep learning.",
      "Life isn't about finding yourself. Life is about creating yourself, day by day.",
      "Yesterday is history, tomorrow is a mystery, today is a gift. That's why they call it the present."
    ],
    relationships: [
      "The best relationships are built on trust, communication, and mutual respect. These are the foundation stones.",
      "Love is not about possession, it's about appreciation. True love gives freedom while providing security.",
      "A successful relationship requires falling in love many times, always with the same person.",
      "The greatest gift you can give someone is your time and attention. Presence is the ultimate present.",
      "Kindness is a language which the deaf can hear and the blind can see. It's universal and powerful.",
      "The most important thing in communication is hearing what isn't said. Listen with your heart, not just your ears.",
      "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage."
    ],
    career: [
      "Choose a job you love, and you will never have to work a day in your life. Passion transforms labor into love.",
      "Success is walking from failure to failure with no loss of enthusiasm. Resilience is your superpower.",
      "The way to get started is to quit talking and begin doing. Action beats intention every time.",
      "Opportunities don't happen. You create them through preparation, persistence, and courage.",
      "Don't be afraid to give up the good to go for the great. Sometimes the biggest risk is not taking one.",
      "The expert in anything was once a beginner. Every master was once a disaster who never gave up.",
      "Your career is a marathon, not a sprint. Pace yourself and enjoy the journey."
    ],
    health: [
      "Your body is your temple. Keep it pure and clean for the soul to reside in.",
      "Small, consistent habits compound into extraordinary results. Start with just 10 minutes today.",
      "The groundwork for all happiness is good health. Invest in yourself first.",
      "Sleep isn't a luxury, it's a necessity. Your brain and body repair themselves during rest.",
      "Movement is medicine. Even a short walk can change your entire day.",
      "What you eat in private, you wear in public. Nourish your body with intention."
    ],
    learning: [
      "Learn something new every day, even if it's just for 15 minutes. Consistency beats intensity.",
      "The more that you read, the more things you will know. The more that you learn, the more places you'll go.",
      "Education is not preparation for life; education is life itself. Keep growing, keep learning.",
      "The expert in anything was once a beginner. Every pro was once an amateur who never quit.",
      "Teach what you learn. Explaining concepts to others solidifies your own understanding.",
      "Curiosity is the engine of achievement. Ask questions, explore, wonder."
    ],
    stress: [
      "You can't control what happens to you, but you can control how you react. That's where your power lies.",
      "Stress is caused by being 'here' but wanting to be 'there.' Practice presence.",
      "Take time to make your soul happy. Self-care isn't selfish, it's necessary.",
      "Breathe deeply. This moment will pass. You are stronger than you think.",
      "Sometimes you need to step outside, get some air, and remind yourself of who you are and where you want to be.",
      "Peace comes from within. Don't seek it without. The calm you seek is already inside you."
    ],
    confidence: [
      "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.",
      "Confidence is not 'they will like me.' Confidence is 'I'll be fine if they don't.'",
      "You are enough, just as you are. Your worth isn't determined by others' opinions.",
      "Courage isn't the absence of fear, it's feeling the fear and doing it anyway.",
      "The way you speak to yourself matters. Be your own best friend, not your worst enemy.",
      "Self-confidence is the best outfit, rock it and own it. You have everything you need within you."
    ]
  };

  const botPersonality = {
    supportive: [
      "I hear you, and that sounds really challenging. You're not alone in feeling this way.",
      "That's a great question! I'm glad you're thinking about this.",
      "I understand why you'd feel that way. Your feelings are completely valid.",
      "You're being really thoughtful about this. That shows wisdom.",
      "Thanks for sharing that with me. I appreciate your openness."
    ],
    encouraging: [
      "You've got this! I believe in your ability to handle whatever comes your way.",
      "Every step forward, no matter how small, is still progress. Keep going!",
      "You're stronger than you realize. Trust yourself.",
      "I love that you're thinking about growth and improvement!",
      "Your awareness of this issue is already a huge step forward."
    ],
    thoughtful: [
      "That's something worth reflecting on. What feels most important to you right now?",
      "Interesting perspective! Have you considered looking at it from another angle?",
      "Sometimes the best insights come from sitting with difficult questions.",
      "What does your intuition tell you about this situation?",
      "That reminds me of something wise I once heard..."
    ]
  };

  useEffect(() => {
    const welcomeMessage = {
      id: Date.now(),
      text: adviceDatabase.greetings[Math.floor(Math.random() * adviceDatabase.greetings.length)],
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    updateWisdomStreak();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const updateWisdomStreak = () => {
    const streak = Math.floor(Math.random() * 15) + 1;
    setWisdomStreak(streak);
    setTimeout(() => setStreakVisible(true), 1000);
  };

  const getResponseCategory = (message) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'greetings';
    }
    if (lowerMessage.includes('motivat') || lowerMessage.includes('inspire') || lowerMessage.includes('discourag')) {
      return 'motivation';
    }
    if (lowerMessage.includes('life') || lowerMessage.includes('meaning') || lowerMessage.includes('purpose')) {
      return 'life';
    }
    if (lowerMessage.includes('relationship') || lowerMessage.includes('love') || lowerMessage.includes('friend') || lowerMessage.includes('family')) {
      return 'relationships';
    }
    if (lowerMessage.includes('work') || lowerMessage.includes('job') || lowerMessage.includes('career') || lowerMessage.includes('boss')) {
      return 'career';
    }
    if (lowerMessage.includes('health') || lowerMessage.includes('exercise') || lowerMessage.includes('diet') || lowerMessage.includes('sleep')) {
      return 'health';
    }
    if (lowerMessage.includes('learn') || lowerMessage.includes('study') || lowerMessage.includes('school') || lowerMessage.includes('education')) {
      return 'learning';
    }
    if (lowerMessage.includes('stress') || lowerMessage.includes('anxious') || lowerMessage.includes('worry') || lowerMessage.includes('overwhelm')) {
      return 'stress';
    }
    if (lowerMessage.includes('confidence') || lowerMessage.includes('self-esteem') || lowerMessage.includes('doubt') || lowerMessage.includes('believe')) {
      return 'confidence';
    }
    
    return ['motivation', 'life', 'relationships'][Math.floor(Math.random() * 3)];
  };

  const generateBotResponse = (userMessage) => {
    const category = getResponseCategory(userMessage);
    const personalityResponses = Object.values(botPersonality).flat();
    
    let response = '';
    if (Math.random() > 0.6) {
      const personalityResponse = personalityResponses[Math.floor(Math.random() * personalityResponses.length)];
      response = personalityResponse + ' ';
    }
    
    const mainAdvice = adviceDatabase[category][Math.floor(Math.random() * adviceDatabase[category].length)];
    response += mainAdvice;
    
    if (Math.random() > 0.7) {
      const followUps = [
        " What's your take on that?",
        " How does that resonate with you?",
        " Does that help with what you're thinking about?",
        " What part of that feels most relevant to your situation?",
        " I'd love to hear your thoughts on this."
      ];
      response += followUps[Math.floor(Math.random() * followUps.length)];
    }
    
    return response;
  };

  const shareToSocialMedia = (quote, platform) => {
    const shareText = `💡 "${quote}" \n\n#Wisdom #ChatSage #DailyInspiration #LifeAdvice`;
    const encodedText = encodeURIComponent(shareText);
    
    let shareUrl = '';
    
    switch (platform) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodedText}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodedText}`;
        break;
      case 'instagram':
        navigator.clipboard.writeText(shareText).then(() => {
          alert('Quote copied to clipboard! You can now paste it in your Instagram story or post.');
        }).catch(() => {
          alert('Unable to copy to clipboard. Please manually copy this quote to share on Instagram.');
        });
        return;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const sendMessage = async () => {
    if (!inputValue.trim()) return;
    
    const userMessage = {
      id: Date.now(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateBotResponse(userMessage.text),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1500); 
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getStreakMessage = (streak) => {
    if (streak === 1) return "🎉 Welcome to your wisdom journey!";
    if (streak < 5) return `🔥 Wisdom Streak: ${streak} Days`;
    if (streak < 10) return `🔥 Amazing! ${streak} Days Strong!`;
    return `🚀 Wisdom Master: ${streak} Days!`;
  };

  const getStreakColor = (streak) => {
    if (streak < 5) return 'rgba(255, 165, 0, 0.9)';
    if (streak < 10) return 'rgba(255, 69, 0, 0.9)';
    return 'rgba(138, 43, 226, 0.9)';
  };

  const appStyle = {
    height: '100vh',
    background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://static.vecteezy.com/system/resources/previews/027/776/370/non_2x/abstract-chatbot-ai-artificial-intelligence-chatbot-ai-is-a-software-application-used-to-chat-with-humans-with-network-technology-on-a-blue-background-vector.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  };

  const headerStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: 'none',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
    padding: '15px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    color: '#ffffff'
  };

  const chatContainerStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '800px',
    margin: '0 auto',
    width: '100%',
    height: 'calc(100vh - 140px)'
  };

  const messagesContainerStyle = {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  };

  const messageStyle = (sender) => ({
    maxWidth: '80%',
    alignSelf: sender === 'user' ? 'flex-end' : 'flex-start',
    background: sender === 'user' 
      ? 'rgba(59, 130, 246, 0.8)' 
      : 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: sender === 'user' ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
    padding: '12px 16px',
    color: '#ffffff',
    textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)',
    fontSize: '14px',
    lineHeight: '1.4',
    wordBreak: 'break-word'
  });

  const shareButtonsStyle = {
    display: 'flex',
    gap: '8px',
    marginTop: '10px',
    paddingTop: '8px',
    borderTop: '1px solid rgba(255, 255, 255, 0.2)'
  };

  const shareButtonStyle = {
    background: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(5px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '15px',
    padding: '6px 10px',
    color: '#ffffff',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  };

  const socialLogoStyle = {
    width: '16px',
    height: '16px',
    objectFit: 'contain'
  };

  const inputContainerStyle = {
    padding: '15px 20px',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-end'
  };

  const textareaStyle = {
    flex: 1,
    minHeight: '20px',
    maxHeight: '100px',
    padding: '12px 16px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(5px)',
    color: '#ffffff',
    fontSize: '14px',
    resize: 'none',
    outline: 'none',
    fontFamily: 'inherit'
  };

  const sendButtonStyle = {
    background: isTyping ? 'rgba(156, 163, 175, 0.5)' : 'rgba(59, 130, 246, 0.8)',
    backdropFilter: 'blur(5px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '50%',
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: isTyping ? 'not-allowed' : 'pointer',
    color: '#ffffff',
    fontSize: '18px',
    transition: 'all 0.3s ease'
  };

  const typingIndicatorStyle = {
    maxWidth: '80%',
    alignSelf: 'flex-start',
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '20px 20px 20px 5px',
    padding: '12px 16px',
    color: '#ffffff',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const streakBadgeStyle = {
    background: getStreakColor(wisdomStreak),
    backdropFilter: 'blur(8px)',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '20px',
    padding: '6px 12px',
    color: '#ffffff',
    textShadow: '0 2px 4px rgba(0, 0, 0, 0.7)',
    fontSize: '12px',
    fontWeight: '600',
    opacity: streakVisible ? 1 : 0,
    transition: 'all 0.8s ease'
  };

  return (
    <>
      <style>{`
        textarea::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }
        textarea:focus {
          border-color: rgba(255, 255, 255, 0.5);
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.2);
        }
        
        *::-webkit-scrollbar {
          width: 6px;
        }
        *::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }
        *::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 3px;
        }
        *::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        
        .share-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-1px);
        }
        
        @keyframes dots {
          0%, 20% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }
        
        .typing-dot {
          animation: dots 1.5s infinite;
        }
        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }
      `}</style>
      
      <div style={appStyle}>
        <div style={headerStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>🤖</span>
            <div>
              <h1 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>ChatSage</h1>
              <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>Your personal advice companion</p>
            </div>
          </div>
          
          {wisdomStreak > 0 && (
            <div style={streakBadgeStyle}>
              {getStreakMessage(wisdomStreak)}
            </div>
          )}
        </div>
        
        <div style={chatContainerStyle}>
          <div style={messagesContainerStyle}>
            {messages.map((message) => (
              <div key={message.id} style={messageStyle(message.sender)}>
                {message.text}
                {message.sender === 'bot' && (
                  <div style={shareButtonsStyle}>
                    <button 
                      className="share-btn"
                      style={shareButtonStyle}
                      onClick={() => shareToSocialMedia(message.text, 'whatsapp')}
                    >
                      😍 WhatsApp
                    </button>
                    <button 
                      className="share-btn"
                      style={shareButtonStyle}
                      onClick={() => shareToSocialMedia(message.text, 'facebook')}
                    >
                      😆 Facebook
                    </button>
                    <button 
                      className="share-btn"
                      style={shareButtonStyle}
                      onClick={() => shareToSocialMedia(message.text, 'instagram')}
                    >
                      😁 Instagram
                    </button>
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div style={typingIndicatorStyle}>
                <span>Thinking</span>
                <span className="typing-dot">.</span>
                <span className="typing-dot">.</span>
                <span className="typing-dot">.</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          <div style={inputContainerStyle}>
            <textarea
              style={textareaStyle}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything... (motivation, relationships, career, life advice)"
              disabled={isTyping}
              rows="1"
            />
            <button
              style={sendButtonStyle}
              onClick={sendMessage}
              disabled={isTyping || !inputValue.trim()}
            >
              {isTyping ? '⏳' : '📤'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;