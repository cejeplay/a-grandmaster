import { Component, StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

interface ErrorBoundaryState {
  error: Error | null;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <main
          style={{
            maxWidth: 520,
            margin: '80px auto',
            padding: 24,
            background: '#181a1e',
            border: '1px solid rgba(226,214,190,0.2)',
            borderRadius: 12,
            color: '#eee8dc',
            fontFamily: 'sans-serif',
          }}
        >
          <h2 style={{ marginBottom: 10 }}>畫面狀態需要重新整理</h2>
          <p style={{ color: '#979083', fontSize: 14, marginBottom: 16 }}>
            {this.state.error.message}
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 18px',
              borderRadius: 8,
              border: 'none',
              background: '#c4472f',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            立即重新載入
          </button>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
