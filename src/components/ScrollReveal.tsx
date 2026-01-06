import { ReactNode } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

interface ScrollRevealProps {
  children: ReactNode
  animation?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scaleIn' | 'bounceIn'
  delay?: number
  duration?: number
  className?: string
  threshold?: number
}

export default function ScrollReveal({
  children,
  animation = 'fadeUp',
  delay = 0,
  duration = 500,
  className = '',
  threshold = 0.1,
}: ScrollRevealProps) {
  const ref = useScrollAnimation<HTMLDivElement>({ threshold })

  const animationStyles: Record<string, string> = {
    fadeUp: 'opacity-0 translate-y-8',
    fadeIn: 'opacity-0',
    slideLeft: 'opacity-0 -translate-x-8',
    slideRight: 'opacity-0 translate-x-8',
    scaleIn: 'opacity-0 scale-95',
    bounceIn: 'opacity-0 translate-y-12',
  }

  return (
    <div
      ref={ref}
      className={`${animationStyles[animation]} ${className}`}
      style={{
        transition: `all ${duration}ms ease-out`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

interface StaggeredListProps {
  children: ReactNode[]
  animation?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight'
  staggerDelay?: number
  className?: string
}

export function StaggeredList({
  children,
  animation = 'fadeUp',
  staggerDelay = 100,
  className = '',
}: StaggeredListProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <ScrollReveal
          key={index}
          animation={animation}
          delay={index * staggerDelay}
        >
          {child}
        </ScrollReveal>
      ))}
    </div>
  )
}

interface ParallaxSectionProps {
  children: ReactNode
  speed?: number
  className?: string
}

export function ParallaxSection({ children, speed = 0.5, className = '' }: ParallaxSectionProps) {
  const ref = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: `translateY(${speed * 50}px)`,
        transition: 'transform 0.3s ease-out',
      }}
    >
      {children}
    </div>
  )
}

interface CounterProps {
  value: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function Counter({ value, prefix = '', suffix = '', className = '' }: CounterProps) {
  return (
    <span className={className}>
      {prefix}{value}{suffix}
    </span>
  )
}
