import React from 'react';

export function LogoSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Book bottom pages */}
      <path d="M50 85 C35 90 15 85 10 80 C10 80 30 87 50 80 C70 87 90 80 90 80 C90 80 65 90 50 85 Z" fill="#FFAC7D" opacity="0.3"/>
      
      {/* Book outline */}
      <path d="M50 75 C35 85 10 75 10 75 L15 78 C35 88 50 80 50 80 C50 80 65 88 85 78 L90 75 C90 75 65 85 50 75 Z" stroke="#FF8A65" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M50 75 C35 82 15 73 15 73" stroke="#FF8A65" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M50 75 C65 82 85 73 85 73" stroke="#FF8A65" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M50 85 V75" stroke="#FF8A65" strokeWidth="2" strokeLinecap="round"/>
      <path d="M50 90 L40 86 L50 95 L60 86 Z" stroke="#FF8A65" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>

      {/* Main plant stem */}
      <path d="M50 75 C50 55 52 40 47 25" stroke="#FF9800" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Left Leaf */}
      <path d="M47.5 50 C30 55 20 40 28 25 C33 15 45 25 48.5 40" fill="#FF9800" stroke="#FF9800" strokeWidth="1" strokeLinejoin="round"/>
      <circle cx="35" cy="42" r="1.5" fill="white"/>
      <circle cx="39" cy="46" r="1" fill="white"/>
      <circle cx="38" cy="38" r="0.8" fill="white"/>

      {/* Right Leaf */}
      <path d="M50 55 C65 45 72 30 65 15 C52 5 42 20 50 40" fill="#FF9800" stroke="#FF9800" strokeWidth="1" strokeLinejoin="round"/>
      <circle cx="62" cy="28" r="2.5" fill="white"/>
      <circle cx="56" cy="35" r="1.5" fill="white"/>
      <circle cx="58" cy="22" r="1" fill="white"/>

      {/* Shield elements */}
      <path d="M22 55 C20 40 22 30 25 25" stroke="#FFB28A" strokeWidth="2" strokeLinecap="round"/>
      <path d="M78 55 C80 40 78 30 75 25" stroke="#FFB28A" strokeWidth="2" strokeLinecap="round"/>
      <path d="M35 18 L50 12 L65 18" stroke="#FFB28A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

      {/* Stars */}
      {/* Center Star */}
      <path d="M50 16 L51.5 19 L54.5 19 L52 21 L53 24 L50 22 L47 24 L48 21 L45.5 19 L48.5 19 Z" fill="#FF9800"/>
      {/* Left Star */}
      <path d="M42 20 L43 22 L45 22 L43.5 23.5 L44 25.5 L42 24.5 L40 25.5 L40.5 23.5 L39 22 L41 22 Z" fill="#FF9800"/>
      {/* Right Star */}
      <path d="M58 20 L59 22 L61 22 L59.5 23.5 L60 25.5 L58 24.5 L56 25.5 L56.5 23.5 L55 22 L57 22 Z" fill="#FF9800"/>
    </svg>
  );
}
