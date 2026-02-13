import {create} from 'zustand';
import type {Presenter, PresenterInfo, Slide} from '@motion-canvas/core';
import {getSceneById} from '../motion/lib/scenes';

interface VisualizationState {
  currentSceneId: string;
  currentStep: number;
  presenter: Presenter | null;
  slides: Slide[];
  info: PresenterInfo | null;
  needsReload: boolean;
  presenterUnsubscribes: (() => void)[];
  isNavigating: boolean;

  setScene: (sceneId: string) => void;
  setPresenter: (presenter: Presenter) => void;
  setCurrentStep: (step: number) => void;
  setSlides: (slides: Slide[]) => void;
  setInfo: (info: PresenterInfo) => void;
  setNeedsReload: (needs: boolean) => void;
  setPresenterUnsubscribes: (unsubs: (() => void)[]) => void;
  cleanupPresenter: () => void;
  next: () => void;
  prev: () => void;
  goToStep: (step: number) => void;
}

export const useVisualizationStore = create<VisualizationState>((set, get) => ({
  currentSceneId: 'micrograd',
  currentStep: 0,
  presenter: null,
  slides: [],
  info: null,
  needsReload: false,
  presenterUnsubscribes: [],
  isNavigating: false,

  setScene: (sceneId) => {
    set({
      currentSceneId: sceneId,
      currentStep: 0,
      needsReload: true,
      info: null, // Reset presenter info to prevent stale state
    });
  },

  setPresenter: (presenter) => set({presenter}),

  setCurrentStep: (step) => {
    const {currentSceneId} = get();
    const scene = getSceneById(currentSceneId);
    if (!scene) {
      set({currentStep: 0});
      return;
    }
    // Clamp to [0, scene.steps.length - 1]
    const clampedStep = Math.max(0, Math.min(step, scene.steps.length - 1));
    set({currentStep: clampedStep});
  },

  setSlides: (slides) => set({slides}),
  setInfo: (info) => set({info}),
  setNeedsReload: (needs) => set({needsReload: needs}),

  setPresenterUnsubscribes: (unsubs) => set({presenterUnsubscribes: unsubs}),

  cleanupPresenter: () => {
    const {presenterUnsubscribes} = get();
    presenterUnsubscribes.forEach(unsub => unsub());
    set({presenterUnsubscribes: []});
  },

  next: () => {
    const {currentStep, presenter, currentSceneId, isNavigating} = get();
    if (isNavigating) return; // Debounce

    const scene = getSceneById(currentSceneId);
    if (!presenter || !scene || currentStep >= scene.steps.length - 1) return;

    set({isNavigating: true});
    presenter.resume();

    // Reset flag after animation completes (estimate 500ms)
    setTimeout(() => set({isNavigating: false}), 500);
  },

  prev: () => {
    const {currentStep, presenter, isNavigating} = get();
    if (isNavigating) return; // Debounce

    if (!presenter || currentStep <= 0) return;

    set({isNavigating: true});
    presenter.requestPreviousSlide();

    // Reset flag after animation completes (estimate 500ms)
    setTimeout(() => set({isNavigating: false}), 500);
  },

  goToStep: (step: number) => {
    const {presenter, slides, currentSceneId} = get();
    const scene = getSceneById(currentSceneId);
    if (!presenter || !scene || step < 0 || step >= scene.steps.length) return;
    const slide = slides[step];
    if (slide) {
      presenter.requestSlide(slide.id);
    }
  },
}));

/** Derive the active code line from the current step */
export function getActiveLineIndex(sceneId: string, step: number): number {
  const scene = getSceneById(sceneId);
  return scene?.steps[step]?.lineIndex ?? 0;
}

/** Get total steps for current scene */
export function getTotalSteps(sceneId: string): number {
  const scene = getSceneById(sceneId);
  return scene?.steps.length ?? 0;
}
