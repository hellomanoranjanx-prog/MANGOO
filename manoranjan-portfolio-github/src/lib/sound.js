// Optional subtle Web Audio micro-interaction synthesizer.
// Strictly muted by default; plays only when explicitly enabled by the visitor.

let ctx = null
let enabled = false

export function isSoundEnabled() {
  return enabled
}

export function setSoundEnabled(next) {
  enabled = Boolean(next)
  if (enabled && typeof window !== 'undefined') {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (AudioCtx && !ctx) {
      ctx = new AudioCtx()
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    playClick()
  }
  return enabled
}

export function playTick() {
  if (!enabled || !ctx) return
  try {
    if (ctx.state === 'suspended') return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(640, now)
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.035)
    gain.gain.setValueAtTime(0.03, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.04)
  } catch {
    // Ignore audio context errors silently
  }
}

export function playClick() {
  if (!enabled || !ctx) return
  try {
    if (ctx.state === 'suspended') return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(520, now)
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.05)
    gain.gain.setValueAtTime(0.045, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.06)
  } catch {
    // Ignore audio context errors silently
  }
}
