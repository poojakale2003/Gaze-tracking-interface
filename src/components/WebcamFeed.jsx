import { useEffect, useRef } from 'react'

const WebcamFeed = ({ webgazer }) => {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const initializeVideo = async () => {
      try {
        if (webgazer) {
          // WebGazer handles video initialization
          const videoElement = webgazer.getVideoElement()
          if (videoElement && videoRef.current) {
            videoRef.current.srcObject = videoElement.srcObject
            videoRef.current.play()
          }
        } else {
          // Fallback: direct webcam access
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { 
              width: { ideal: 640 },
              height: { ideal: 480 },
              facingMode: 'user'
            }
          })
          
          if (videoRef.current) {
            videoRef.current.srcObject = stream
          }
        }
      } catch (error) {
        console.error('Error accessing webcam:', error)
      }
    }

    initializeVideo()
  }, [webgazer])

  return (
    <div className="h-full bg-black flex items-center justify-center relative">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="w-full h-full object-cover"
      />
      
      {/* Overlay for eye tracking indicators */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 10 }}
      />
      
      {/* Status indicator */}
      <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-xs">
        {webgazer ? 'Eye Tracking Active' : 'Camera Active'}
      </div>
    </div>
  )
}

export default WebcamFeed
