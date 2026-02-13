import {useEffect, useRef} from 'react';

interface TestConsoleProps {
  logs: string[];
  onClear?: () => void;
}

export default function TestConsole({logs, onClear}: TestConsoleProps) {
  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: '#1c1e26',
    }}>
      <div style={{
        padding: '10px',
        borderBottom: '1px solid #2d3142',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <h3 style={{margin: 0, color: '#fff', fontSize: '14px'}}>Console Output</h3>
        <button
          onClick={onClear}
          style={{
            padding: '5px 10px',
            background: '#2d3142',
            color: '#fff',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer',
          }}
        >
          Clear
        </button>
      </div>
      <div
        ref={consoleRef}
        style={{
          flex: 1,
          padding: '10px',
          fontFamily: 'monospace',
          fontSize: '12px',
          color: '#a8b2c1',
          overflowY: 'auto',
          whiteSpace: 'pre-wrap',
        }}
      >
        {logs.length === 0 ? (
          <div style={{color: '#6c757d'}}>No logs yet...</div>
        ) : (
          logs.map((log, idx) => (
            <div key={idx} style={{marginBottom: '2px'}}>
              {log}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
