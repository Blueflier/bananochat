import {useEffect, useRef} from 'react';
import {Presenter, Vector2} from '@motion-canvas/core';
import {useVisualizationStore} from '../store/useVisualizationStore';
import {getSceneById} from '../motion/lib/scenes';
import project from '../motion/project';

export default function CanvasPanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const presenterRef = useRef<Presenter | null>(null);

  const currentSceneId = useVisualizationStore(s => s.currentSceneId);
  const setPresenter = useVisualizationStore(s => s.setPresenter);
  const setCurrentStep = useVisualizationStore(s => s.setCurrentStep);
  const setSlides = useVisualizationStore(s => s.setSlides);
  const setInfo = useVisualizationStore(s => s.setInfo);
  const setPresenterUnsubscribes = useVisualizationStore(s => s.setPresenterUnsubscribes);
  const cleanupPresenter = useVisualizationStore(s => s.cleanupPresenter);

  // Effect 1: Initialize presenter once on mount
  useEffect(() => {
    if (!containerRef.current) return;

    // Create presenter from the bootstrapped project (contains all 16 scenes)
    const presenter = new Presenter(project);
    presenterRef.current = presenter;

    // Mount canvas to DOM
    const canvas = presenter.stage.finalBuffer;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.objectFit = 'contain';
    containerRef.current.appendChild(canvas);

    setPresenter(presenter);

    // Subscribe to presenter events
    const slidesUnsub = presenter.onSlidesChanged.subscribe(slides => {
      setSlides(slides);
    });

    const infoUnsub = presenter.onInfoChanged.subscribe(info => {
      setInfo(info);
      if (info.index !== null) {
        setCurrentStep(info.index);
      }
    });

    // Store cleanup functions
    setPresenterUnsubscribes([slidesUnsub, infoUnsub]);

    // Start presentation with initial scene
    const initialScene = getSceneById(currentSceneId);
    const initialSlide = initialScene?.steps[0]?.slideName ?? 'micrograd:init';

    presenter.present({
      name: 'ml-viz',
      fps: 60,
      size: new Vector2(1920, 1080),
      resolutionScale: 1,
      colorSpace: 'srgb',
      background: '#010409',
      slide: initialSlide,
    });

    // Cleanup on unmount
    return () => {
      // Clean up subscriptions
      cleanupPresenter();

      if (presenterRef.current) {
        presenterRef.current.abort();
        presenterRef.current = null;
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []); // Empty deps - run once on mount

  // Effect 2: Handle scene switching
  useEffect(() => {
    const presenter = presenterRef.current;
    if (!presenter) return;

    // Get target scene metadata
    const scene = getSceneById(currentSceneId);
    if (!scene) {
      console.error(`Scene not found: ${currentSceneId}`);
      return;
    }

    // Get first slide of target scene (now with scene ID prefix)
    const firstSlide = scene.steps[0]?.slideName;
    if (!firstSlide) {
      console.error(`No slides found for scene: ${currentSceneId}`);
      return;
    }

    // Navigate to that slide (this will trigger onInfoChanged which updates currentStep)
    presenter.requestSlide(firstSlide);
  }, [currentSceneId]); // Run when scene ID changes

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#010409',
      }}
    />
  );
}
