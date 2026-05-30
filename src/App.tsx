import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LangProvider } from './context/LangContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Daily } from './pages/Daily';
import { Explore } from './pages/Explore';
import { Favorites } from './pages/Favorites';

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="daily" element={<Daily />} />
            <Route path="explore" element={<Explore />} />
            <Route path="favorites" element={<Favorites />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LangProvider>
  );
}
