import { useState, useEffect, useRef } from 'react';
import { Topic, ChatMessage, supabase } from '../lib/supabase';
import { generateTutorResponse } from '../lib/openai';
import { Send, Loader2, ArrowLeft, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatInterfaceProps {
  topic: Topic;
  userId: string | null;
  onBack: () => void;
}

export function ChatInterface({ topic, userId, onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (userId) {
      loadChatHistory();
    } else {
      showWelcomeMessage();
    }
  }, [topic.id, userId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadChatHistory = async () => {
    if (!userId) return;

    const { data } = await supabase
      .from('chat_history')
      .select('*')
      .eq('topic_id', topic.id)
      .eq('user_id', userId)
      .order('created_at', { ascending: true });

    if (data && data.length > 0) {
      setMessages(data);
      setHasStarted(true);
    } else {
      showWelcomeMessage();
    }
  };

  const showWelcomeMessage = () => {
    const welcomeMsg: ChatMessage = {
      id: 'welcome',
      user_id: '',
      topic_id: topic.id,
      role: 'assistant',
      content: `Hi! I'm your physics tutor for **${topic.title}**.

${topic.description}

I can help you in several ways:
- 📚 **Detailed Lecture**: A comprehensive explanation with examples
- ⚡ **Quick Overview**: A concise summary of key concepts
- 🧮 **Practice Problems**: Work through problems together
- ✅ **Quiz Mode**: Test your understanding
- 🤔 **Questions**: Ask me anything about this topic!

What would you like to explore?`,
      created_at: new Date().toISOString()
    };
    setMessages([welcomeMsg]);
  };

  const handleStartOption = async (option: string) => {
    console.log('handleStartOption called withasdklfnaklsnflk');
    await handleSend(option);
    setHasStarted(true);
  };

  const handleSend = async (messageText?: string) => {
    console.log('handleSend called with:', messageText, 'input:', input, 'isLoading:', isLoading);
    const text = messageText || input.trim();
    console.log('text after processing:', text);
    if (!text || isLoading) {
      console.log('Early return - no text or loading');
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      user_id: userId || '',
      topic_id: topic.id,
      role: 'user',
      content: text,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    if (userId) {
      await supabase.from('chat_history').insert({
        user_id: userId,
        topic_id: topic.id,
        role: 'user',
        content: text
      });
    }

    try {
      console.log('ChatInterface: Starting to generate response');
      const conversationHistory = messages
        .filter(m => m.id !== 'welcome')
        .map(m => ({ role: m.role, content: m.content }));

      conversationHistory.push({ role: 'user', content: text });
      console.log('ChatInterface: Conversation history:', conversationHistory);
      console.log('ChatInterface: Topic title:', topic.title);
      console.log('ChatInterface: Topic content:', topic.content);

      const response = await generateTutorResponse(
        conversationHistory,
        topic.title,
        topic.content,
        undefined // userContext is optional
      );
      console.log('ChatInterface: Received response:', response);

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        user_id: userId || '',
        topic_id: topic.id,
        role: 'assistant',
        content: response,
        created_at: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMessage]);

      if (userId) {
        await supabase.from('chat_history').insert({
          user_id: userId,
          topic_id: topic.id,
          role: 'assistant',
          content: response
        });

        await supabase.from('user_progress').upsert({
          user_id: userId,
          topic_id: topic.id,
          status: 'in_progress',
          last_accessed: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{topic.title}</h2>
            <p className="text-sm text-gray-600">{topic.description}</p>
          </div>
          <div className="flex items-center gap-2 text-blue-600">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-medium">AI Tutor</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-900 shadow-sm border border-gray-100'
                }`}
              >
                <div className="text-sm leading-relaxed">
                  <ReactMarkdown
                    components={{
                      h1: ({children}) => <h1 className="font-bold text-2xl mt-4 mb-2">{children}</h1>,
                      h2: ({children}) => <h2 className="font-bold text-xl mt-4 mb-2">{children}</h2>,
                      h3: ({children}) => <h3 className="font-semibold text-lg mt-4 mb-2">{children}</h3>,
                      p: ({children}) => <p className="mb-2">{children}</p>,
                      ul: ({children}) => <ul className="list-disc ml-4 mb-2">{children}</ul>,
                      ol: ({children}) => <ol className="list-decimal ml-4 mb-2">{children}</ol>,
                      li: ({children}) => <li className="mb-1">{children}</li>,
                      strong: ({children}) => <strong className="font-semibold">{children}</strong>,
                      em: ({children}) => <em className="italic">{children}</em>,
                      code: ({children}) => <code className="bg-gray-100 px-1 py-0.5 rounded text-sm">{children}</code>,
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ))}

          {!hasStarted && messages.length === 1 && (
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => handleStartOption('Give me a detailed lecture on this topic')}
                className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-left"
              >
                <div className="text-2xl mb-2">📚</div>
                <div className="font-semibold text-gray-900 mb-1">Detailed Lecture</div>
                <div className="text-sm text-gray-600">In-depth explanation</div>
              </button>
              <button
                onClick={() => handleStartOption('Give me a quick overview of this topic')}
                className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-left"
              >
                <div className="text-2xl mb-2">⚡</div>
                <div className="font-semibold text-gray-900 mb-1">Quick Overview</div>
                <div className="text-sm text-gray-600">Key concepts summary</div>
              </button>
              <button
                onClick={() => handleStartOption('Give me some practice problems to work on')}
                className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-left"
              >
                <div className="text-2xl mb-2">🧮</div>
                <div className="font-semibold text-gray-900 mb-1">Practice Problems</div>
                <div className="text-sm text-gray-600">Work through exercises</div>
              </button>
              <button
                onClick={() => handleStartOption('Quiz me on this topic to test my understanding')}
                className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-left"
              >
                <div className="text-2xl mb-2">✅</div>
                <div className="font-semibold text-gray-900 mb-1">Quiz Mode</div>
                <div className="text-sm text-gray-600">Test understanding</div>
              </button>
            </div>
          )}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white rounded-2xl px-5 py-3 shadow-sm border border-gray-100">
                <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question or request help..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 font-medium"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
