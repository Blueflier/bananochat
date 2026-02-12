import {makeProject, bootstrap, MetaFile} from '@motion-canvas/core';
import type {Project} from '@motion-canvas/core';

// Import all scenes
import micrograd from './scenes/micrograd?scene';
import gptA2Tokenization from './scenes/gpt-a2-tokenization?scene';
import gptB1Value from './scenes/gpt-b1-value?scene';
import gptC2Weights from './scenes/gpt-c2-weights?scene';
import gptD1Linear from './scenes/gpt-d1-linear?scene';
import gptD2Softmax from './scenes/gpt-d2-softmax?scene';
import gptD3Rmsnorm from './scenes/gpt-d3-rmsnorm?scene';
import gptE1Embeddings from './scenes/gpt-e1-embeddings?scene';
import gptE3Qkv from './scenes/gpt-e3-qkv?scene';
import gptE5AttnScores from './scenes/gpt-e5-attn-scores?scene';
import gptE6AttnSoftmax from './scenes/gpt-e6-attn-softmax?scene';
import gptE7AttnAggregate from './scenes/gpt-e7-attn-aggregate?scene';
import gptE11Mlp from './scenes/gpt-e11-mlp?scene';
import gptF5Loss from './scenes/gpt-f5-loss?scene';
import gptF8Adam from './scenes/gpt-f8-adam?scene';
import gptG2Generation from './scenes/gpt-g2-generation?scene';

const settings = makeProject({
  scenes: [
    micrograd,
    gptA2Tokenization,
    gptB1Value,
    gptC2Weights,
    gptD1Linear,
    gptD2Softmax,
    gptD3Rmsnorm,
    gptE1Embeddings,
    gptE3Qkv,
    gptE5AttnScores,
    gptE6AttnSoftmax,
    gptE7AttnAggregate,
    gptE11Mlp,
    gptF5Loss,
    gptF8Adam,
    gptG2Generation,
  ],
});

const metaFile = new MetaFile('project', false);
const settingsFile = new MetaFile('settings', false);

const project: Project = bootstrap(
  'ml-viz',
  {core: '3.17.1', two: '3.17.1', ui: null, vitePlugin: null},
  [],
  settings,
  metaFile,
  settingsFile,
);

export default project;
