import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BuilderPage from './pages/BuilderPage';
import PreviewPage from './pages/PreviewPage';
import { PortfolioProvider } from './context/PortfolioContext';

function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BuilderPage />} />
          <Route path="/preview" element={<PreviewPage />} />
        </Routes>
      </BrowserRouter>
    </PortfolioProvider>
  );
}

export default App;
