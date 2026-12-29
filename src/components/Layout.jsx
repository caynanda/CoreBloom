import React from 'react';
import { NavLink } from 'react-router-dom';
import { Apple, BarChart3, Dumbbell, Home, User } from 'lucide-react';

export function BrandMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="5" fill="#7dbea4" />
      <ellipse cx="18" cy="8" rx="5" ry="7" fill="#e86b8a" />
      <ellipse cx="18" cy="28" rx="5" ry="7" fill="#e86b8a" />
      <ellipse cx="8" cy="18" rx="7" ry="5" fill="#f0a0b4" />
      <ellipse cx="28" cy="18" rx="7" ry="5" fill="#f0a0b4" />
      <ellipse cx="11" cy="11" rx="5" ry="6" transform="rotate(-40 11 11)" fill="#e86b8a" />
      <ellipse cx="25" cy="11" rx="5" ry="6" transform="rotate(40 25 11)" fill="#e86b8a" />
      <ellipse cx="11" cy="25" rx="5" ry="6" transform="rotate(40 11 25)" fill="#f0a0b4" />
      <ellipse cx="25" cy="25" rx="5" ry="6" transform="rotate(-40 25 25)" fill="#f0a0b4" />
    </svg>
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
