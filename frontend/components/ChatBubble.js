export default function ChatBubble({ message }) {
  const isUser = message.sender === 'user';
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      marginBottom: '10px' 
    }}>
      <div style={{
        maxWidth: '75%',
        padding: '12px 16px',
        borderRadius: '15px',
        background: isUser ? '#3498db' : '#ecf0f1',
        color: isUser ? 'white' : '#2c3e50',
        borderBottomRightRadius: isUser ? '2px' : '15px',
        borderBottomLeftRadius: isUser ? '15px' : '2px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
      }}>
        {message.text}
      </div>
    </div>
  );
}