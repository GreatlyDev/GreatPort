"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Pause, Play, X } from "lucide-react"
import { communityPhotos, projectMedia } from "@/lib/studio-media"

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return reduced
}

type GalleryProps = {
  project: keyof typeof projectMedia
  trigger?: string
  initialSlide?: number
}

export function ProjectGallery({ project, trigger, initialSlide = 0 }: GalleryProps) {
  const media = projectMedia[project]
  const [index, setIndex] = useState(initialSlide)
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const slide = media.slides[index]
  const detail = "detail" in slide ? slide.detail : media.status
  const count = `${String(index + 1).padStart(2, "0")} / ${String(media.slides.length).padStart(2, "0")}`
  const select = (next: number) => setIndex((next + media.slides.length) % media.slides.length)
  function showGallery() {
    dialog.current?.showModal()
    setOpen(true)
  }
  const keyboard = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
    event.preventDefault()
    select(event.key === "Home" ? 0 : event.key === "End" ? media.slides.length - 1 : index + (event.key === "ArrowRight" ? 1 : -1))
  }
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = previous }
  }, [open])

  return (
    <>
      {trigger ? (
        <button type="button" ref={opener} className="media-open gallery-link" aria-haspopup="dialog"
          aria-label={`${trigger}: ${media.title}`} onClick={showGallery}>
          {trigger} <Maximize2 aria-hidden="true" />
        </button>
      ) : (
      <figure className="project-figure project-carousel" role="region" aria-roledescription="carousel" aria-label={`${media.title} project gallery`} tabIndex={0} onKeyDown={keyboard}>
        <div className="project-media-stage">
          <button ref={opener} type="button" className="media-open" aria-label={`Enlarge ${media.title} image`} title="Enlarge image" onClick={showGallery}>
            <img className="project-shot" src={slide.src} width={1280} height={720} alt={slide.alt} loading="lazy" decoding="async" />
            <span className="expand-mark"><Maximize2 aria-hidden="true" /></span>
          </button>
        </div>
        <figcaption className="project-media-toolbar">
          <div className="media-caption"><strong>{slide.caption}</strong><span>{detail}</span></div>
          <div className="media-controls">
            <span className="slide-count" aria-live="polite" aria-label={`${media.title} image ${index + 1} of ${media.slides.length}`}>{count}</span>
            <button className="icon-button" type="button" aria-label={`Previous ${media.title} image`} title="Previous image" onClick={() => select(index - 1)}><ArrowLeft aria-hidden="true" /></button>
            <button className="icon-button" type="button" aria-label={`Next ${media.title} image`} title="Next image" onClick={() => select(index + 1)}><ArrowRight aria-hidden="true" /></button>
          </div>
        </figcaption>
        {media.href && <a className="media-site-link" href={media.href} target="_blank" rel="noopener noreferrer">{media.linkLabel}<ArrowUpRight aria-hidden="true" /></a>}
      </figure>
      )}
      <dialog ref={dialog} className="project-lightbox" aria-label={`${media.title} image viewer`} onKeyDown={keyboard} onClose={() => { setOpen(false); opener.current?.focus() }} onClick={event => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current?.close()
      }}>
        <div className="lightbox-header">
          <div><strong>{media.title}</strong><p>{slide.caption}</p></div>
          <a className="full-size" href={slide.src} target="_blank" rel="noopener noreferrer" aria-label={`Full size: ${slide.caption} (opens in a new tab)`}>
            Full size <ArrowUpRight aria-hidden="true" />
          </a>
          <button type="button" className="icon-button" aria-label="Close image viewer" title="Close" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        </div>
        <div className="lightbox-image-wrap">{open && <img className="lightbox-image" src={slide.src} alt={slide.alt} />}</div>
        <div className="lightbox-footer"><span>{detail}</span><div>
          <button className="icon-button" type="button" aria-label="Previous image" title="Previous image" onClick={() => select(index - 1)}><ArrowLeft aria-hidden="true" /></button>
          <span className="lightbox-count" aria-live="polite">{count}</span>
          <button className="icon-button" type="button" aria-label="Next image" title="Next image" onClick={() => select(index + 1)}><ArrowRight aria-hidden="true" /></button>
        </div></div>
      </dialog>
    </>
  )
}

export function CommunityGallery() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [manualPlay, setManualPlay] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const active = communityPhotos[index]
  const select = (next: number) => {
    setPaused(true)
    setManualPlay(false)
    setIndex((next + communityPhotos.length) % communityPhotos.length)
  }
  const playing = !paused && (manualPlay || (!hovered && !focused)) && !reduced && visible && pageVisible
  const playbackLabel = reduced ? "Slideshow paused for reduced motion" : paused ? "Play slideshow" : "Pause slideshow"

  useEffect(() => {
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting), { threshold: 0.1 })
    if (section.current) observer.observe(section.current)
    const visibility = () => setPageVisible(!document.hidden)
    visibility()
    document.addEventListener("visibilitychange", visibility)
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", visibility) }
  }, [])
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex(current => (current + 1) % communityPhotos.length), 6500)
    return () => clearInterval(timer)
  }, [playing, index])

  return (
    <section ref={section} id="moments" className="moments-section section-band" aria-labelledby="moments-title"
      onPointerEnter={event => {
        if (event.pointerType !== "mouse") return
        setHovered(true)
        setManualPlay(false)
      }} onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => { setFocused(true); setManualPlay(false) }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
      <div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">03 / Outside the editor</p><h2 id="moments-title">Community &amp; milestones</h2></div>
          <div className="gallery-controls">
            <button type="button" className="icon-button" aria-label="Previous photo" title="Previous photo" onClick={() => select(index - 1)}><ArrowLeft aria-hidden="true" /></button>
            <button type="button" className="icon-button" aria-label={playbackLabel} title={playbackLabel} disabled={reduced}
              onClick={() => { setManualPlay(paused); setPaused(!paused) }}>
              {paused || reduced ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
            <button type="button" className="icon-button" aria-label="Next photo" title="Next photo" onClick={() => select(index + 1)}><ArrowRight aria-hidden="true" /></button>
          </div>
        </div>
        <div className="gallery" role="region" aria-roledescription="carousel" aria-label="Career and community photos">
          <figure className="gallery-stage">{communityPhotos.map((photo, i) => <img key={photo.src} className={`gallery-image ${i === index ? "is-active" : ""}`} src={photo.src} width={1920} height={1280} alt={photo.alt} aria-hidden={i !== index} loading="lazy" decoding="async" />)}</figure>
          <div className="gallery-aside">
            <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
              <span className="photo-counter">{String(index + 1).padStart(2, "0")} / 04</span>
              <h3>{active.title}</h3>
              {/* The tallest caption sizes the shared grid cell, even with enlarged text. */}
              <p className="grid">
                {communityPhotos.map((photo, i) => (
                  <span key={photo.src} className="col-start-1 row-start-1 aria-hidden:invisible" aria-hidden={i !== index}>
                    {photo.caption}
                  </span>
                ))}
              </p>
            </div>
            <div className="photo-selectors" role="group" aria-label="Choose photo">{communityPhotos.map((photo, i) => <button key={photo.src} type="button" aria-label={`Show photo ${i + 1}: ${photo.title}`} aria-pressed={i === index} onClick={() => select(i)}><span /></button>)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
