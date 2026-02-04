import { useState, useEffect } from 'react'

const GazeIndicator = ({ gazePoint }) => {
  const [isVisible, setIsVisible] = useState(true)
  const [indicatorPosition, setIndicatorPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Update indicator position based on gaze point
    setIndicatorPosition({
      x: gazePoint.x,
      y: gazePoint.y
    })

    // Show indicator briefly when gaze point updates
    setIsVisible(true)
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 100)

    return () => clearTimeout(timer)
  }, [gazePoint])

  return (
    <div
      className={`fixed pointer-events-none transition-opacity duration-100 ${
        isVisible ? 'opacity-100' : 'opacity-30'
      }`}
      style={{
        left: indicatorPosition.x - 8,
        top: indicatorPosition.y - 8,
        zIndex: 1000
      }}
    >
      {/* Gaze point indicator */}
      <div className="relative">
        {/* Outer ring */}
        <div className="w-4 h-4 border-2 border-blue-500 rounded-full animate-ping opacity-75" />
        
        {/* Inner dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-600 rounded-full" />
      </div>

      {/* Subtle trail effect */}
      <div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-blue-200 rounded-full opacity-50 animate-pulse"
        style={{
          animationDelay: '0.1s'
        }}
      />
    </div>
  )
}

export default GazeIndicator
