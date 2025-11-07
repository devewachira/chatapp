import React from 'react'

const ZurimintyLogo = ({ size = 40, className = "" }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Circle background */}
        <circle cx="50" cy="50" r="48" fill="#6366f1"/>
        
        {/* Letter Z */}
        <path d="M30 35 L70 35 L30 65 L70 65" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        
        {/* Chat bubble accent */}
        <circle cx="75" cy="25" r="8" fill="#f59e0b"/>
      </svg>
    </div>
  )
}

export default ZurimintyLogo
