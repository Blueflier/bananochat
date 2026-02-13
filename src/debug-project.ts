// Debug script to inspect test project
import testProject from './motion/test-project';

console.log('=== TEST PROJECT DEBUG ===');
console.log('Project name:', testProject.name);
console.log('Project type:', typeof testProject);
console.log('Project keys:', Object.keys(testProject));
console.log('Scenes:', testProject.scenes);
console.log('Scenes length:', testProject.scenes?.length);

if (testProject.scenes) {
  testProject.scenes.forEach((scene, idx) => {
    console.log(`Scene ${idx}:`, {
      name: scene.name,
      type: typeof scene,
      keys: Object.keys(scene),
    });
  });
}

export {};
