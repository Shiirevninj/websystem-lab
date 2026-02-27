// team2/components/SubmissionChat.jsx
// Chat component for submission discussions

import React, { useState, useEffect, useRef } from 'react';
import { getUserById, getChatsBySubmission } from '../utils/mockData';
import { formatDateTime } from '../utils/formatDate';
import { Editor } from '@tinymce/tinymce-react';

export const SubmissionChat = ({ submissionId, currentUserId }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Load messages
    const chats = getChatsBySubmission(submissionId);
    setMessages(chats);
  }, [submissionId]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim()) return;

    setIsSending(true);

    // Mock sending message
    const mockMessage = {
      id: Date.now(),
      submission_id: submissionId,
      sender_id: currentUserId,
      message: newMessage,
      created_at: new Date().toISOString(),
      is_read: false
    };

    setMessages([...messages, mockMessage]);
    setNewMessage('');
    setIsSending(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50 bg-slate-700/30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-white">Харилцаа</h3>
            <p className="text-sm text-slate-400">
              {messages.length} мессеж
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="h-96 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-slate-700/50 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="text-slate-400 text-sm">Харилцаа байхгүй байна</p>
            <p className="text-slate-500 text-xs mt-1">Эхний мессежээ илгээнэ үү</p>
          </div>
        ) : (
          messages.map((msg) => {
            const sender = getUserById(msg.sender_id);
            const isCurrentUser = msg.sender_id === currentUserId;
            const isTeacher = sender?.role_id === 1;

            return (
              <div
                key={msg.id}
                className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-xl ${isCurrentUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  {/* Avatar */}
                  <img
                    src={sender?.picture}
                    alt={sender?.first_name}
                    className="w-10 h-10 rounded-full border-2 border-slate-600 flex-shrink-0"
                  />

                  {/* Message Bubble */}
                  <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}>
                    {/* Sender Name & Role */}
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-semibold text-slate-300">
                        {sender?.first_name} {sender?.last_name}
                      </span>
                      {isTeacher && (
                        <span className="px-2 py-0.5 bg-orange-500/20 text-orange-300 text-xs rounded-full border border-orange-500/30">
                          Багш
                        </span>
                      )}
                    </div>

                    {/* Message Content */}
                    <div
                      className={`px-4 py-3 rounded-2xl ${isCurrentUser
                        ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-tr-sm'
                        : 'bg-slate-700/50 text-slate-200 rounded-tl-sm'
                        }`}
                    >
                      <div
                        className="text-sm leading-relaxed prose prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: msg.message }}
                      />

                    </div>

                    {/* Timestamp */}
                    <span className="text-xs text-slate-500 mt-1">
                      {formatDateTime(msg.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-700/50 bg-slate-700/30">
        <div className="flex space-x-3">
          <div className="flex-1 bg-slate-700/50 border border-slate-600/50 rounded-xl overflow-hidden">
            <Editor
              value={newMessage}
              onEditorChange={(content) => setNewMessage(content)}
              init={{
                height: 120,
                menubar: false,
                skin: "oxide-dark",
                content_css: "dark",
                plugins: "lists link emoticons",
                toolbar:
                  "bold italic underline | bullist numlist | emoticons | undo redo",
                placeholder: "Мессеж бичих...",
              }}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={!newMessage.trim() || isSending}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSending ? (
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Enter дарж илгээх, Shift+Enter дарж шинэ мөр
        </p>
      </div>
    </div>
  );
};