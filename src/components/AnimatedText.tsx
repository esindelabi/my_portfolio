import { useState, useEffect } from 'react'

interface AnimatedTextProps {
  text: string
  speed?: number
  className?: string
}

export default function AnimatedText({ text, speed = 100, className = '' }: AnimatedTextProps) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCursor(!showCursor)
    }, 500)

    return () => clearTimeout(timer)
  }, [showCursor])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentIndex < text.length) {
          setDisplayText(text.slice(0, currentIndex + 1))
          setCurrentIndex(currentIndex + 1)
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (currentIndex > 0) {
          setDisplayText(text.slice(0, currentIndex - 1))
          setCurrentIndex(currentIndex - 1)
        } else {
          setIsDeleting(false)
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timer)
  }, [currentIndex, isDeleting, text, speed])

  return (
    <span className={`relative ${className}`}>
      {displayText}
      {showCursor && (
        <span className="inline-block w-0.5 h-8 ml-1 bg-cyan-400 animate-pulse" />
      )}
    </span>
  )
}

export function GlitchText({ text, className = '' }: { text: string; className?: string }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <span
      className={`relative inline-block ${isHovered ? 'animate-shake' : ''} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {text}
      {isHovered && (
        <>
          <span className="absolute top-0 left-0 text-red-500 opacity-70 animate-float">{text}</span>
          <span className="absolute top-0 left-0 text-cyan-500 opacity-70 animate-float stagger-2">{text}</span>
        </>
      )}
    </span>
  )
}

export function FadeInText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span
      className="inline-block animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {text}
    </span>
  )
}

export function WaveText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`inline-block ${className}`}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className="inline-block transition-transform duration-300 hover:-translate-y-2 hover:scale-110 hover:text-cyan-400 cursor-default"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}