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

  setScene: (sceneId: string) => void;
  setPresenter: (presenter: Presenter) => void;
  setCurrentStep: (step: number) => void;
  setSlides: (slides: Slide[]) => void;
  setInfo: (info: PresenterInfo) => void;
  setNeedsReload: (needs: boolean) => void;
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

  setScene: (sceneId) => {
    set({currentSceneId: sceneId, currentStep: 0, needsReload: true});
  },

  setPresenter: (presenter) => set({presenter}),
  setCurrentStep: (step) => set({currentStep: step}),
  setSlides: (slides) => set({slides}),
  setInfo: (info) => set({info}),
  setNeedsReload: (needs) => set({needsReload: needs}),

  next: () => {
    const {currentStep, presenter, currentSceneId} = get();
    const scene = getSceneById(currentSceneId);
    if (!presenter || !scene || currentStep >= scene.steps.length - 1) return;
    presenter.resume();
  },

  prev: () => {
    const {currentStep, presenter} = get();
    if (!presenter || currentStep <= 0) return;
    presenter.requestPreviousSlide();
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
