import React, { useState } from 'react';

const AssistantModal = ({ open, onClose, user }) => {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState(
    'Я помогу вам выбрать вуз, понять условия поступления и найти программы обмена.'
  );
  const [isLoading, setIsLoading] = useState(false);

  if (!open) return null;

  const sendMessage = async () => {
    const text = message.trim();
    if (!text || isLoading) return;

    const token = localStorage.getItem('token'); // если хранишь иначе — поменяем

    setIsLoading(true);
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          message: text,
          context: { user },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.reply || data?.message || 'Ошибка ассистента');
      }

      setReply(
        data.reply ||
          'Я пока не знаю, как ответить, но обязательно научусь.'
      );
      setMessage('');
    } catch (e) {
      console.error('Assistant error:', e);
      setReply('Ошибка соединения с сервером ИИ.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window fade-in" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="badge">ИИ-наставник</div>
            <div className="modal-title">DataBuddy</div>
          </div>
          <button className="btn btn-outline" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          <p style={{ marginTop: 0, marginBottom: 8 }}>{reply}</p>
          <textarea
            rows="3"
            placeholder="Опишите свою ситуацию: баллы, город, направление..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
          />
        </div>
        <div className="modal-footer">
          <button
            className="btn btn-primary"
            onClick={sendMessage}
            disabled={isLoading || !message.trim()}
          >
            {isLoading ? 'Думаю...' : 'Спросить'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssistantModal;
