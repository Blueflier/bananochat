# Motion Canvas Fix Attempt - 2026-02-12

## Problem
Canvas renders completely empty. Root cause identified as type mismatch in CanvasPanel.tsx where `makeProject()` (returns `ProjectSettings`) was being passed to `new Presenter()` (expects `Project` instance).

## Solution Attempted
Use single Presenter initialized from bootstrapped project, with scene switching via slide navigation.

---

## Changes Made

### 1. Fixed Slide Name Uniqueness (All 16 Scene Files)

**Problem**: Duplicate slide names across scenes caused navigation ambiguity.

**Files Modified**:

#### src/motion/scenes/micrograd.tsx
```typescript
// Changed all 11 slides:
'init' → 'micrograd:init'
'create-b' → 'micrograd:create-b'
'multiply-ab' → 'micrograd:multiply-ab'
'add-c-10' → 'micrograd:add-c-10'
'create-f' → 'micrograd:create-f'
'multiply-df' → 'micrograd:multiply-df'
'backprop-L' → 'micrograd:backprop-L'
'backprop-df' → 'micrograd:backprop-df'
'backprop-c10' → 'micrograd:backprop-c10'
'backprop-ab' → 'micrograd:backprop-ab'
'complete' → 'micrograd:complete'
```

#### src/motion/scenes/gpt-a2-tokenization.tsx
```typescript
// Changed 5 slides:
'load-docs' → 'gpt-a2-tokenization:load-docs'
'build-vocab' → 'gpt-a2-tokenization:build-vocab'
'add-bos' → 'gpt-a2-tokenization:add-bos'
'tokenize' → 'gpt-a2-tokenization:tokenize'
'show-ids' → 'gpt-a2-tokenization:show-ids'
```

#### src/motion/scenes/gpt-b1-value.tsx
```typescript
'create' → 'gpt-b1-value:create'
'forward' → 'gpt-b1-value:forward'
'topo-sort' → 'gpt-b1-value:topo-sort'
'backward' → 'gpt-b1-value:backward'
'gradients' → 'gpt-b1-value:gradients'
```

#### src/motion/scenes/gpt-c2-weights.tsx
```typescript
'config' → 'gpt-c2-weights:config'
'embeddings' → 'gpt-c2-weights:embeddings'
'attention' → 'gpt-c2-weights:attention'
'mlp' → 'gpt-c2-weights:mlp'
'lm-head' → 'gpt-c2-weights:lm-head'
```

#### src/motion/scenes/gpt-d1-linear.tsx
```typescript
'setup' → 'gpt-d1-linear:setup'
'weights' → 'gpt-d1-linear:weights'
'multiply' → 'gpt-d1-linear:multiply'
'result' → 'gpt-d1-linear:result'
```

#### src/motion/scenes/gpt-d2-softmax.tsx
```typescript
'logits' → 'gpt-d2-softmax:logits'
'subtract-max' → 'gpt-d2-softmax:subtract-max'
'exp' → 'gpt-d2-softmax:exp'
'normalize' → 'gpt-d2-softmax:normalize'
```

#### src/motion/scenes/gpt-d3-rmsnorm.tsx
```typescript
'input' → 'gpt-d3-rmsnorm:input'
'mean-square' → 'gpt-d3-rmsnorm:mean-square'
'scale' → 'gpt-d3-rmsnorm:scale'
'normalize' → 'gpt-d3-rmsnorm:normalize'
```

#### src/motion/scenes/gpt-e1-embeddings.tsx
```typescript
'token-id' → 'gpt-e1-embeddings:token-id'
'tok-lookup' → 'gpt-e1-embeddings:tok-lookup'
'pos-lookup' → 'gpt-e1-embeddings:pos-lookup'
'add' → 'gpt-e1-embeddings:add'
```

#### src/motion/scenes/gpt-e3-qkv.tsx
```typescript
'input' → 'gpt-e3-qkv:input'
'query' → 'gpt-e3-qkv:query'
'key' → 'gpt-e3-qkv:key'
'value' → 'gpt-e3-qkv:value'
```

#### src/motion/scenes/gpt-e5-attn-scores.tsx
```typescript
'setup' → 'gpt-e5-attn-scores:setup'
'dot-product' → 'gpt-e5-attn-scores:dot-product'
'scale' → 'gpt-e5-attn-scores:scale'
'scores' → 'gpt-e5-attn-scores:scores'
```

#### src/motion/scenes/gpt-e6-attn-softmax.tsx
```typescript
'scores' → 'gpt-e6-attn-softmax:scores'
'softmax' → 'gpt-e6-attn-softmax:softmax'
'weights' → 'gpt-e6-attn-softmax:weights'
'visualize' → 'gpt-e6-attn-softmax:visualize'
```

#### src/motion/scenes/gpt-e7-attn-aggregate.tsx
```typescript
'weights' → 'gpt-e7-attn-aggregate:weights'
'values' → 'gpt-e7-attn-aggregate:values'
'weighted-sum' → 'gpt-e7-attn-aggregate:weighted-sum'
'output' → 'gpt-e7-attn-aggregate:output'
```

#### src/motion/scenes/gpt-e11-mlp.tsx
```typescript
'input' → 'gpt-e11-mlp:input'
'expand' → 'gpt-e11-mlp:expand'
'relu' → 'gpt-e11-mlp:relu'
'project' → 'gpt-e11-mlp:project'
'residual' → 'gpt-e11-mlp:residual'
```

#### src/motion/scenes/gpt-f5-loss.tsx
```typescript
'logits' → 'gpt-f5-loss:logits'
'softmax' → 'gpt-f5-loss:softmax'
'target' → 'gpt-f5-loss:target'
'neg-log' → 'gpt-f5-loss:neg-log'
```

#### src/motion/scenes/gpt-f8-adam.tsx
```typescript
'gradient' → 'gpt-f8-adam:gradient'
'first-moment' → 'gpt-f8-adam:first-moment'
'second-moment' → 'gpt-f8-adam:second-moment'
'bias-correct' → 'gpt-f8-adam:bias-correct'
'update' → 'gpt-f8-adam:update'
```

#### src/motion/scenes/gpt-g2-generation.tsx
```typescript
'start' → 'gpt-g2-generation:start'
'forward' → 'gpt-g2-generation:forward'
'sample' → 'gpt-g2-generation:sample'
'append' → 'gpt-g2-generation:append'
'repeat' → 'gpt-g2-generation:repeat'
```

---

### 2. Updated Scene Metadata

#### src/motion/lib/steps.ts
Updated all MICROGRAD step definitions to use prefixed slide names:

```typescript
export const STEPS: Step[] = [
  {index: 0, slideName: 'micrograd:init', lineIndex: 0, label: 'Create a = Value(2.0)'},
  {index: 1, slideName: 'micrograd:create-b', lineIndex: 1, label: 'Create b = Value(-3.0)'},
  {index: 2, slideName: 'micrograd:multiply-ab', lineIndex: 2, label: 'c = a * b = -6.0'},
  {index: 3, slideName: 'micrograd:add-c-10', lineIndex: 3, label: 'd = c + 10 = 4.0'},
  {index: 4, slideName: 'micrograd:create-f', lineIndex: 4, label: 'Create f = Value(-2.0)'},
  {index: 5, slideName: 'micrograd:multiply-df', lineIndex: 5, label: 'L = d * f = -8.0'},
  {index: 6, slideName: 'micrograd:backprop-L', lineIndex: 6, label: 'L.grad = 1.0'},
  {index: 7, slideName: 'micrograd:backprop-df', lineIndex: 6, label: 'd.grad = -2.0, f.grad = 4.0'},
  {index: 8, slideName: 'micrograd:backprop-c10', lineIndex: 6, label: 'c.grad = -2.0'},
  {index: 9, slideName: 'micrograd:backprop-ab', lineIndex: 6, label: 'a.grad = 6.0, b.grad = -4.0'},
  {index: 10, slideName: 'micrograd:complete', lineIndex: 6, label: 'All gradients computed'},
];
```

#### src/motion/lib/scenes.ts
Updated all 15 GPT scene step definitions with prefixed slide names. Example:

```typescript
export const GPT_A2_TOKENIZATION: AnimationScene = {
  id: 'gpt-a2-tokenization',
  name: 'A2. Tokenization',
  description: 'Converting text to discrete token IDs',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-a2-tokenization:load-docs', lineIndex: 0, label: 'Load dataset'},
    {index: 1, slideName: 'gpt-a2-tokenization:build-vocab', lineIndex: 1, label: 'Build character vocabulary'},
    {index: 2, slideName: 'gpt-a2-tokenization:add-bos', lineIndex: 2, label: 'Add BOS (Beginning of Sequence) token'},
    {index: 3, slideName: 'gpt-a2-tokenization:tokenize', lineIndex: 3, label: 'Tokenize example text'},
    {index: 4, slideName: 'gpt-a2-tokenization:show-ids', lineIndex: 4, label: 'Show token IDs'},
  ],
  // ... rest of config
};
```

(Applied same pattern to all 15 GPT scenes)

---

### 3. Refactored CanvasPanel.tsx

#### BEFORE:
```typescript
import {useEffect, useRef} from 'react';
import {Presenter, Vector2, makeProject} from '@motion-canvas/core';
import {useVisualizationStore} from '../store/useVisualizationStore';
import {getSceneById} from '../motion/lib/scenes';
import {getSceneModule} from '../motion/lib/sceneRegistry';

export default function CanvasPanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const presenterRef = useRef<Presenter | null>(null);

  const currentSceneId = useVisualizationStore(s => s.currentSceneId);
  const setPresenter = useVisualizationStore(s => s.setPresenter);
  const setCurrentStep = useVisualizationStore(s => s.setCurrentStep);
  const setSlides = useVisualizationStore(s => s.setSlides);
  const setInfo = useVisualizationStore(s => s.setInfo);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clean up existing presenter
    if (presenterRef.current) {
      presenterRef.current.abort();
      presenterRef.current = null;
    }

    // Always clear the container before creating new presenter
    containerRef.current.innerHTML = '';

    // Create new presenter
      // Get the current scene metadata
      const scene = getSceneById(currentSceneId);
      const startSlide = scene?.steps[0]?.slideName ?? 'init';

      // Load the scene module from the static registry
      const loadScene = () => {
        const sceneModule = getSceneModule(currentSceneId);

        if (!sceneModule) {
          console.error(`Scene not found: ${currentSceneId}`);
          return;
        }

        // Create a project with only this scene
        const singleSceneProject = makeProject({
          scenes: [sceneModule],
        });

        const presenter = new Presenter(singleSceneProject);
        presenterRef.current = presenter;

        // Mount the presenter's canvas into our DOM
        const canvas = presenter.stage.finalBuffer;
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.objectFit = 'contain';
        containerRef.current!.appendChild(canvas);

        setPresenter(presenter);

        // Listen for slide list changes
        presenter.onSlidesChanged.subscribe(slides => {
          setSlides(slides);
        });

        // Listen for presenter info changes (tracks current slide)
        presenter.onInfoChanged.subscribe(info => {
          setInfo(info);
          // Map slide index to step index
          if (info.index !== null) {
            setCurrentStep(info.index);
          }
        });

        // Start presenting
        presenter.present({
          name: currentSceneId,
          fps: 60,
          size: new Vector2(1920, 1080),
          resolutionScale: 1,
          colorSpace: 'srgb',
          background: '#010409',
          slide: startSlide,
        });
      };

      loadScene();

    return () => {
      // Cleanup when effect re-runs or component unmounts
      if (presenterRef.current) {
        presenterRef.current.abort();
        presenterRef.current = null;
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [currentSceneId]);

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
```

#### AFTER:
```typescript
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
    presenter.onSlidesChanged.subscribe(slides => {
      setSlides(slides);
    });

    presenter.onInfoChanged.subscribe(info => {
      setInfo(info);
      if (info.index !== null) {
        setCurrentStep(info.index);
      }
    });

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

    // Navigate to that slide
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
```

**Key Changes**:
1. Removed `makeProject` and `getSceneModule` imports
2. Added direct import of bootstrapped `project`
3. Split into two separate useEffect hooks:
   - First effect: Initializes presenter once on mount with empty dependency array
   - Second effect: Handles scene switching by navigating to slides when `currentSceneId` changes
4. Uses `presenter.requestSlide()` instead of recreating the presenter

---

### 4. Files Deleted

- `src/motion/lib/sceneRegistry.ts` - No longer needed

---

## Build Results

```bash
npm run build
```

**Output**:
```
> micrograd-viz@1.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 1170 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.67 kB │ gzip:   0.44 kB
dist/assets/index-4s1dEZv8.css    4.15 kB │ gzip:   1.39 kB
dist/assets/index-Dc_8r7QN.js   394.24 kB │ gzip: 122.94 kB
✓ built in 1.38s
```

**Status**: ✅ Build successful, no TypeScript errors

---

## Files Modified Summary

### Scene Files (16 total)
1. `src/motion/scenes/micrograd.tsx` - 11 slide names prefixed
2. `src/motion/scenes/gpt-a2-tokenization.tsx` - 5 slide names prefixed
3. `src/motion/scenes/gpt-b1-value.tsx` - 5 slide names prefixed
4. `src/motion/scenes/gpt-c2-weights.tsx` - 5 slide names prefixed
5. `src/motion/scenes/gpt-d1-linear.tsx` - 4 slide names prefixed
6. `src/motion/scenes/gpt-d2-softmax.tsx` - 4 slide names prefixed
7. `src/motion/scenes/gpt-d3-rmsnorm.tsx` - 4 slide names prefixed
8. `src/motion/scenes/gpt-e1-embeddings.tsx` - 4 slide names prefixed
9. `src/motion/scenes/gpt-e3-qkv.tsx` - 4 slide names prefixed
10. `src/motion/scenes/gpt-e5-attn-scores.tsx` - 4 slide names prefixed
11. `src/motion/scenes/gpt-e6-attn-softmax.tsx` - 4 slide names prefixed
12. `src/motion/scenes/gpt-e7-attn-aggregate.tsx` - 4 slide names prefixed
13. `src/motion/scenes/gpt-e11-mlp.tsx` - 5 slide names prefixed
14. `src/motion/scenes/gpt-f5-loss.tsx` - 4 slide names prefixed
15. `src/motion/scenes/gpt-f8-adam.tsx` - 5 slide names prefixed
16. `src/motion/scenes/gpt-g2-generation.tsx` - 5 slide names prefixed

### Metadata Files (2 total)
17. `src/motion/lib/steps.ts` - Updated MICROGRAD step definitions
18. `src/motion/lib/scenes.ts` - Updated all 15 GPT scene step definitions

### Component Files (1 total)
19. `src/components/CanvasPanel.tsx` - Complete refactor to use single presenter

### Files Deleted (1 total)
20. `src/motion/lib/sceneRegistry.ts` - Removed

---

## Total Changes
- **19 files modified**
- **1 file deleted**
- **76 slide names updated** (11 micrograd + 65 GPT)
- **Build successful**: No TypeScript errors

---

## Expected Behavior (if working)
1. Canvas renders on initial load showing micrograd scene
2. Dropdown allows switching between all 16 scenes
3. Each scene starts at step 0
4. Step navigation works within scenes
5. No empty canvas
6. No memory leaks

---

## Status
❌ **Still not working** - Canvas still empty after changes

## Next Steps for Debugging
1. Check browser console for errors
2. Verify `project.ts` is properly exporting the bootstrapped project
3. Check if `presenter.requestSlide()` is the correct API for scene navigation
4. Inspect Motion Canvas documentation for proper Presenter usage
5. Add console.log statements to track presenter initialization
6. Check if slides are being registered correctly in the project
