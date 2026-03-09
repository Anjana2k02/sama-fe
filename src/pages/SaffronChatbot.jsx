import React, { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  Loader,
  AlertCircle,
  CheckCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5001/api";

export default function SaffronChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [apiHealth, setApiHealth] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Check API health
  const checkApiHealth = async () => {
    try {
      const response = await fetch(`${API_URL}/health`);
      if (!response.ok) throw new Error("API health check failed");
      const data = await response.json();
      setApiHealth(data);
      return data.status === "healthy";
    } catch (err) {
      console.error("Health check error:", err);
      setApiHealth({ status: "unhealthy" });
      return false;
    }
  };

  const createSession = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // First check if API is healthy
      const isHealthy = await checkApiHealth();
      if (!isHealthy) {
        throw new Error(
          "API server is not responding. Please make sure the backend is running on http://localhost:5000"
        );
      }

      const response = await fetch(`${API_URL}/session/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create session");
      }

      const data = await response.json();
      setSessionId(data.session_id);

      setMessages([
        {
          type: "bot",
          text: "Hello! 👋 I'm your Big Onion Knowledge Assistant. I can help you with:\n\n• Big Onion cultivation and farming\n• Health benefits and medicinal properties\n• Quality grades and grading standards\n• Pricing and market information\n• Cooking and culinary uses\n• Storage and handling tips\n\nFeel free to ask me anything about big onion!",
          timestamp: new Date(),
        },
      ]);

      setIsConnecting(false);
    } catch (err) {
      setError(err.message);
      setIsConnecting(false);
      console.error("Session creation error:", err);

      // Add error message to chat
      setMessages([
        {
          type: "system",
          text: `Unable to connect to the chatbot server. Please ensure:\n\n1. Backend server is running (python app.py)\n2. Server is accessible at ${API_URL}\n3. No firewall is blocking the connection\n\nError: ${err.message}`,
          timestamp: new Date(),
        },
      ]);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !sessionId || isLoading) return;

    const userMessage = {
      type: "user",
      text: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);
    setIsTyping(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          session_id: sessionId,
          question: inputMessage,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to get response");
      }

      const data = await response.json();

      setIsTyping(false);

      const botMessage = {
        type: "bot",
        text: data.answer,
        timestamp: new Date(),
        messageCount: data.message_count,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setIsTyping(false);
      setError(err.message);
      console.error("Chat error:", err);

      // Add error message to chat
      const errorMessage = {
        type: "error",
        text: `Sorry, I encountered an error: ${err.message}. Please try again.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = async () => {
    setIsOpen(true);
    if (!sessionId) {
      await createSession();
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleRestart = async () => {
    setMessages([]);
    setSessionId(null);
    setError(null);
    setApiHealth(null);
    await createSession();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="fixed z-50 bottom-6 right-6">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="relative p-4 text-white transition-all duration-300 transform rounded-full shadow-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:shadow-3xl hover:scale-110 group animate-bounce hover:animate-none"
          aria-label="Open chat"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute w-4 h-4 bg-green-500 border-2 border-white rounded-full -top-1 -right-1 animate-pulse"></span>
          <div className="absolute right-0 px-3 py-2 mb-2 text-sm text-white transition-opacity bg-gray-900 rounded-lg shadow-lg opacity-0 bottom-full group-hover:opacity-100 whitespace-nowrap">
            💬 Ask about Saffron
            <div className="absolute bottom-0 w-2 h-2 transform rotate-45 translate-y-1/2 bg-gray-900 right-4"></div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-96 h-[600px] flex flex-col overflow-hidden border border-gray-200 animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between p-4 text-white shadow-lg bg-gradient-to-r from-orange-500 to-red-600">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Big Onion Expert</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-xs text-white/90">
                    {isConnecting
                      ? "Connecting..."
                      : apiHealth?.status === "healthy"
                      ? "Online"
                      : sessionId
                      ? "Connected"
                      : "Ready"}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {sessionId && (
                <button
                  onClick={handleRestart}
                  className="p-2 transition-colors rounded-full hover:bg-white/20"
                  aria-label="Restart conversation"
                  title="Start new conversation"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={handleClose}
                className="p-2 transition-colors rounded-full hover:bg-white/20"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Connection Status Banner */}
          {apiHealth && (
            <div
              className={`px-4 py-2 text-xs flex items-center space-x-2 ${
                apiHealth.status === "healthy"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {apiHealth.status === "healthy" ? (
                <>
                  <CheckCircle className="w-3 h-3" />
                  <span>
                    Connected • Using{" "}
                    {apiHealth.using_local_models ? "local" : "cloud"} models
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3 h-3" />
                  <span>Connection issue • Check backend server</span>
                </>
              )}
            </div>
          )}

          {/* Messages Container */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
                    message.type === "user"
                      ? "bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-br-none"
                      : message.type === "error"
                      ? "bg-red-50 text-red-800 border border-red-200 rounded-bl-none"
                      : message.type === "system"
                      ? "bg-yellow-50 text-yellow-800 border border-yellow-200 rounded-lg"
                      : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">
                    {message.text}
                  </p>
                  <div
                    className={`flex items-center justify-between mt-2 text-xs ${
                      message.type === "user"
                        ? "text-white/70"
                        : "text-gray-500"
                    }`}
                  >
                    <span>{formatTime(message.timestamp)}</span>
                    {message.messageCount && (
                      <span className="ml-2">#{message.messageCount}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="px-4 py-3 bg-white border border-gray-200 rounded-bl-none shadow-sm rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">Thinking...</span>
                  </div>
                </div>
              </div>
            )}

            {/* Error Display */}
            {error && !isConnecting && (
              <div className="flex justify-center">
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex items-start space-x-2 max-w-[90%]">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-700">
                      Connection Error
                    </p>
                    <p className="mt-1 text-xs text-red-600">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-end space-x-2">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  isConnecting
                    ? "Connecting..."
                    : !sessionId
                    ? "Waiting for connection..."
                    : "Ask me about saffron..."
                }
                rows="2"
                className="flex-1 px-4 py-3 text-sm transition-all duration-200 border border-gray-300 resize-none rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                disabled={isLoading || !sessionId || isConnecting}
              />
              <button
                onClick={sendMessage}
                disabled={
                  !inputMessage.trim() ||
                  isLoading ||
                  !sessionId ||
                  isConnecting
                }
                className="p-3 text-white transition-all duration-200 transform shadow-lg bg-gradient-to-r from-orange-500 to-red-600 rounded-xl hover:from-orange-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 hover:shadow-xl"
                aria-label="Send message"
              >
                {isLoading ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
            <div className="flex items-center justify-between px-1 mt-2">
              <p className="text-xs text-gray-500">
                Press Enter to send • Shift+Enter for new line
              </p>
              <p className="text-xs text-gray-400">Powered by AI</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
