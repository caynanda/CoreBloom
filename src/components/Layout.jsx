import React from 'react';
import { NavLink } from 'react-router-dom';
import { Apple, BarChart3, Dumbbell, Home, User } from 'lucide-react';

export function BrandMark({ size = 'header' }) {
  return (
    <img
      className={`brand-logo brand-logo-${size}`}
      src="/CoreBloom-logo.png"
      alt="CoreBloom"
    />
  );
}

export function TabBar() {
  return (
    <nav className="tabs" aria-label="Main">
      <NavLink to="/" end className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
        <Home size={20} />
        Home
      </NavLink>
      <NavLink to="/train" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
        <Dumbbell size={20} />
        Train
      </NavLink>
      <NavLink to="/food" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
        <Apple size={20} />
        Food
      </NavLink>
      <NavLink to="/progress" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
        <BarChart3 size={20} />
        Progress
      </NavLink>
      <NavLink to="/you" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
        <User size={20} />
        You
      </NavLink>
    </nav>
  );
}

export function Disclaimer() {
  return (
    <p className="disclaimer">
      CoreBloom offers general fitness and nutrition guidance. Follow your doctor, especially for knee care, core recovery, and dizziness. Stop if pain, dizziness, or pressure feels unsafe.
    </p>
  );
}
