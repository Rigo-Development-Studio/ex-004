import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
  it('renders project integrity hub title', () => {
    render(<App />);
    expect(screen.getByText(/ex-004 Project Integrity Hub/i)).toBeInTheDocument();
  });

  it('renders navigation tabs', () => {
    render(<App />);
    expect(screen.getByText(/Dashboard & Status/i)).toBeInTheDocument();
    expect(screen.getByText(/File Integrity & Manifest/i)).toBeInTheDocument();
    expect(screen.getByText(/Webhook & CI Log/i)).toBeInTheDocument();
  });
});
