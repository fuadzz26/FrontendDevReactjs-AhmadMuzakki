import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Main from './pages/Main.tsx';
import Detail from './pages/Detail';
import './index.css';
import "leaflet/dist/leaflet.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/restaurant/:id" element={<Detail />} />
      </Routes>
    </Router>
  );
}

export default App;