import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LanguageSwitcher } from './LanguageSwitcher';
import { isSupabaseConfigured } from '../services/supabase';

export function Navbar() {
  const supaOn = isSupabaseConfigured();
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="brand">
        <div className="brand-badge" aria-hidden />
        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>IQ & Critical Thinking</Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <NavLink to="/" className={({ isActive }) => isActive ? 'btn primary' : 'btn'}>Home</NavLink>
        <NavLink to="/lessons" className={({ isActive }) => isActive ? 'btn primary' : 'btn'}>Lessons</NavLink>
        <NavLink to="/pricing" className={({ isActive }) => isActive ? 'btn primary' : 'btn'}>Pricing</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'btn primary' : 'btn'}>About</NavLink>
        {supaOn && (
          <NavLink to="/auth" className={({ isActive }) => isActive ? 'btn primary' : 'btn'}>Login / Register</NavLink>
        )}
        <div className="lang-switcher">
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
}
