/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Discover from './components/Discover';
import Explore from './components/Explore';
import Preserve from './components/Preserve';
import Community from './components/Community';
import YourMuseum from './components/YourMuseum';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ivory">
        <Navbar />
        <main className="pt-24">
          <Routes>
            <Route path="/" element={<Discover />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/preserve" element={<Preserve />} />
            <Route path="/community" element={<Community />} />
            <Route path="/your-museum" element={<YourMuseum />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
