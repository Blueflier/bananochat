import {useEffect, useRef} from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import '../styles/prism-theme.css';
import './CodePanel.css';
import {useVisualizationStore, getActiveLineIndex} from '../store/useVisualizationStore';
import {getSceneById} from '../motion/lib/scenes';
import AnimationSelector from './AnimationSelector';

export default function CodePanel() {
  const currentStep = useVisualizationStore(s => s.currentStep);
  const currentSceneId = useVisualizationStore(s => s.currentSceneId);
  const codeRef = useRef<HTMLElement>(null);

  const scene = getSceneById(currentSceneId);
  const activeLineIndex = getActiveLineIndex(currentSceneId, currentStep);
  const codeLines = scene?.codeLines ?? [];
  const stepLabel = scene?.steps[currentStep]?.label ?? '';

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [currentSceneId, codeLines]);

  return (
    <div className="code-panel">
      <div className="code-header">
        <AnimationSelector />
        <span className="code-step-badge">{stepLabel}</span>
      </div>
      <div className="code-container">
        {codeLines.map((line, i) => (
          <div
            key={i}
            className={`code-line ${i === activeLineIndex ? 'code-line--active' : ''}`}
          >
            <span className="code-line-number">{i + 1}</span>
            <code
              className="language-python"
              dangerouslySetInnerHTML={{
                __html: Prism.highlight(line, Prism.languages.python, 'python'),
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
