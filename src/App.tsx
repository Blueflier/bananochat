import {Routes, Route} from 'react-router-dom';
import MainPage from './pages/MainPage';
import TestPage from './pages/TestPage';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/test" element={<TestPage />} />
    </Routes>
  );
}
