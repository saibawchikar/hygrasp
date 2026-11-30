'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, AudioLines, BookOpen, Check, CheckCircle2, ChevronDown, CircleHelp, Copy, GraduationCap, LockKeyhole, Mic, RotateCcw, Share2, ShieldCheck, Sparkles, Square, Users, X } from 'lucide-react'

type Screen = 'home' | 'setup' | 'recording' | 'processing' | 'pack' | 'review' | 'shared'
type PackSection = 'focus' | 'emphasis' | 'notes' | 'formula' | 'example' | 'practice' | 'mcq' | 'flashcards'

const lessonLines = [
  'Today we are learning Ohm’s Law.',
  'It explains the relationship between voltage, current and resistance.',
  'The relationship is represented by V = IR.',
  'If voltage remains constant and resistance increases, the current decreases.',
]

const quizItems = [
  { question: 'A 10 Ω resistor has 2 A flowing through it. What is the voltage?', options: ['5 V', '12 V', '20 V', '24 V'], answer: 2, why: 'V = IR, so 10 Ω × 2 A = 20 V.' },
  { question: 'What happens to current when resistance increases at a constant voltage?', options: ['It increases', 'It decreases', 'It stays the same', 'It becomes zero'], answer: 1, why: 'From I = V/R, current falls as resistance rises.' },
  { question: 'Which unit measures electrical resistance?', options: ['Ampere', 'Volt', 'Watt', 'Ohm'], answer: 3, why: 'Resistance is measured in ohms (Ω).' },
]
const cards = [
  { q: 'What does voltage measure?', a: 'The potential difference between two points.' },
  { q: 'What is current?', a: 'The flow of electric charge through a conductor.' },
  { q: 'What does resistance do?', a: 'It opposes the flow of current.' },
  { q: 'State Ohm’s Law.', a: 'Voltage equals current multiplied by resistance: V = IR.' },
]
const filters: { id: PackSection | 'all'; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'focus', label: 'Exam focus' }, { id: 'emphasis', label: 'Teacher emphasized' }, { id: 'notes', label: 'Notes' }, { id: 'formula', label: 'Formula' }, { id: 'practice', label: 'Practice' }, { id: 'mcq', label: 'MCQs' }, { id: 'flashcards', label: 'Flashcards' },
]
const packSections: PackSection[] = ['focus', 'emphasis', 'notes', 'formula', 'example', 'practice', 'mcq', 'flashcards']
const sectionIds: Record<PackSection, string> = { focus: 'exam-focus', emphasis: 'teacher-emphasized', notes: 'quick-notes', formula: 'formula', example: 'worked-example', practice: 'practice', mcq: 'mcqs', flashcards: 'flashcards' }

function Brand() {
  return <a className="brand" href="#home" aria-label="Hygrasp home"><img className="brand-logo" src="/hygrasp-logo.png" alt="Hygrasp" /></a>
}

function Topbar({ right, back }: { right?: React.ReactNode; back?: () => void }) {
  return <header className="topbar"><div className="topbar-inner">{back ? <button className="back-button" onClick={back} aria-label="Go back"><ArrowLeft size={17} /></button> : null}<Brand/><div className="topbar-right">{right}</div></div></header>
}

function Tag({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'accent' }) {
  return <span className={`tag tag-${tone}`}>{children}</span>
}

function CardHeading({ icon, eyebrow, title }: { icon: React.ReactNode; eyebrow: string; title: string }) {
  return <div className="card-heading"><span className="card-icon">{icon}</span><div><div className="eyebrow">{eyebrow}</div><h3>{title}</h3></div></div>
}

export default function HygraspApp() {
  const [screen, setScreen] = useState<Screen>('home')
  const [elapsed, setElapsed] = useState(0)
  const [revealed, setRevealed] = useState(0)
  const [micError, setMicError] = useState('')
  const [processingStep, setProcessingStep] = useState(0)
  const [removed, setRemoved] = useState<PackSection[]>([])
  const [filter, setFilter] = useState<PackSection | 'all'>('all')
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [flipped, setFlipped] = useState<number[]>([])
  const [copied, setCopied] = useState(false)
  const [studentView, setStudentView] = useState(false)
  const [shared, setShared] = useState(false)
  const [meter, setMeter] = useState(0)
  const [meterReady, setMeterReady] = useState(false)
  const recordingStartedAt = useRef<number | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const audioContext = useRef<AudioContext | null>(null)
  const analyser = useRef<AnalyserNode | null>(null)
  const raf = useRef<number | null>(null)
  const chunks = useRef<Blob[]>([])
  const alive = useRef(true)

  const stopCapture = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current)
    raf.current = null
    if (recorder.current && recorder.current.state !== 'inactive') recorder.current.stop()
    recorder.current = null
    stream.current?.getTracks().forEach((track) => track.stop())
    stream.current = null
    analyser.current?.disconnect()
    analyser.current = null
    setMeterReady(false)
    void audioContext.current?.close()
    audioContext.current = null
    recordingStartedAt.current = null
    setMeter(0)
  }, [])

  useEffect(() => {
    alive.current = true
    return () => { alive.current = false; stopCapture() }
  }, [stopCapture])

  useEffect(() => {
    if (screen !== 'recording') return
    const tick = () => {
      if (recordingStartedAt.current) setElapsed(Math.floor((Date.now() - recordingStartedAt.current) / 1000))
    }
    tick()
    const timer = window.setInterval(tick, 250)
    return () => window.clearInterval(timer)
  }, [screen])

  useEffect(() => {
    if (screen !== 'recording') return
    const interval = window.setInterval(() => setRevealed((value) => Math.min(value + 1, lessonLines.length)), 4400)
    return () => window.clearInterval(interval)
  }, [screen])

  useEffect(() => {
    if (screen !== 'processing') return
    setProcessingStep(0)
    const timers = [1500, 3000, 4500, 6000].map((delay, index) => window.setTimeout(() => setProcessingStep(index + 1), delay))
    const finish = window.setTimeout(() => setScreen('pack'), 7300)
    return () => { timers.forEach(window.clearTimeout); window.clearTimeout(finish) }
  }, [screen])

  useEffect(() => {
    if (screen !== 'recording' || !meterReady || !analyser.current) return
    const data = new Uint8Array(analyser.current.fftSize)
    const draw = () => {
      if (!analyser.current) return
      analyser.current.getByteTimeDomainData(data)
      const volume = data.reduce((sum, sample) => sum + Math.abs(sample - 128), 0) / data.length
      setMeter(Math.min(volume / 20, 1))
      raf.current = requestAnimationFrame(draw)
    }
    draw()
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [screen, micError, meterReady])

  const beginCapture = async (demo = false) => {
    setMicError('')
    chunks.current = []
    recordingStartedAt.current = demo ? Date.now() : null
    setElapsed(0)
    setRevealed(0)
    setScreen('recording')
    if (demo) return
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('This browser cannot access a microphone. You can still continue with a demo capture.')
      return
    }
    try {
      const liveStream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!alive.current) { liveStream.getTracks().forEach((track) => track.stop()); return }
      stream.current = liveStream
      if (typeof MediaRecorder === 'undefined') {
        setMicError('Audio recording is not supported in this browser. Continue with a demo capture instead.')
        liveStream.getTracks().forEach((track) => track.stop())
        stream.current = null
        return
      }
      const mediaRecorder = new MediaRecorder(liveStream)
      recorder.current = mediaRecorder
      mediaRecorder.ondataavailable = (event) => { if (event.data.size) chunks.current.push(event.data) }
      mediaRecorder.start()
      recordingStartedAt.current = Date.now()
      const context = new AudioContext()
      audioContext.current = context
      await context.resume()
      const source = context.createMediaStreamSource(liveStream)
      const meterNode = context.createAnalyser()
      meterNode.fftSize = 256
      source.connect(meterNode)
      analyser.current = meterNode
      setMeterReady(true)
    } catch (error) {
      const name = error instanceof DOMException ? error.name : ''
      setMicError(name === 'NotAllowedError' || name === 'PermissionDeniedError'
        ? 'Microphone access was denied. Allow access in your browser, or continue with a demo capture.'
        : name === 'NotFoundError' || name === 'DevicesNotFoundError'
          ? 'We couldn’t find a microphone on this device. Connect one, or continue with a demo capture.'
          : 'We couldn’t start the microphone. Check your browser settings, or continue with a demo capture.')
      stopCapture()
      recordingStartedAt.current = Date.now()
    }
  }

  const endLecture = () => {
    stopCapture()
    setScreen('processing')
  }

  const reset = () => {
    stopCapture()
    setElapsed(0); setRevealed(0); setMicError(''); setProcessingStep(0); setRemoved([]); setFilter('all'); setAnswers({}); setFlipped([]); setStudentView(false); setShared(false); setScreen('home')
  }

  const copyFormula = async () => {
    try { await navigator.clipboard.writeText('V = IR') } catch { /* Clipboard can be unavailable in embedded preview contexts. */ }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const navigateFilter = (next: PackSection | 'all') => {
    setFilter(next)
    if (next !== 'all') document.getElementById(sectionIds[next])?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else document.getElementById('pack-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toggleFlashcard = (index: number) => setFlipped((items) => items.includes(index) ? items.filter((item) => item !== index) : [...items, index])
  const renderPackSection = (section: PackSection, isReview = false) => {
    if (removed.includes(section)) return null
    const removeButton = isReview ? <button className="remove-button" onClick={() => setRemoved((items) => [...items, section])} aria-label={`Remove ${section}`}><X size={15}/> Remove</button> : null
    switch (section) {
      case 'focus': return <article className="study-card focus-card" id={sectionIds.focus} key={section}><CardHeading icon={<Sparkles size={17}/>} eyebrow="EXAM FOCUS" title="The idea to remember"/><p>Ohm’s Law describes the relationship between potential difference, current, and resistance.</p>{removeButton}</article>
      case 'emphasis': return <article className="study-card emphasis-card" id={sectionIds.emphasis} key={section}><CardHeading icon={<GraduationCap size={17}/>} eyebrow="TEACHER EMPHASIZED" title="One thing to remember"/><p className="emphasis-quote">“Remember the relationship: <strong>V = IR</strong>”</p>{removeButton}</article>
      case 'notes': return <article className="study-card" id={sectionIds.notes} key={section}><CardHeading icon={<BookOpen size={17}/>} eyebrow="QUICK NOTES" title="The essentials"/><ul className="note-list"><li>Voltage is potential difference.</li><li>Current is the flow of electric charge.</li><li>Resistance opposes current.</li><li>At constant resistance, current increases with voltage.</li></ul>{removeButton}</article>
      case 'formula': return <article className="study-card formula-card" id={sectionIds.formula} key={section}><CardHeading icon={<span className="formula-icon">ƒx</span>} eyebrow="FORMULA" title="Ohm’s Law"/><div className="formula-row"><span>V = IR</span><button className="copy-button" onClick={copyFormula}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? 'Copied ✓' : 'Copy'}</button></div>{removeButton}</article>
      case 'example': return <article className="study-card" id={sectionIds.example} key={section}><CardHeading icon={<span>∑</span>} eyebrow="WORKED EXAMPLE" title="Put it into practice"/><p>V = 12 V, R = 4 Ω <span className="muted-inline">→</span> I = V/R = <strong>3 A</strong></p><div className="review-note"><Tag tone="accent">Needs review</Tag><span>Low confidence — teacher should verify</span></div>{removeButton}</article>
      case 'practice': return <article className="study-card" id={sectionIds.practice} key={section}><CardHeading icon={<span>✎</span>} eyebrow="PRACTICE" title="Try these yourself"/><ol className="question-list"><li>A 10 Ω resistor has 2 A through it. What is the voltage?</li><li>A 12 V battery is connected to a 6 Ω resistor. Find the current.</li><li>What resistance allows 3 A to flow at 9 V?</li></ol>{removeButton}</article>
      case 'mcq': return <article className="study-card" id={sectionIds.mcq} key={section}><CardHeading icon={<CircleHelp size={17}/>} eyebrow="QUICK CHECK" title="Check your understanding"/><div className="quiz-list">{quizItems.map((item, qi) => <div className="quiz-item" key={item.question}><p className="quiz-question">{qi + 1}. {item.question}</p><div className="option-grid">{item.options.map((option, oi) => <button key={option} onClick={() => setAnswers((previous) => ({ ...previous, [qi]: oi }))} className={`option-button ${answers[qi] === oi ? oi === item.answer ? 'is-correct' : 'is-wrong' : ''}`} aria-pressed={answers[qi] === oi}>{option}{answers[qi] === oi ? (oi === item.answer ? <Check size={14}/> : <X size={14}/>) : null}</button>)}</div>{answers[qi] !== undefined && <p className={`answer-note ${answers[qi] === item.answer ? 'correct-note' : 'wrong-note'}`}>{answers[qi] === item.answer ? 'That’s right. ' : 'Not quite. '}{item.why}</p>}</div>)}</div>{removeButton}</article>
      case 'flashcards': return <article className="study-card" id={sectionIds.flashcards} key={section}><CardHeading icon={<RotateCcw size={17}/>} eyebrow="FLASHCARDS" title="Tap to turn over"/><div className="flashcard-grid">{cards.map((card, index) => <button key={card.q} className={`flashcard ${flipped.includes(index) ? 'flipped' : ''}`} onClick={() => toggleFlashcard(index)} aria-label={`Flashcard ${index + 1}: ${flipped.includes(index) ? 'show question' : 'show answer'}`}><span className="flashcard-inner"><span className="flash-face flash-front"><small>QUESTION {index + 1}</small>{card.q}</span><span className="flash-face flash-back"><small>ANSWER</small>{card.a}</span></span></button>)}</div>{removeButton}</article>
    }
  }

  const viewToggle = <button className={`view-toggle ${studentView ? 'active' : ''}`} onClick={() => setStudentView((value) => !value)} aria-pressed={studentView}>{studentView ? 'Student view' : 'Teacher view'} <span className="toggle-knob"/></button>

  if (studentView && ['pack', 'review', 'shared'].includes(screen)) return <div className="app-shell"><Topbar right={viewToggle}/><main className="student-content"><Tag tone="accent"><Check size={13}/> Teacher-approved</Tag><h1>Study Pack</h1><p className="student-subtitle">Physics · Ohm’s Law</p><div className="student-privacy"><LockKeyhole size={15}/> No audio. No transcript. Just the lesson, made clear.</div><div className="pack-grid">{packSections.map((section) => renderPackSection(section))}</div></main></div>

  return <div className="app-shell">
    <Topbar right={['pack', 'review', 'shared'].includes(screen) ? viewToggle : <span className="topbar-class"><span className="class-dot"/>Class 11-A</span>} back={['setup', 'recording'].includes(screen) ? () => { stopCapture(); setScreen('home') } : undefined}/>

    {screen === 'home' && <main className="home-layout"><section className="home-main"><div className="home-copy"><Tag tone="accent"><span className="live-dot"/> CLASS RECORDER · READY</Tag><p className="course-line">PHYSICS <span>·</span> CLASS 11-A</p><div className="today-label">TODAY&apos;S LECTURE</div><h1>Ohm&apos;s Law<span className="title-period">.</span></h1><p className="home-subtitle">One lesson. A whole class that gets it.</p><div className="start-row"><button className="primary-button" onClick={() => setScreen('setup')}><Mic size={17} strokeWidth={2.3}/> Start lecture <ArrowRight size={17}/></button><span className="student-count"><Users size={16}/> 40 students</span></div><div className="private-line"><LockKeyhole size={15}/><span>Teacher audio stays private. Only the approved Study Pack is shared with your class.</span></div></div><div className="home-art" aria-hidden="true"><div className="art-card art-card-class"><span className="art-card-label">CLASS 11-A</span><strong>40 learners</strong><span>Physics · Today</span><div className="class-avatar-row"><i/><i/><i/><i/><b>+36</b></div></div><div className="art-card art-card-lesson"><span className="art-card-label">CLASSROOM JOURNAL</span><span className="journal-date">TODAY · PHYSICS</span><strong>Ohm&apos;s Law</strong><span className="lesson-formula">V = IR</span><span className="lesson-divider"/><span className="lesson-meta">Private capture · Study Pack</span></div><div className="art-card art-card-pack"><span className="art-card-label">STUDY PACK</span><strong>Private by design</strong><span>Only teacher-approved notes are shared.</span></div></div></section><section className="flow-strip" aria-label="How Hygrasp works"><div className="flow-item"><span className="flow-number">01</span><span>One classroom voice</span></div><ArrowRight className="flow-arrow" size={16}/><div className="flow-item"><span className="flow-number">02</span><span>One captured lesson</span></div><ArrowRight className="flow-arrow" size={16}/><div className="flow-item"><span className="flow-number">03</span><span>One shared Study Pack</span></div></section><footer className="home-footer"><span>Built for the moments that matter in class.</span><span>Private by design <LockKeyhole size={13}/></span></footer></main>}

    {screen === 'setup' && <main className="narrow-page setup-page"><Tag>PHYSICS · CLASS 11-A</Tag><div className="setup-mark"><Mic size={24}/></div><p className="eyebrow">TODAY&apos;S LECTURE</p><h1>Ohm&apos;s Law</h1><p className="setup-description">Your teacher&apos;s voice will be privately captured and used to create the class Study Pack.</p><div className="privacy-card"><div className="privacy-icon"><ShieldCheck size={19}/></div><div><strong>Private classroom capture</strong><p>The original lecture remains private. Only the approved learning material is shared.</p></div></div><button className="primary-button full-button" onClick={() => void beginCapture()}><Mic size={17}/> Start recording <ArrowRight size={17}/></button><button className="text-button" onClick={() => setScreen('home')}><ArrowLeft size={15}/> Back to dashboard</button></main>}

    {screen === 'recording' && <main className="record-page"><div className="record-heading"><Tag tone="accent"><span className="pulse-dot"/> RECORDING</Tag><p className="course-line">PHYSICS <span>·</span> CLASS 11-A</p><h1>Ohm&apos;s Law</h1><p className="record-time">{String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')}</p></div><div className="record-orb-wrap"><div className="record-halo"/><div className="record-orb" style={{ transform: `scale(${1 + meter * 0.13})` }}><AudioLines size={34}/></div><div className="orb-caption"><span className="pulse-dot"/> Listening</div></div><div className="record-privacy"><LockKeyhole size={15}/><span>Private — Hygrasp is quietly capturing today&apos;s lesson.</span></div>{micError && <div className="error-card" role="status"><strong>Microphone unavailable</strong><p>{micError}</p><div><button onClick={() => void beginCapture()} className="small-action">Try again</button><button onClick={() => void beginCapture(true)} className="small-action">Continue with demo capture</button></div></div>}<section className="capture-card"><div className="capture-head"><div><p className="eyebrow">LIVE LESSON CAPTURE</p><h2>Key moments</h2></div><span className="sample-label"><span className="live-dot"/> Sample capture</span></div><div className="capture-lines">{lessonLines.slice(0, revealed).map((line, index) => <p className="capture-line" key={line}><span className="line-index">0{index + 1}</span>{line}</p>)}{revealed === 0 && <p className="capture-wait"><span className="typing-dots"><i/><i/><i/></span>Listening for the first key moment…</p>}</div><p className="demo-note">Demo-safe lesson capture. Not guaranteed speech transcription.</p></section><button className="end-button" onClick={endLecture}><Square size={14} fill="currentColor"/> End lecture</button></main>}

    {screen === 'processing' && <main className="narrow-page processing-page"><div className="processing-icon"><Sparkles size={24}/></div><Tag tone="accent">LESSON SECURED · {String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')}</Tag><h1>Lecture captured<span className="title-period">.</span></h1><p className="setup-description">Turning today&apos;s lesson into something you can actually study.</p><div className="processing-list">{['Lecture captured', 'Understanding the lesson', 'Finding important concepts', 'Building Study Pack'].map((step, index) => <div className={`processing-row ${processingStep > index ? 'done' : processingStep === index ? 'working' : ''}`} key={step}><span className="processing-check">{processingStep > index ? <Check size={15}/> : processingStep === index ? <span className="mini-spinner"/> : <span className="empty-circle"/>}</span><span>{step}</span>{processingStep > index && <span className="complete-label">Done</span>}</div>)}</div><p className="processing-foot"><LockKeyhole size={14}/> The original recording is never shared.</p></main>}

    {(screen === 'pack' || screen === 'review') && <main className="pack-page"><div className="pack-title-row"><div><Tag tone="accent">{screen === 'review' ? 'TEACHER REVIEW' : <><CheckCircle2 size={13}/> STUDY PACK READY</>}</Tag><h1>{screen === 'review' ? 'A quick teacher check.' : 'A better way to remember.'}</h1><p className="pack-subtitle">Physics · Ohm&apos;s Law <span>·</span> Created from today&apos;s classroom lesson</p></div><div className="pack-title-icon"><BookOpen size={24}/></div></div>{screen === 'review' && <div className="review-banner"><ShieldCheck size={18}/><div><strong>Nothing reaches your class until you approve it.</strong><span>Remove anything that doesn&apos;t feel right, then publish the pack.</span></div></div>}<div className="filter-wrap"><div className="filter-pills" role="tablist" aria-label="Study pack sections">{filters.map((item) => <button className={`filter-pill ${filter === item.id ? 'selected' : ''}`} key={item.id} onClick={() => navigateFilter(item.id)} role="tab" aria-selected={filter === item.id}>{item.label}</button>)}</div><span className="scroll-hint">Swipe to explore <ArrowRight size={13}/></span></div><div className="pack-grid" id="pack-content">{packSections.map((section) => renderPackSection(section, screen === 'review'))}</div><div className="pack-footer">{screen === 'pack' ? <><div className="footer-privacy"><LockKeyhole size={15}/> Your recording stays private. This pack is all students will see.</div><button className="primary-button" onClick={() => { setFilter('all'); setScreen('review'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Continue to share <ArrowRight size={16}/></button></> : <><button className="text-button" onClick={() => { setFilter('all'); setScreen('pack'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><ArrowLeft size={15}/> Back to Study Pack</button><button className="primary-button" onClick={() => { setShared(true); setScreen('shared'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><ShieldCheck size={16}/> Approve & publish to class <ArrowRight size={16}/></button></>}</div></main>}

    {screen === 'shared' && <main className="narrow-page shared-page"><div className="shared-check"><Check size={31}/></div><Tag tone="accent"><CheckCircle2 size={13}/> TEACHER-APPROVED</Tag><h1>Made for the whole class.</h1><p className="shared-subtitle">Class 11-A <span>·</span> Study Pack</p><div className="student-avatars" aria-label="40 class members"><span>AM</span><span>JK</span><span>SL</span><span>TN</span><span>+35</span></div><strong className="shared-count">Shared with 40 students</strong><div className="share-badges"><Tag tone="accent"><Check size={13}/> Teacher-approved</Tag><Tag><LockKeyhole size={13}/> Original lecture remains private</Tag></div><p className="shared-message">Your class receives the learning material — <strong>not the recording.</strong></p><div className="shared-actions"><button className="primary-button" onClick={reset}><RotateCcw size={16}/> Reset demo</button><button className="text-button" onClick={() => { setStudentView(true); setScreen('shared') }}>Preview student view <ArrowRight size={15}/></button></div></main>}
  </div>
}
