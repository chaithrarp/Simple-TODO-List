import { useState } from 'react'
import styled from '@emotion/styled'
import { motion, AnimatePresence } from 'framer-motion'

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const Container = styled.div`
  min-height: 100vh;
  width: 100%;
  padding: 2rem;
  background: #fff;
  background-image: linear-gradient(#ffe5b4 1px, transparent 1px);
  background-size: 100% 2rem;
  box-shadow: inset 0 0 100px rgba(255, 183, 69, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
`

const NotebookPage = styled.div`
  width: 100%;
  max-width: 800px;
  min-height: 100%;
  padding: 3rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 0;
  box-shadow: 
    0 0 0 1px #ffb845,
    2px 0 15px rgba(0, 0, 0, 0.1);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 3rem;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #ff9f1c;
    opacity: 0.3;
  }
`

const Title = styled.h1`
  color: #ff9f1c;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  font-family: 'Courier New', Courier, monospace;
  letter-spacing: 2px;
`

const Input = styled.input`
  width: 100%;
  padding: 0.8rem 1rem;
  border: none;
  border-bottom: 2px solid #ffb845;
  font-size: 1.1rem;
  background: transparent;
  transition: all 0.3s ease;
  font-family: 'Courier New', Courier, monospace;
  margin-left: 2rem;

  &:focus {
    outline: none;
    border-color: #ff9f1c;
  }

  &::placeholder {
    color: #ffb84580;
  }
`

const TodoItem = styled(motion.div)<{ completed: boolean }>`
  display: flex;
  align-items: center;
  padding: 1rem;
  margin: 1rem 0;
  margin-left: 2rem;
  background: transparent;
  border-bottom: 1px dashed #ffb84540;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 184, 69, 0.05);
  }

  span {
    margin-left: 1rem;
    text-decoration: ${props => props.completed ? 'line-through' : 'none'};
    color: ${props => props.completed ? '#888' : '#333'};
    flex: 1;
    font-family: 'Courier New', Courier, monospace;
  }
`

const Emoji = styled.div`
  font-size: 1.5rem;
  margin-right: 0.5rem;
`

const DeleteButton = styled.button`
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #ff6b6b;
  padding: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    color: #ff4444;
  }
`

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  const gameEmojis = ['🎮', '🎲', '🎯', '🎪', '🎨', '🎭', '🎪', '🎢', '🎡'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInput('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <Container>
      <NotebookPage>
        <Title>✨ Daily Tasks ✨</Title>
        
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write your task here..."
          />
        </form>

        <AnimatePresence>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              completed={todo.completed}
              onClick={() => toggleTodo(todo.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
            >
              <Emoji>
                {gameEmojis[Math.floor(Math.random() * gameEmojis.length)]}
              </Emoji>
              <span>{todo.text}</span>
              <DeleteButton onClick={(e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
              }}>
                🗑️
              </DeleteButton>
            </TodoItem>
          ))}
        </AnimatePresence>
      </NotebookPage>
    </Container>
  );
}

export default App
