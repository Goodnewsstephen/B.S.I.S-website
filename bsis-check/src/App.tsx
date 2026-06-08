/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Admission from './pages/Admission';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';
import { CursorGlow } from './components/CursorGlow';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CursorGlow />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="admission" element={<Admission />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
