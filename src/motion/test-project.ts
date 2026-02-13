import {makeProject, bootstrap, MetaFile} from '@motion-canvas/core';
import type {Project} from '@motion-canvas/core';

import test01 from './scenes/test-01-simple-circle?scene';
import test02 from './scenes/test-02-multi-slide?scene';
import test03 from './scenes/test-03-text-animation?scene';
import test04 from './scenes/test-04-presenter-debug?scene';
import test05 from './scenes/test-05-micrograd-copy?scene';

const settings = makeProject({
  scenes: [test01, test02, test03, test04, test05],
});

const metaFile = new MetaFile('test-project', false);
const settingsFile = new MetaFile('test-settings', false);

const project: Project = bootstrap(
  'test-canvas',
  {core: '3.17.1', two: '3.17.1', ui: null, vitePlugin: null},
  [],
  settings,
  metaFile,
  settingsFile,
);

export default project;
