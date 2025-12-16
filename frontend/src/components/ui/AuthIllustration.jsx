import React from 'react';

export default function AuthIllustration({ variant = 'login' }) {
  if (variant === 'register') {
    return (
      <svg viewBox="0 0 300 200" className="w-full max-w-xs h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Laptop */}
        <rect x="80" y="60" width="140" height="90" rx="8" fill="#374151" />
        <rect x="90" y="70" width="120" height="70" rx="4" fill="#F9FAFB" />
        
        {/* Laptop base */}
        <path d="M60 150H240L235 160H65L60 150Z" fill="#4B5563" />
        
        {/* Document on screen */}
        <rect x="110" y="80" width="50" height="50" rx="4" fill="#E5E7EB" />
        <rect x="115" y="90" width="40" height="3" rx="1" fill="#9CA3AF" />
        <rect x="115" y="97" width="35" height="3" rx="1" fill="#9CA3AF" />
        <rect x="115" y="104" width="40" height="3" rx="1" fill="#9CA3AF" />
        
        {/* Checkmark circle */}
        <circle cx="175" y="60" r="18" fill="#8B5CF6" />
        <path d="M167 60L173 66L183 54" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Person */}
        <circle cx="200" cy="95" r="14" fill="#FCD5B5" />
        <path d="M185 115C185 115 190 108 200 108C210 108 215 115 215 115V145H185V115Z" fill="#F59E0B" />
        
        {/* Arm holding document */}
        <path d="M215 120L235 100" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
        <rect x="225" y="75" width="35" height="45" rx="4" fill="white" stroke="#E5E7EB" strokeWidth="2" />
        <rect x="230" y="82" width="25" height="3" rx="1" fill="#9CA3AF" />
        <rect x="230" y="89" width="20" height="3" rx="1" fill="#9CA3AF" />
        <rect x="230" y="96" width="25" height="3" rx="1" fill="#9CA3AF" />
        
        {/* Small checkmark on document */}
        <circle cx="242" cy="110" r="6" fill="#F59E0B" />
        <path d="M239 110L241 112L245 107" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Login illustration
  return (
    <svg viewBox="0 0 300 200" className="w-full max-w-xs h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Desk */}
      <rect x="60" y="140" width="180" height="8" rx="2" fill="#9CA3AF" />
      <rect x="70" y="148" width="8" height="40" fill="#6B7280" />
      <rect x="222" y="148" width="8" height="40" fill="#6B7280" />
      
      {/* Drawer unit */}
      <rect x="60" y="145" width="50" height="45" rx="4" fill="#E5E7EB" />
      <rect x="65" y="150" width="40" height="12" rx="2" fill="#F3F4F6" stroke="#D1D5DB" />
      <rect x="65" y="165" width="40" height="12" rx="2" fill="#F3F4F6" stroke="#D1D5DB" />
      <rect x="65" y="180" width="40" height="8" rx="2" fill="#F3F4F6" stroke="#D1D5DB" />
      
      {/* Monitor */}
      <rect x="130" y="70" width="80" height="60" rx="4" fill="#1F2937" />
      <rect x="135" y="75" width="70" height="50" rx="2" fill="#F9FAFB" />
      <rect x="165" y="130" width="10" height="10" fill="#374151" />
      <rect x="155" y="140" width="30" height="4" rx="2" fill="#4B5563" />
      
      {/* Books */}
      <rect x="115" y="125" width="12" height="15" rx="1" fill="#FEF3C7" />
      <rect x="118" y="123" width="8" height="17" rx="1" fill="#FCD34D" />
      <rect x="127" y="120" width="10" height="20" rx="1" fill="#E5E7EB" />
      
      {/* Plant pot */}
      <ellipse cx="70" cy="75" rx="15" ry="8" fill="#E5E7EB" />
      <rect x="58" y="68" width="24" height="15" rx="4" fill="#D1D5DB" />
      <path d="M70 68V45" stroke="#9CA3AF" strokeWidth="2" />
      <ellipse cx="62" cy="50" rx="8" ry="12" fill="#9CA3AF" transform="rotate(-30 62 50)" />
      <ellipse cx="78" cy="52" rx="6" ry="10" fill="#6B7280" transform="rotate(30 78 52)" />
      
      {/* Person */}
      <circle cx="220" cy="85" r="16" fill="#FECACA" />
      <ellipse cx="220" cy="70" rx="10" ry="8" fill="#1F2937" />
      
      {/* Body */}
      <path d="M200 105C200 105 205 95 220 95C235 95 240 105 240 105V145H200V145L200 105Z" fill="#F59E0B" />
      
      {/* Chair */}
      <rect x="195" y="135" width="50" height="10" rx="4" fill="#374151" />
      <rect x="240" y="100" width="8" height="45" rx="2" fill="#4B5563" />
      <path d="M240 100C240 100 250 95 250 105C250 115 248 140 248 145" stroke="#4B5563" strokeWidth="4" strokeLinecap="round" />
      
      {/* Arm waving */}
      <path d="M235 110L260 85" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
      <circle cx="265" cy="80" r="8" fill="#FECACA" />
    </svg>
  );
}
