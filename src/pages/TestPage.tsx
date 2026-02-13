import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import TestCanvas from '../components/TestCanvas';
import TestConsole from '../components/TestConsole';
import testProject from '../motion/test-project';

// Debug logging
console.log('[TestPage] testProject:', testProject);
console.log('[TestPage] testProject.name:', testProject.name);
console.log('[TestPage] testProject.scenes:', testProject.scenes);
console.log('[TestPage] scenes length:', testProject.scenes?.length);

interface Scenario {
  id: string;
  name: string;
  description: string;
  sceneFile: string;
  expectedBehavior: string[];
}

const scenarios: Scenario[] = [
  {
    id: 'test01',
    name: '01: Simple Circle',
    description: 'Basic rendering test - verify Motion Canvas works at all',
    sceneFile: 'test-01-simple-circle.tsx',
    expectedBehavior: [
      'Red circle appears in center',
      'Circle fades in over 1 second',
      'Canvas background is dark (#010409)',
      'No errors in console',
    ],
  },
  {
    id: 'test02',
    name: '02: Multi-Slide',
    description: 'Test slide navigation with beginSlide()',
    sceneFile: 'test-02-multi-slide.tsx',
    expectedBehavior: [
      'Circle starts red',
      'Slide 1 → 2: Circle turns green',
      'Slide 2 → 3: Circle turns blue',
      'Next/Prev buttons work',
      '3 total slides registered',
    ],
  },
  {
    id: 'test03',
    name: '03: Text Animation',
    description: 'Test Txt component rendering',
    sceneFile: 'test-03-text-animation.tsx',
    expectedBehavior: [
      'Text types in: "Hello, Motion Canvas!"',
      'Text is white monospace font',
      'Slide 2 → 3: Text changes to teal color',
      'Smooth character-by-character animation',
    ],
  },
  {
    id: 'test04',
    name: '04: Presenter Debug',
    description: 'Full diagnostic logging of Presenter events',
    sceneFile: 'test-04-presenter-debug.tsx',
    expectedBehavior: [
      'Console logs scene initialization',
      'Console logs each slide transition',
      'Slide counter updates correctly',
      'Box color changes per slide',
      '4 total slides',
    ],
  },
  {
    id: 'test05',
    name: '05: Micrograd Copy',
    description: 'Exact copy of working micrograd scene',
    sceneFile: 'test-05-micrograd-copy.tsx',
    expectedBehavior: [
      'If this works but main app micrograd broken → problem in CanvasPanel',
      'If this also broken → problem in scene code',
      'Should match main app behavior exactly',
      'Graph nodes appear one by one',
    ],
  },
];

export default function TestPage() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(scenarios[0]);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#0d1117',
      color: '#fff',
    }}>
      {/* Header */}
      <div style={{
        padding: '15px 20px',
        background: '#161b22',
        borderBottom: '1px solid #30363d',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <h1 style={{margin: 0, fontSize: '20px'}}>
          🧪 Motion Canvas Test Page
        </h1>
        <Link
          to="/"
          style={{
            color: '#58a6ff',
            textDecoration: 'none',
            padding: '8px 16px',
            background: '#21262d',
            borderRadius: '6px',
          }}
        >
          ← Back to Main App
        </Link>
      </div>

      {/* Scenario Selector */}
      <div style={{
        padding: '15px 20px',
        background: '#0d1117',
        borderBottom: '1px solid #30363d',
      }}>
        <div style={{marginBottom: '10px', fontSize: '14px', color: '#8b949e'}}>
          Select Test Scenario:
        </div>
        <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
          {scenarios.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => {
                setSelectedScenario(scenario);
                clearLogs();
                addLog(`Switched to scenario: ${scenario.name}`);
              }}
              style={{
                padding: '10px 15px',
                background: selectedScenario.id === scenario.id ? '#238636' : '#21262d',
                color: '#fff',
                border: selectedScenario.id === scenario.id ? '1px solid #2ea043' : '1px solid #30363d',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: selectedScenario.id === scenario.id ? 'bold' : 'normal',
              }}
            >
              {scenario.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{flex: 1, display: 'flex', overflow: 'hidden'}}>
        {/* Left: Scenario Info */}
        <div style={{
          width: '350px',
          background: '#0d1117',
          borderRight: '1px solid #30363d',
          padding: '20px',
          overflowY: 'auto',
        }}>
          <h2 style={{marginTop: 0, fontSize: '16px', color: '#58a6ff'}}>
            {selectedScenario.name}
          </h2>
          <p style={{color: '#8b949e', fontSize: '14px'}}>
            {selectedScenario.description}
          </p>

          <div style={{marginTop: '20px'}}>
            <h3 style={{fontSize: '14px', color: '#fff', marginBottom: '10px'}}>
              📄 Scene File:
            </h3>
            <code style={{
              display: 'block',
              padding: '8px',
              background: '#161b22',
              borderRadius: '6px',
              fontSize: '12px',
              color: '#79c0ff',
            }}>
              {selectedScenario.sceneFile}
            </code>
          </div>

          <div style={{marginTop: '20px'}}>
            <h3 style={{fontSize: '14px', color: '#fff', marginBottom: '10px'}}>
              ✅ Expected Behavior:
            </h3>
            <ul style={{
              margin: 0,
              paddingLeft: '20px',
              fontSize: '13px',
              color: '#8b949e',
            }}>
              {selectedScenario.expectedBehavior.map((item, idx) => (
                <li key={idx} style={{marginBottom: '8px'}}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div style={{
            marginTop: '30px',
            padding: '15px',
            background: '#1c2128',
            borderRadius: '6px',
            border: '1px solid #30363d',
          }}>
            <h3 style={{fontSize: '14px', color: '#f0883e', marginTop: 0}}>
              🔍 Debugging Checklist:
            </h3>
            <ul style={{
              margin: 0,
              paddingLeft: '20px',
              fontSize: '12px',
              color: '#8b949e',
            }}>
              <li>Check console for errors</li>
              <li>Verify canvas is not empty</li>
              <li>Test slide navigation buttons</li>
              <li>Compare with expected behavior</li>
              <li>Check TestConsole output below</li>
            </ul>
          </div>
        </div>

        {/* Right: Canvas + Console */}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
          {/* Canvas */}
          <div style={{flex: 2, minHeight: 0}}>
            <TestCanvas
              key={selectedScenario.id}
              project={testProject}
              onLog={addLog}
            />
          </div>

          {/* Console */}
          <div style={{flex: 1, minHeight: '200px', borderTop: '1px solid #30363d'}}>
            <TestConsole logs={logs} onClear={clearLogs} />
          </div>
        </div>
      </div>
    </div>
  );
}
