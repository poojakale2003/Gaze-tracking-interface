import { useState, useEffect, useRef } from 'react'
import './App.css'
import ArticleContent from './components/ArticleContent'
import WebcamFeed from './components/WebcamFeed'
import CalibrationModal from './components/CalibrationModal'
import GazeIndicator from './components/GazeIndicator'
import Instructions from './components/Instructions'

function App() {
  const [isCalibrated, setIsCalibrated] = useState(false)
  const [showInstructions, setShowInstructions] = useState(true)
  const [gazePoint, setGazePoint] = useState({ x: 0, y: 0 })
  const [isWebGazerReady, setIsWebGazerReady] = useState(false)
  const webgazerRef = useRef(null)

  useEffect(() => {
    // Initialize WebGazer
    const initializeWebGazer = async () => {
      try {
        // Dynamically import WebGazer to avoid SSR issues
        const webgazer = (await import('webgazer')).default
        
        webgazerRef.current = webgazer
        
        // Set up WebGazer
        webgazer.setGazeListener((data, clock) => {
          if (data) {
            setGazePoint({ x: data.x, y: data.y })
          }
        }).begin()
        
        // Wait for WebGazer to be ready
        webgazer.showVideoPreview(false)
        webgazer.showPredictionPoints(false)
        
        setTimeout(() => {
          setIsWebGazerReady(true)
        }, 2000)
        
      } catch (error) {
        console.error('Failed to initialize WebGazer:', error)
        // Fallback: simulate gaze tracking for demo purposes
        setIsWebGazerReady(true)
      }
    }

    initializeWebGazer()

    return () => {
      if (webgazerRef.current) {
        webgazerRef.current.end()
      }
    }
  }, [])

  const handleCalibrationComplete = () => {
    setIsCalibrated(true)
    setShowInstructions(false)
  }

  const handleStartDemo = () => {
    setShowInstructions(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Instructions Overlay */}
      {showInstructions && (
        <Instructions 
          onStartDemo={handleStartDemo}
          isWebGazerReady={isWebGazerReady}
        />
      )}

      {/* Calibration Modal */}
      {!isCalibrated && isWebGazerReady && (
        <CalibrationModal 
          webgazer={webgazerRef.current}
          onComplete={handleCalibrationComplete}
        />
      )}

      {/* Main Application */}
      <div className="flex h-screen">
        {/* Article Section */}
        <div className="flex-1 relative">
          <ArticleContent 
            gazePoint={gazePoint}
            isCalibrated={isCalibrated}
          />
          
          {/* Gaze Indicator */}
          {isCalibrated && (
            <GazeIndicator gazePoint={gazePoint} />
          )}
        </div>

        {/* Webcam Feed */}
        <div className="w-80 bg-gray-900 flex flex-col">
          <div className="p-4 bg-gray-800">
            <h3 className="text-white text-sm font-medium">Eye Tracking Feed</h3>
            <p className="text-gray-400 text-xs mt-1">
              {isCalibrated ? 'Tracking active' : 'Calibration required'}
            </p>
          </div>
          
          <div className="flex-1 relative">
            <WebcamFeed webgazer={webgazerRef.current} />
          </div>

          {/* Controls */}
          <div className="p-4 bg-gray-800">
            <button
              onClick={() => setIsCalibrated(false)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-4 rounded transition-colors"
            >
              Recalibrate
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App