import {useVisualizationStore} from '../store/useVisualizationStore';
import {ALL_SCENES, SCENES_BY_CATEGORY} from '../motion/lib/scenes';
import './AnimationSelector.css';

export default function AnimationSelector() {
  const currentSceneId = useVisualizationStore(s => s.currentSceneId);
  const setScene = useVisualizationStore(s => s.setScene);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setScene(e.target.value);
  };

  return (
    <div className="animation-selector">
      <label htmlFor="scene-select" className="selector-label">
        Animation:
      </label>
      <select
        id="scene-select"
        className="selector-dropdown"
        value={currentSceneId}
        onChange={handleChange}
      >
        <optgroup label="MicroGrad">
          {SCENES_BY_CATEGORY.micrograd.map(scene => (
            <option key={scene.id} value={scene.id}>
              {scene.name}
            </option>
          ))}
        </optgroup>
        <optgroup label="MicroGPT">
          {SCENES_BY_CATEGORY.microgpt.map(scene => (
            <option key={scene.id} value={scene.id}>
              {scene.name}
            </option>
          ))}
        </optgroup>
      </select>
      <span className="selector-description">
        {ALL_SCENES.find(s => s.id === currentSceneId)?.description}
      </span>
    </div>
  );
}
