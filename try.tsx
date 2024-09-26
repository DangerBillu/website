'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function PortfolioLanding() {
  const containerRef = useRef(null)
  const textRef = useRef(null)
  const projectsRef = useRef(null)
  const resumeRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const text = textRef.current
    const projects = projectsRef.current
    const resume = resumeRef.current

    gsap.set([container, text, projects, resume], { autoAlpha: 0 })

    const tl = gsap.timeline()

    tl.fromTo(
      container,
      { scale: 0, rotation: -5 },
      { duration: 1, scale: 1, rotation: 0, autoAlpha: 1, ease: 'elastic.out(1, 0.5)' }
    )
      .to(text, { duration: 0.5, autoAlpha: 1, y: 20, ease: 'power2.out' })
      .to([projects, resume], { duration: 0.5, autoAlpha: 1, y: 20, ease: 'power2.out', stagger: 0.2 })

    // Hover animations
    const hoverAnimation = (target) => {
      gsap.to(target, {
        duration: 0.3,
        backgroundSize: '100% 2px',
        ease: 'power1.out',
      })
    }

    const hoverOutAnimation = (target) => {
      gsap.to(target, {
        duration: 0.3,
        backgroundSize: '0% 2px',
        ease: 'power1.out',
      })
    }

    projects.addEventListener('mouseenter', () => hoverAnimation(projects))
    projects.addEventListener('mouseleave', () => hoverOutAnimation(projects))
    resume.addEventListener('mouseenter', () => hoverAnimation(resume))
    resume.addEventListener('mouseleave', () => hoverOutAnimation(resume))

    return () => {
      projects.removeEventListener('mouseenter', () => hoverAnimation(projects))
      projects.removeEventListener('mouseleave', () => hoverOutAnimation(projects))
      resume.removeEventListener('mouseenter', () => hoverAnimation(resume))
      resume.removeEventListener('mouseleave', () => hoverOutAnimation(resume))
    }
  }, [])

  return (
    <div className="min-h-screen bg-yellow-100 flex items-center justify-center p-4">
      <div
        ref={containerRef}
        className="bg-white border-8 border-black shadow-[20px_20px_0_0_rgba(0,0,0,1)] p-8 max-w-3xl w-full transform"
      >
        <div
          ref={textRef}
          className="text-4xl md:text-6xl font-bold text-center mb-8 bg-red-500 text-white p-6 rounded-lg shadow-lg"
        >
          hi👋 I&apos;m Arnav
        </div>
        <p className="text-xl md:text-2xl text-center mb-8">
          A high school student at Amity International School, with a passion for Web and App Development.
        </p>
        <p className="text-lg md:text-xl text-center mb-8">
          Feel free to explore my{' '}
          <span
            ref={projectsRef}
            className="font-bold text-blue-600 bg-gradient-to-r from-blue-600 to-blue-600 bg-no-repeat bg-left-bottom bg-[length:0%_2px]"
          >
            projects
          </span>{' '}
          and check out my{' '}
          <span
            ref={resumeRef}
            className="font-bold text-green-600 bg-gradient-to-r from-green-600 to-green-600 bg-no-repeat bg-left-bottom bg-[length:0%_2px]"
          >
            resume
          </span>
        </p>
      </div>
    </div>
  )
}