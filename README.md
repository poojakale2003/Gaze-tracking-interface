# Gaze-Tracking Interface - Hands-Free Article Reader

A web application that allows users to read and interact with long-form articles using only their eye gaze. Built with React, Vite, and WebGazer.js for eye tracking functionality.

## Features

### Core Functionality
- **Eye Tracking**: Real-time gaze detection using your webcam
- **Hands-Free Scrolling**: Look at the top or bottom edges of the article to scroll
- **Gaze-Based Interaction**: Expand/collapse sections by gazing at them for 1.5 seconds
- **Calibration System**: Guided calibration process for improved accuracy
- **Visual Feedback**: Real-time gaze indicator and progress bars for interactions

### User Experience
- **Intuitive Interface**: Clear instructions and guided setup process
- **Responsive Design**: Works on desktop and tablet devices
- **Accessibility**: Designed for users with mobility impairments
- **Privacy-Focused**: All processing happens locally in your browser

## Technical Stack

- **Frontend Framework**: React 19 with Vite
- **Eye Tracking**: WebGazer.js
- **Styling**: Tailwind CSS
- **Build Tool**: Vite

## Prerequisites

- Modern web browser with WebRTC support (Chrome, Firefox, Safari, Edge)
- Webcam with good lighting conditions
- Stable internet connection for initial setup
- Allow camera permissions when prompted

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Gaze-Tracking-Interface
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## Usage Instructions

### Initial Setup
1. **Grant Camera Permissions**: When prompted, allow the application to access your webcam
2. **Read Instructions**: Follow the guided introduction to understand how the interface works
3. **Complete Calibration**: Look at the calibration targets to improve eye tracking accuracy

### Reading Articles
- **Scrolling**: Look at the top edge of the article to scroll up, or the bottom edge to scroll down
- **Interactive Elements**: Gaze at expandable section headers for 1.5 seconds to expand them
- **Visual Feedback**: Watch for the blue gaze indicator and progress bars during interactions

### Tips for Best Results
- **Good Lighting**: Ensure your face is well-lit and the camera can see your eyes clearly
- **Stable Position**: Keep your head relatively still during use
- **Proper Distance**: Sit at a comfortable distance from your screen (50-70cm)
- **Clean Camera**: Make sure your webcam lens is clean and unobstructed

## How It Works

### Eye Tracking Process
1. **Camera Capture**: The webcam captures video of your face
2. **Eye Detection**: WebGazer.js analyzes the video to detect eye movements
3. **Gaze Mapping**: Eye movements are mapped to screen coordinates
4. **Interaction**: Gaze coordinates trigger scrolling and element interactions

### Gesture Detection Logic
- **Scroll Zones**: The top and bottom 100 pixels of the article area are designated as scroll zones
- **Fixation Duration**: Interactive elements require 1.5 seconds of continuous gaze to activate
- **Debouncing**: Prevents accidental triggers from brief glances

### Calibration Process
- **Target Points**: 5 calibration points are shown across the screen
- **Data Collection**: Each point is recorded to improve accuracy for your specific setup
- **Personalization**: Calibration data is stored locally in your browser

## Browser Compatibility

- **Chrome**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: Full support (macOS 11+)
- **Edge**: Full support

## Troubleshooting

### Common Issues

**Camera Not Working**
- Check browser permissions for camera access
- Ensure no other applications are using the camera
- Try refreshing the page and granting permissions again

**Poor Eye Tracking Accuracy**
- Improve lighting conditions
- Complete the calibration process
- Ensure your face is centered in the camera view
- Clean your webcam lens

**Slow Performance**
- Close other browser tabs and applications
- Ensure good internet connection
- Try using Chrome for best performance

**Calibration Issues**
- Make sure to look directly at each calibration target
- Keep your head still during calibration
- Ensure good lighting during the process

### Performance Optimization
- Use a modern computer with sufficient RAM (8GB+ recommended)
- Close unnecessary browser extensions
- Ensure your browser is up to date

## Development

### Project Structure
```
src/
├── components/
│   ├── ArticleContent.jsx    # Main article display with gaze interactions
│   ├── CalibrationModal.jsx  # Eye tracking calibration interface
│   ├── GazeIndicator.jsx     # Real-time gaze point visualization
│   ├── Instructions.jsx      # User onboarding and instructions
│   └── WebcamFeed.jsx        # Webcam display and WebGazer integration
├── App.jsx                   # Main application component
├── App.css                   # Custom styles and animations
└── main.jsx                  # Application entry point
```

### Key Components

**ArticleContent**: Handles gaze-based scrolling and interactive element detection
- Monitors gaze position relative to article boundaries
- Implements smooth scrolling based on gaze proximity to edges
- Manages fixation timers for expandable sections

**CalibrationModal**: Guides users through the calibration process
- Displays calibration targets at strategic screen positions
- Records gaze data for each target
- Provides visual feedback during calibration

**GazeIndicator**: Shows real-time gaze position
- Displays a blue dot at the current gaze location
- Includes subtle animations and visual effects
- Helps users understand what the system is tracking

### Customization

**Adjusting Scroll Sensitivity**
```javascript
const SCROLL_THRESHOLD = 100; // pixels from edge
const SCROLL_SPEED = 2; // pixels per frame
```

**Changing Fixation Duration**
```javascript
const FIXATION_DURATION = 1500; // milliseconds
```

**Modifying Visual Feedback**
- Update CSS animations in `App.css`
- Adjust colors and effects in component styles
- Customize the gaze indicator appearance

## Privacy & Security

- **Local Processing**: All eye tracking data is processed locally in your browser
- **No Data Transmission**: No personal data is sent to external servers
- **Browser Storage**: Calibration data is stored locally using browser APIs
- **Open Source**: Full source code is available for review

## Future Enhancements

- **Voice Commands**: Integration with speech recognition for additional control
- **Gesture Recognition**: Support for hand gestures as alternative input
- **Multi-Monitor Support**: Extended gaze tracking across multiple screens
- **Accessibility Improvements**: Enhanced support for users with visual impairments
- **Performance Optimization**: WebAssembly implementation for better performance

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- **WebGazer.js**: Eye tracking library by Brown HCI Group
- **React Team**: For the excellent framework
- **Tailwind CSS**: For the utility-first CSS framework
- **Vite**: For the fast build tool and development server

## Support

For issues, questions, or contributions, please:
1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information about your problem
4. Include browser version, operating system, and steps to reproduce

---

**Note**: This application requires a webcam and works best in well-lit environments. For optimal performance, use a modern browser and ensure your camera has a clear view of your eyes.