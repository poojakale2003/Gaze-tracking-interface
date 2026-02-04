import { useState, useEffect, useRef } from 'react'

const ArticleContent = ({ gazePoint, isCalibrated }) => {
  const [expandedSections, setExpandedSections] = useState({})
  const [fixationProgress, setFixationProgress] = useState({})
  const [scrollPosition, setScrollPosition] = useState(0)
  const articleRef = useRef(null)
  const fixationTimeouts = useRef({})
  const scrollInterval = useRef(null)

  const FIXATION_DURATION = 1500 // 1.5 seconds
  const SCROLL_THRESHOLD = 100 // pixels from edge
  const SCROLL_SPEED = 2 // pixels per frame

  // Handle gaze-based scrolling
  useEffect(() => {
    if (!isCalibrated || !articleRef.current) return

    const articleElement = articleRef.current
    const rect = articleElement.getBoundingClientRect()
    const gazeY = gazePoint.y - rect.top

    // Clear existing scroll interval
    if (scrollInterval.current) {
      clearInterval(scrollInterval.current)
      scrollInterval.current = null
    }

    // Check if gaze is near top edge
    if (gazeY < SCROLL_THRESHOLD && gazeY >= 0) {
      scrollInterval.current = setInterval(() => {
        setScrollPosition(prev => Math.max(0, prev - SCROLL_SPEED))
      }, 16) // ~60fps
    }
    // Check if gaze is near bottom edge
    else if (gazeY > rect.height - SCROLL_THRESHOLD && gazeY <= rect.height) {
      scrollInterval.current = setInterval(() => {
        setScrollPosition(prev => {
          const maxScroll = articleElement.scrollHeight - rect.height
          return Math.min(maxScroll, prev + SCROLL_SPEED)
        })
      }, 16)
    }

    return () => {
      if (scrollInterval.current) {
        clearInterval(scrollInterval.current)
      }
    }
  }, [gazePoint, isCalibrated])

  // Apply scroll position
  useEffect(() => {
    if (articleRef.current) {
      articleRef.current.scrollTop = scrollPosition
    }
  }, [scrollPosition])

  // Handle gaze fixation on interactive elements
  useEffect(() => {
    if (!isCalibrated) return

    const interactiveElements = document.querySelectorAll('[data-interactive]')
    
    interactiveElements.forEach((element, index) => {
      const rect = element.getBoundingClientRect()
      const isGazeOver = gazePoint.x >= rect.left && 
                        gazePoint.x <= rect.right && 
                        gazePoint.y >= rect.top && 
                        gazePoint.y <= rect.bottom

      if (isGazeOver) {
        // Clear existing timeout for this element
        if (fixationTimeouts.current[index]) {
          clearTimeout(fixationTimeouts.current[index])
        }

        // Start fixation progress
        setFixationProgress(prev => ({
          ...prev,
          [index]: 0
        }))

        // Set up fixation timeout
        fixationTimeouts.current[index] = setTimeout(() => {
          const sectionId = element.getAttribute('data-section-id')
          setExpandedSections(prev => ({
            ...prev,
            [sectionId]: !prev[sectionId]
          }))
          
          setFixationProgress(prev => ({
            ...prev,
            [index]: 0
          }))
        }, FIXATION_DURATION)

        // Update progress
        const progressInterval = setInterval(() => {
          setFixationProgress(prev => {
            const current = prev[index] || 0
            const increment = 100 / (FIXATION_DURATION / 50)
            const newProgress = Math.min(100, current + increment)
            
            if (newProgress >= 100) {
              clearInterval(progressInterval)
            }
            
            return {
              ...prev,
              [index]: newProgress
            }
          })
        }, 50)

        return () => clearInterval(progressInterval)
      } else {
        // Clear timeout and reset progress if gaze moves away
        if (fixationTimeouts.current[index]) {
          clearTimeout(fixationTimeouts.current[index])
          delete fixationTimeouts.current[index]
        }
        setFixationProgress(prev => ({
          ...prev,
          [index]: 0
        }))
      }
    })
  }, [gazePoint, isCalibrated])

  const sampleContent = [
    {
      id: 'intro',
      title: 'The Future of Human-Computer Interaction',
      content: `In the rapidly evolving landscape of technology, we stand at the threshold of a new era in human-computer interaction. The traditional paradigms of mouse clicks and keyboard strokes are being challenged by more intuitive, natural interfaces that respond to our gaze, gestures, and even thoughts.

The concept of gaze-based interaction isn't entirely new, but recent advances in computer vision and machine learning have made it more accessible and reliable than ever before. This technology promises to revolutionize how we interact with digital content, particularly for individuals with mobility impairments or in situations where traditional input methods are impractical.

As we delve deeper into this fascinating field, we'll explore the technical foundations, current applications, and future possibilities of gaze-tracking technology.`
    },
    {
      id: 'technical-foundations',
      title: 'Technical Foundations of Eye Tracking',
      content: `Eye tracking technology relies on sophisticated computer vision algorithms that can detect and track the movement of the human eye with remarkable precision. The process typically involves several key components:

First, a camera captures images of the user's face, focusing particularly on the eye region. Advanced algorithms then analyze these images to identify key features such as the pupil, iris, and corneal reflection. By tracking the relative positions of these features, the system can determine where the user is looking on the screen.

The accuracy of modern eye tracking systems has improved dramatically in recent years. While early systems might have had accuracy ranges of several degrees, contemporary solutions can pinpoint gaze location to within half a degree of visual angle. This level of precision makes gaze-based interaction practical for a wide range of applications.

Machine learning plays a crucial role in this process, with neural networks trained on vast datasets of eye movement patterns to improve accuracy and reduce calibration requirements. These systems can adapt to individual users and even compensate for factors like lighting conditions and head movement.`
    },
    {
      id: 'applications',
      title: 'Current Applications and Use Cases',
      content: `The applications of gaze-tracking technology extend far beyond simple computer interaction. In healthcare, eye tracking is being used to diagnose and monitor neurological conditions, assess reading comprehension, and provide communication aids for individuals with severe motor disabilities.

In education, researchers are using eye tracking to understand how students learn and process information. By analyzing gaze patterns during reading, educators can identify comprehension difficulties and optimize learning materials accordingly.

The gaming industry has embraced eye tracking for enhanced immersion and accessibility. Games can now respond to where players are looking, creating more dynamic and engaging experiences. This technology also enables players with limited mobility to control games using only their eyes.

Marketing and user experience research benefit significantly from eye tracking data. By understanding where users look when interacting with websites, applications, or physical products, designers can optimize layouts and improve user engagement.

In accessibility, eye tracking provides a crucial alternative input method for individuals who cannot use traditional pointing devices. This technology has opened up new possibilities for computer access, communication, and independence.`
    },
    {
      id: 'challenges',
      title: 'Technical Challenges and Limitations',
      content: `Despite significant progress, eye tracking technology still faces several challenges that limit its widespread adoption. One of the primary concerns is calibration accuracy, as individual differences in eye anatomy, lighting conditions, and head position can significantly impact tracking precision.

Privacy concerns also present a significant barrier to adoption. Eye tracking systems capture detailed information about user behavior, including attention patterns, emotional responses, and even potentially sensitive information about health conditions. Ensuring user privacy while maintaining functionality requires careful design and transparent data handling practices.

Technical limitations include the need for adequate lighting conditions, the requirement for users to remain relatively still, and the computational resources needed for real-time processing. These constraints can make eye tracking impractical in certain environments or for users with specific needs.

Cost remains another barrier, though prices have decreased significantly in recent years. High-quality eye tracking hardware and software can still be expensive, particularly for consumer applications.

Finally, the learning curve associated with gaze-based interaction can be steep for some users. Unlike traditional input methods that most people learn from childhood, eye tracking requires users to develop new interaction paradigms and may feel unnatural initially.`
    },
    {
      id: 'future',
      title: 'Future Directions and Possibilities',
      content: `The future of gaze-tracking technology holds immense promise, with researchers exploring exciting new directions that could fundamentally transform how we interact with digital systems.

Augmented and virtual reality represent particularly promising frontiers. As AR and VR devices become more mainstream, integrating eye tracking could enable more natural and intuitive interactions within immersive environments. Users could select objects simply by looking at them, navigate interfaces through gaze, and experience content that responds dynamically to their attention.

Brain-computer interfaces represent another exciting frontier, where eye tracking could be combined with neural signal processing to create even more seamless interaction paradigms. Early research suggests that combining gaze tracking with brain activity monitoring could enable thought-based control systems.

The integration of artificial intelligence and machine learning will likely drive significant improvements in accuracy and usability. Future systems may require minimal or no calibration, adapt automatically to individual users, and provide more robust performance across diverse conditions.

As the technology matures, we can expect to see gaze tracking integrated into everyday devices and applications. Smartphones, tablets, and even household appliances could incorporate eye tracking capabilities, creating a more connected and responsive technological environment.

The potential for gaze tracking to enhance accessibility and inclusion cannot be overstated. As the technology becomes more affordable and user-friendly, it could provide unprecedented opportunities for individuals with disabilities to interact with digital systems and participate more fully in our increasingly digital world.`
    },
    {
      id: 'conclusion',
      title: 'Conclusion: A New Paradigm of Interaction',
      content: `As we conclude our exploration of gaze-tracking technology, it's clear that we're witnessing the emergence of a new paradigm in human-computer interaction. The ability to control digital systems through eye movement represents a fundamental shift toward more natural, intuitive interfaces that align with how humans naturally process information and interact with their environment.

The implications of this technology extend far beyond convenience. For individuals with disabilities, gaze tracking can provide life-changing access to digital tools and communication systems. For researchers and educators, it offers unprecedented insights into human cognition and learning processes. For designers and developers, it presents new opportunities to create more engaging and accessible user experiences.

However, realizing the full potential of gaze-tracking technology will require continued innovation, thoughtful design, and careful consideration of privacy and accessibility concerns. As the technology continues to mature, we must ensure that it serves to enhance human capabilities rather than replace them, and that it remains accessible to all users regardless of their abilities or circumstances.

The future of human-computer interaction is bright, and gaze tracking represents just one of many exciting developments on the horizon. As we continue to push the boundaries of what's possible, we're not just creating new technologies—we're reimagining the fundamental relationship between humans and machines in ways that promise to be more natural, more inclusive, and more empowering than ever before.`
    }
  ]

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          The Future of Human-Computer Interaction
        </h1>
        <p className="text-gray-600">
          A comprehensive exploration of gaze-tracking technology and its applications
        </p>
        {isCalibrated && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800 text-sm">
              <span className="font-medium">Eye tracking active:</span> Look at the top or bottom of the article to scroll. 
              Gaze at section headers for 1.5 seconds to expand them.
            </p>
          </div>
        )}
      </div>

      {/* Article Content */}
      <div 
        ref={articleRef}
        className="flex-1 overflow-y-auto bg-white"
        style={{ scrollBehavior: 'smooth' }}
      >
        <div className="max-w-4xl mx-auto p-6 space-y-8">
          {sampleContent.map((section, index) => (
            <article key={section.id} className="prose prose-lg max-w-none">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  {section.title}
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {section.content}
                </p>
              </div>

              {/* Expandable Section */}
              {index < sampleContent.length - 1 && (
                <div className="border-t pt-6">
                  <button
                    data-interactive
                    data-section-id={`expandable-${section.id}`}
                    onClick={() => toggleSection(`expandable-${section.id}`)}
                    className="group relative w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {expandedSections[`expandable-${section.id}`] ? 'Hide' : 'Show'} Additional Details
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {expandedSections[`expandable-${section.id}`] 
                            ? 'Click to collapse this section' 
                            : 'Gaze here for 1.5 seconds to expand detailed information about this topic'
                          }
                        </p>
                      </div>
                      <div className="text-gray-400 group-hover:text-gray-600">
                        {expandedSections[`expandable-${section.id}`] ? '−' : '+'}
                      </div>
                    </div>

                    {/* Fixation Progress Indicator */}
                    {isCalibrated && fixationProgress[index] > 0 && (
                      <div className="absolute top-0 left-0 h-1 bg-blue-500 rounded-t-lg transition-all duration-100"
                           style={{ width: `${fixationProgress[index]}%` }} />
                    )}
                  </button>

                  {expandedSections[`expandable-${section.id}`] && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Additional Information</h4>
                      <p className="text-blue-800 text-sm leading-relaxed">
                        This section contains supplementary information that expands on the main content. 
                        In a real application, this might include technical details, case studies, 
                        references, or related research findings that provide deeper context for 
                        the topics discussed above.
                      </p>
                      <p className="text-blue-800 text-sm leading-relaxed mt-3">
                        The expandable format allows readers to access additional information 
                        without cluttering the main narrative, creating a more focused and 
                        accessible reading experience.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ArticleContent
