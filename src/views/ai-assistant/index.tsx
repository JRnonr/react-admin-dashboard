import React, { useMemo } from 'react';
import { ChatInterface, type Message } from '@velvetdesign/ui';
import '@velvetdesign/ui/style.css';
import useAuthStore from '../../store/auth';
import styles from './styles.module.css';
import { processUserMessage } from './assistant';

const AIAssistant: React.FC = () => {
  const { user } = useAuthStore();

  const initialMessages: Message[] = useMemo(() => ([
    { id: '1', content: '你好！我是AI助手，有什么可以帮助你的吗？比如员工查询', type: 'assistant', timestamp: new Date() }
  ]), []);

  const handleSendMessage = async (text: string) => {
    const reply = await processUserMessage(text);
    return reply;
  };

  const renderMessage = (msg: Message) => (
    <div className={`chat-message chat-message--${msg.type}`} key={msg.id}>
      <div className="chat-message__avatar">
        {msg.type === 'user'
          ? (user?.avatar
              ? <img src={user.avatar} alt="avatar" style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
              : '👤')
          : '🤖'}
      </div>
      <div className="chat-message__content">
        <div className="chat-message__text">
          {msg.content}
          {msg.isTyping && <span className="chat-message__typing-indicator">|</span>}
        </div>
        <div className="chat-message__timestamp">{msg.timestamp.toLocaleTimeString()}</div>
      </div>
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.fillWidth}>
          <ChatInterface
            placeholder="输入你的问题..."
            initialMessages={initialMessages}
            onSendMessage={handleSendMessage}
            renderMessage={renderMessage}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>
    </div>
  );
};

export default AIAssistant; 