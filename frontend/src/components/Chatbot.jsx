import React, { useState, useRef, useEffect } from 'react';
import { FiMessageCircle, FiX } from 'react-icons/fi';

const faqList = [
  { question: 'What are your delivery hours?', answer: 'We deliver from 11:00 AM to 11:00 PM, 7 days a week.' },
  { question: 'Do you offer vegetarian pizzas?', answer: 'Yes! We offer a variety of vegetarian and vegan options.' },
  { question: 'Can I track my order?', answer: 'Yes. Once your order is placed, you’ll receive a tracking link.' },
  { question: 'Are there any current discounts?', answer: 'Use code PIZZA20 to get 20% off your order today!' },
  { question: 'What payment methods do you accept?', answer: 'We accept credit/debit cards, UPI, PayPal, and cash on delivery.' }
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setMessages([
        { sender: 'bot', text: "Hi! I'm ByteBite Assistant. How can I help you today?" }
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFaqClick = (faq) => {
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: faq.question },
      { sender: 'bot', text: faq.answer }
    ]);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 bg-red-500 text-white p-3 rounded-full shadow-lg hover:bg-red-600 transition-transform"
      >
        <FiMessageCircle size={20} />
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-[90%] max-w-sm bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-red-500 text-white px-4 py-3 flex items-center justify-between">
            <div className="font-semibold text-base">ByteBite FAQ</div>
            <button onClick={() => setIsOpen(false)}>
              <FiX size={18} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gray-50 max-h-60">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`px-4 py-2 rounded-lg max-w-[80%] text-sm ${
                    msg.sender === 'user'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-white border text-gray-800'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* FAQ Buttons */}
          <div className="border-t bg-white p-3 space-y-2">
            {faqList.map((faq, i) => (
              <button
                key={i}
                onClick={() => handleFaqClick(faq)}
                className="w-full text-left text-sm bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-md transition-colors"
              >
                {faq.question}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
