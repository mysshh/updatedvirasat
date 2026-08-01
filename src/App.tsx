/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GlassNav } from './components/ui/GlassNav';
import { CinematicHero } from './components/hero/CinematicHero';
import { InteractiveMap } from './components/map/InteractiveMap';
import { Discover } from './components/Discover';
import { PageTransition } from './components/motion/PageTransition';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ivory">
        <GlassNav />
        <main>
          <Routes>
            <Route path="/" element={
                <PageTransition>
                    <CinematicHero />
                    <InteractiveMap />
                </PageTransition>
            } />
            <Route path="/discover" element={
                <PageTransition>
                    <Discover />
                </PageTransition>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
