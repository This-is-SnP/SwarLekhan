
import React from 'react';

export const TanpuraIcon: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Minimalist Tanpura Silhouette */}
    <path d="M50 85c-11 0-20-8-20-18 0-6 4-12 11-15l3-30c0-2 2-4 4-4s4 2 4 4l3 30c7 3 11 9 11 15 0 10-9 18-20 18z" />
    <rect x="48" y="15" width="4" height="2" />
    <rect x="48" y="10" width="4" height="2" />
  </svg>
);

export const PaisleyIcon: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M50 90C25 90 10 70 10 50c0-15 10-30 25-35 5-2 10-2 15 0 20 8 40 30 40 50 0 15-15 25-40 25zm0-10c15 0 25-8 25-15 0-15-15-35-30-40-8-3-15-3-20-1-10 4-15 15-15 26 0 15 15 30 40 30z" />
    <path d="M60 40c5 0 10 5 10 10s-5 10-10 10-10-5-10-10 5-10 10-10z" />
  </svg>
);
