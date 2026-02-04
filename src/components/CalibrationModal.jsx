import { useState, useEffect, useRef } from 'react'

const CalibrationModal = ({ webgazer, onComplete }) => {
  const [currentPoint, setCurrentPoint] = useState(0)
  const [isCalibrating, setIsCalibrating] = useState(false)
  const [calibrationPoints, setCalibrationPoints] = useState([])
  const modalRef = useRef(null)

  const calibrationTargets = [
    { x: 20, y: 20, label: 'Top Left' },
    { x: 80, y: 20, label: 'Top Right' },
    { x: 20, y: 50, label: 'Center Left' },
    { x: 80, y: 50, label: 'Center Right' },
    { x: 50, y: 80, label: 'Bottom Center' }
  ]

  useEffect(() => {
    if (currentPoint < calibrationTargets.length && isCalibrating) {
      const timer = setTimeout(() => {
        handleCalibrationPoint()
      }, 2000) // Show each point for 2 seconds

      return () => clearTimeout(timer)
    } else if (currentPoint >= calibrationTargets.length) {
      // Calibration complete
      setTimeout(() => {
        onComplete()
      }, 1000)
    }
  }, [currentPoint, isCalibrating])

  const startCalibration = async () => {
    setIsCalibrating(true)
    setCurrentPoint(0)
    setCalibrationPoints([])

    if (webgazer) {
      try {
        // Clear any existing calibration data
        webgazer.clearData()
      } catch (error) {
        console.error('Error clearing calibration data:', error)
      }
    }
  }

  const handleCalibrationPoint = async () => {
    const point = calibrationTargets[currentPoint]
    
    if (webgazer) {
      try {
        // Record calibration point with WebGazer
        await webgazer.recordScreenPosition(point.x, point.y, point.label)
        setCalibrationPoints(prev => [...prev, point])
      } catch (error) {
        console.error('Error recording calibration point:', error)
      }
    }

    setCurrentPoint(prev => prev + 1)
  }

  const skipCalibration = () => {
    onComplete()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div ref={modalRef} className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Eye Tracking Calibration
        </h2>
        
        {!isCalibrating ? (
          <div className="space-y-4">
            <p className="text-gray-600">
              To ensure accurate eye tracking, we need to calibrate the system. 
              This process will take about 10 seconds.
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-medium text-blue-900 mb-2">Instructions:</h3>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Keep your head still during calibration</li>
                <li>Look directly at each red dot that appears</li>
                <li>Keep looking until the dot disappears</li>
                <li>Don't move your head, only your eyes</li>
              </ol>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={startCalibration}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
              >
                Start Calibration
              </button>
              <button
                onClick={skipCalibration}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded transition-colors"
              >
                Skip
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden">
              {/* Calibration target */}
              {currentPoint < calibrationTargets.length && (
                <div
                  className="absolute w-6 h-6 bg-red-500 rounded-full animate-pulse shadow-lg"
                  style={{
                    left: `${calibrationTargets[currentPoint].x}%`,
                    top: `${calibrationTargets[currentPoint].y}%`,
                    transform: 'translate(-50%, -50%)',
                    animation: 'pulse 1s infinite'
                  }}
                />
              )}
              
              {/* Progress indicator */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentPoint + 1) / calibrationTargets.length) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Point {currentPoint + 1} of {calibrationTargets.length}
                </p>
              </div>
            </div>

            <div>
              <p className="text-lg font-medium text-gray-900">
                {currentPoint < calibrationTargets.length 
                  ? `Look at the ${calibrationTargets[currentPoint].label} dot`
                  : 'Calibration complete!'
                }
              </p>
              {currentPoint < calibrationTargets.length && (
                <p className="text-sm text-gray-600 mt-1">
                  Keep your head still and look directly at the red dot
                </p>
              )}
            </div>

            {currentPoint >= calibrationTargets.length && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 text-sm">
                  Great! Your eye tracking is now calibrated. 
                  You can now interact with the article using your gaze.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default CalibrationModal
