import { useState } from 'react';

export interface ParsedTaskResult {
  title?: string;
  category?: string;
  quantity?: number;
  notes?: string;
  [key: string]: unknown;
}

interface AiTaskComposerProps {
  apiBaseUrl?: string;
  onApply?: (parsed: ParsedTaskResult) => void;
}

export function AiTaskComposer({
  apiBaseUrl = 'http://localhost:3000',
  onApply,
}: AiTaskComposerProps) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ParsedTaskResult | null>(null);

  async function handleParse() {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const token =
        localStorage.getItem('token') ||
        localStorage.getItem('access_token') ||
        '';
      const res = await fetch(`${apiBaseUrl}/ai/parse-task`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `HTTP ${res.status}`);
      }
      const data = (await res.json()) as ParsedTaskResult;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memproses AI');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: 16, borderRadius: 8 }}>
      <h3>AI Task Composer</h3>
      <textarea
        rows={3}
        style={{ width: '100%' }}
        placeholder="Contoh: Tambah 10 kayu meranti ke stok gudang A"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div style={{ marginTop: 8 }}>
        <button type="button" onClick={handleParse} disabled={loading}>
          {loading ? 'Memproses...' : 'Parse dengan AI'}
        </button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 12 }}>
          <pre>{JSON.stringify(result, null, 2)}</pre>
          {onApply && (
            <button type="button" onClick={() => onApply(result)}>
              Gunakan Hasil
            </button>
          )}
        </div>
      )}
    </div>
  );
}