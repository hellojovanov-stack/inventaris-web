import { AiTaskComposer } from './components/AiTaskComposer';

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: '40px auto', padding: 16 }}>
      <h2>Inventaris AI</h2>
      <AiTaskComposer onApply={(data) => console.log('Parsed task:', data)} />
    </main>
  );
}