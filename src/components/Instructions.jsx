import { useState } from 'react'

const Instructions = ({ onStartDemo, isWebGazerReady }) => {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      title: "Welcome to the Gaze-Tracking Interface",
      content: "This application allows you to read and interact with content using only your eye movements. No mouse or keyboard required!",
      icon: "👁️"
    },
    {
      title: "How It Works",
      content: "The system uses your webcam to track where you're looking on the screen. You'll need to complete a quick calibration process first.",
      icon: "🎯"
    },
    {
      title: "Reading with Your Eyes",
      content: "Look at the top or bottom edges of the article to scroll up or down. The closer you look to the edge, the faster it scrolls.",
      icon: "📖"
    },
    {
      title: "Interactive Elements",
      content: "When you see expandable sections, gaze at them for 1.5 seconds to expand or collapse the content. A progress indicator will show your fixation progress.",
      icon: "⚡"
    },
    {
      title: "Privacy & Permissions",
      content: "This app requires access to your webcam for eye tracking. All processing happens locally in your browser - no data is sent to external servers.",
      icon: "🔒"
    }
  ]

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onStartDemo()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full mx-4">
        {/* Progress indicator */}
        <div className="flex justify-center mb-6">
          <div className="flex space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index <= currentStep ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="text-center space-y-6">
          <div className="text-6xl mb-4">
            {steps[currentStep].icon}
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900">
            {steps[currentStep].title}
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            {steps[currentStep].content}
          </p>

          {/* Technical requirements */}
          {currentStep === 4 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
              <h3 className="font-medium text-yellow-900 mb-2">Technical Requirements:</h3>
              <ul className="text-sm text-yellow-800 space-y-1 text-left">
                <li>• Modern web browser with WebRTC support</li>
                <li>• Webcam with good lighting conditions</li>
                <li>• Stable internet connection for initial setup</li>
                <li>• Allow camera permissions when prompted</li>
              </ul>
            </div>
          )}

          {/* WebGazer status */}
          {!isWebGazerReady && currentStep >= 1 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-orange-800 text-sm">
                <span className="font-medium">Loading eye tracking system...</span><br />
                Please wait while we initialize the camera and tracking algorithms.
              </p>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          
          <button
            onClick={nextStep}
            disabled={!isWebGazerReady && currentStep >= 1}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
          >
            {currentStep === steps.length - 1 ? 'Start Demo' : 'Next'}
          </button>
        </div>

        {/* Skip option */}
        <div className="text-center mt-4">
          <button
            onClick={onStartDemo}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Skip introduction
          </button>
        </div>
      </div>
    </div>
  )
}

export default Instructions
