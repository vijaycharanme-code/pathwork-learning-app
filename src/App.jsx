import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CoursePlayer from './pages/CoursePlayer';
import PathPage from './pages/PathPage';
import CommunityPage from './pages/CommunityPage';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/paths" element={<PathPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/course/:id" element={<CoursePlayer />} />
      </Routes>
    </>
  );
}
