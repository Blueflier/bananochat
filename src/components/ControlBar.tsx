import {useEffect, useCallback} from 'react';
import {useVisualizationStore, getTotalSteps} from '../store/useVisualizationStore';
import {getSceneById} from '../motion/lib/scenes';
import './ControlBar.css';

export default function ControlBar() {
  const currentStep = useVisualizationStore(s => s.currentStep);
  const currentSceneId = useVisualizationStore(s => s.currentSceneId);
  const info = useVisualizationStore(s => s.info);
  const next = useVisualizationStore(s => s.next);
  const prev = useVisualizationStore(s => s.prev);
  const goToStep = useVisualizationStore(s => s.goToStep);

  const scene = getSceneById(currentSceneId);
  const totalSteps = getTotalSteps(currentSceneId);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    },
    [next, prev],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const step = scene?.steps[currentStep];
  const hasNext = info?.hasNext ?? currentStep < totalSteps - 1;
  const hasPrev = info?.hasPrevious ?? currentStep > 0;
  const maxSlide = totalSteps > 0 ? totalSteps - 1 : 0;
  const totalCodeLines = scene?.codeLines.length ?? 0;

  return (
    <div className="control-bar">
      <button
        className="control-btn"
        onClick={prev}
        disabled={!hasPrev}
        title="Previous step (Left arrow)"
      >
        &#9664; Prev
      </button>

      <div className="control-slider-area">
        <input
          type="range"
          className="control-slider"
          min={0}
          max={maxSlide}
          value={currentStep}
          onChange={e => goToStep(Number(e.target.value))}
        />
        <div className="control-info">
          <span className="control-line">
            Line {(step?.lineIndex ?? 0) + 1} / {totalCodeLines}
          </span>
          <span className="control-step">
            Step {currentStep + 1} / {totalSteps}
          </span>
        </div>
      </div>

      <button
        className="control-btn"
        onClick={next}
        disabled={!hasNext}
        title="Next step (Right arrow / Space)"
      >
        Next &#9654;
      </button>
    </div>
  );
}
