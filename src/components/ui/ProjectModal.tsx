'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ExternalLink, Github, ChevronRight } from 'lucide-react'
import type { Project } from '@/data/projects'

const GRADIENT = 'linear-gradient(135deg, #0a0a0a 0%, #0c0c0c 60%, #0f0a05 100%)'

interface Props {
  project: Project | null
  projects: Project[]
  onClose: () => void
  onNavigate: (p: Project) => void
}

export function ProjectModal({ project, projects, onClose, onNavigate }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      const idx = projects.findIndex((p) => p.name === project?.name)
      if (e.key === 'ArrowRight' && idx < projects.length - 1) onNavigate(projects[idx + 1])
      if (e.key === 'ArrowLeft'  && idx > 0)                   onNavigate(projects[idx - 1])
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [project, projects, onClose, onNavigate])

  useEffect(() => {
    if (project) document.body.style.overflow = 'hidden'
    else          document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [project])

  const currentIdx  = project ? projects.findIndex((p) => p.name === project.name) : -1
  const nextProject = currentIdx >= 0 && currentIdx < projects.length - 1
    ? projects[currentIdx + 1]
    : null

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(6px)' }}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none px-4">
            <div className="flex items-end gap-3 pointer-events-auto">

              <motion.div
                key={project.name}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1,    y: 0  }}
                exit={{    opacity: 0, scale: 0.94, y: 20 }}
                transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
                className="relative rounded-2xl overflow-hidden flex flex-col"
                style={{
                  width:     'min(430px, 92vw)',
                  maxHeight: '90vh',
                  background: 'var(--bg-card)',
                  border:     '1px solid var(--border-strong)',
                  boxShadow:  '0 32px 80px rgba(0,0,0,0.7)',
                }}
              >
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-150 hover:border-[--border-hover]"
                  style={{
                    background: 'rgba(0,0,0,0.55)',
                    border:     '1px solid rgba(255,255,255,0.12)',
                    color:      'var(--fg-muted)',
                  }}
                >
                  <X size={13} />
                </button>

                <div
                  className="relative shrink-0 overflow-hidden"
                  style={{ height: 220, background: GRADIENT }}
                >
                  {project.screenshot && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.screenshot}
                      alt={project.name}
                      className="w-full h-full object-cover object-top"
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                    />
                  )}
                </div>

                <div className="p-5 overflow-y-auto flex flex-col gap-3" style={{ flex: '1 1 auto' }}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-xl font-bold text-[--fg]">{project.name}</h2>
                      <p className="text-xs font-mono text-[--fg-muted] mt-0.5">{project.tagline}</p>
                    </div>
                    {project.badge && (
                      <span
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md shrink-0 mt-1"
                        style={{
                          background: 'var(--orange-10)',
                          color:      'var(--orange)',
                          border:     '1px solid var(--orange-25)',
                        }}
                      >
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[--fg-secondary] leading-relaxed">
                    {project.description}
                  </p>

                  {project.stack.length > 0 && (
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[--fg-muted] mb-2">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech.name}
                            className="text-xs px-2.5 py-1 rounded-full text-[--fg-secondary]"
                            style={{
                              border:     '1px solid var(--border-strong)',
                              background: 'var(--bg)',
                            }}
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 mt-1">
                    {project.status === 'live' && (
                      <a
                        href={project.website || project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 hover:opacity-90"
                        style={{ background: 'var(--accent)', color: 'var(--bg)' }}
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-sm font-medium text-[--fg-secondary] hover:text-[--fg] transition-all duration-150 ${project.status !== 'live' ? 'flex-1' : ''}`}
                      style={{
                        border:     '1px solid var(--border-strong)',
                        background: 'var(--bg)',
                      }}
                    >
                      <Github size={14} />
                      Source Code
                    </a>
                  </div>
                </div>
              </motion.div>

              {nextProject && (
                <motion.button
                  key={`next-${nextProject.name}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{    opacity: 0, x: 12 }}
                  transition={{ duration: 0.25, delay: 0.1 }}
                  onClick={() => onNavigate(nextProject)}
                  className="hidden sm:flex flex-col overflow-hidden rounded-xl group shrink-0 transition-all duration-200 hover:-translate-y-1"
                  style={{
                    width:      96,
                    border:     '1px solid var(--border)',
                    background: 'var(--bg-card)',
                  }}
                >
                  <div
                    className="w-full overflow-hidden shrink-0"
                    style={{ height: 64, background: GRADIENT }}
                  >
                    {nextProject.screenshot && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={nextProject.screenshot}
                        alt={nextProject.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                      />
                    )}
                  </div>
                  <div className="px-2 py-2.5 text-center flex flex-col items-center gap-1">
                    <p className="text-[9px] font-mono uppercase tracking-[0.15em] text-[--fg-muted]">
                      Next
                    </p>
                    <ChevronRight size={12} style={{ color: 'var(--fg-muted)' }} />
                  </div>
                </motion.button>
              )}
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
