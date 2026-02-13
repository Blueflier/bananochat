import CodePanel from '../components/CodePanel';
import CanvasPanel from '../components/CanvasPanel';
import ControlBar from '../components/ControlBar';
import '../App.css';

export default function MainPage() {
  return (
    <div className="app-grid">
      <div className="panel-code">
        <CodePanel />
      </div>
      <div className="panel-canvas">
        <CanvasPanel />
      </div>
      <div className="panel-controls">
        <ControlBar />
      </div>
    </div>
  );
}
