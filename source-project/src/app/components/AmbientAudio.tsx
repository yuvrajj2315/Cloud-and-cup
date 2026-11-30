import { useCallback, useEffect, useRef, useState } from 'react'

import { cx } from './ui'

/**
 * A soft, generative café ambience — no audio file, no licence, nothing to load.
 * Warm pad chords, a low room tone and a long reverb tail, synthesised with the
 * Web Audio API. It begins only after the first real interaction (browser policy)
 * and can be muted from the persistent control.
 */

type Engine = {
  ctx: AudioContext
  master: GainNode
  timer: number
  next: number
}

const CHORDS = [
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
  [110.0, 146.83, 174.61, 220.0], // Am7
  [87.31, 130.81, 164.81, 220.0], // Fmaj7
  [98.0, 123.47, 146.83, 196.0], // G
]

function reverbImpulse(ctx: AudioContext) {
  const seconds = 3.6
  const buffer = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel)
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2.6)
    }
  }
  return buffer
}

function createEngine(): Engine {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  const ctx = new AudioCtx()

  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)

  const reverb = ctx.createConvolver()
  reverb.buffer = reverbImpulse(ctx)
  const wet = ctx.createGain()
  wet.gain.value = 0.55
  reverb.connect(wet).connect(master)

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 900
  filter.Q.value = 0.4
  filter.connect(master)
  filter.connect(reverb)

  // Room tone: filtered brown noise, very quiet.
  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
  const noise = noiseBuffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < noise.length; i += 1) {
    const white = Math.random() * 2 - 1
    last = (last + 0.02 * white) / 1.02
    noise[i] = last * 3.2
  }
  const room = ctx.createBufferSource()
  room.buffer = noiseBuffer
  room.loop = true
  const roomGain = ctx.createGain()
  roomGain.gain.value = 0.035
  const roomFilter = ctx.createBiquadFilter()
  roomFilter.type = 'lowpass'
  roomFilter.frequency.value = 420
  room.connect(roomFilter).connect(roomGain).connect(master)
  room.start()

  return { ctx, master, timer: 0, next: 0 }
}

function playChord(engine: Engine, notes: number[], start: number, duration: number) {
  const { ctx, master } = engine
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    osc.type = i === 0 ? 'triangle' : 'sine'
    osc.frequency.value = freq
    osc.detune.value = (i - 1.5) * 4

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(0.045 / Math.sqrt(notes.length), start + duration * 0.35)
    gain.gain.linearRampToValueAtTime(0.0001, start + duration)

    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.06 + i * 0.017
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.012
    lfo.connect(lfoGain).connect(gain.gain)

    osc.connect(gain).connect(master)
    osc.start(start)
    lfo.start(start)
    osc.stop(start + duration + 0.1)
    lfo.stop(start + duration + 0.1)
  })
}

export function AmbientAudio({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const engineRef = useRef<Engine | null>(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(false)

  const stop = useCallback(() => {
    const engine = engineRef.current
    if (!engine) return
    window.clearInterval(engine.timer)
    engine.master.gain.cancelScheduledValues(engine.ctx.currentTime)
    engine.master.gain.setTargetAtTime(0, engine.ctx.currentTime, 0.4)
    setPlaying(false)
  }, [])

  const start = useCallback(async () => {
    if (engineRef.current) {
      const engine = engineRef.current
      await engine.ctx.resume()
      engine.master.gain.cancelScheduledValues(engine.ctx.currentTime)
      engine.master.gain.setTargetAtTime(0.5, engine.ctx.currentTime, 1.4)
      setPlaying(true)
      return
    }
    const engine = createEngine()
    engineRef.current = engine
    await engine.ctx.resume()
    engine.master.gain.setTargetAtTime(0.5, engine.ctx.currentTime, 2)

    let chordIndex = 0
    const seconds = 9
    engine.next = engine.ctx.currentTime + 0.15
    const schedule = () => {
      const now = engine.ctx.currentTime
      while (engine.next < now + seconds * 2) {
        playChord(engine, CHORDS[chordIndex % CHORDS.length], engine.next, seconds * 1.8)
        chordIndex += 1
        engine.next += seconds
      }
    }
    schedule()
    engine.timer = window.setInterval(schedule, seconds * 1000)
    setPlaying(true)
  }, [])

  useEffect(() => {
    setAvailable(typeof window !== 'undefined' && 'AudioContext' in window)
    const mutePreference = sessionStorage.getItem('kyc-audio') === 'off'

    const onFirstInteraction = (event: Event) => {
      if (mutePreference) return
      // The sound control owns its own click — starting here would double-toggle it.
      if ((event.target as HTMLElement | null)?.closest('[data-ambient-toggle]')) return
      void start()
      window.removeEventListener('pointerdown', onFirstInteraction)
      window.removeEventListener('keydown', onFirstInteraction)
    }
    window.addEventListener('pointerdown', onFirstInteraction, { once: true })
    window.addEventListener('keydown', onFirstInteraction, { once: true })

    const onVisibility = () => {
      const engine = engineRef.current
      if (!engine) return
      if (document.hidden) void engine.ctx.suspend()
      else if (playing) void engine.ctx.resume()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.removeEventListener('pointerdown', onFirstInteraction)
      window.removeEventListener('keydown', onFirstInteraction)
      document.removeEventListener('visibilitychange', onVisibility)
      const engine = engineRef.current
      if (engine) {
        window.clearInterval(engine.timer)
        void engine.ctx.close()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!available) return null

  const toggle = () => {
    if (playing) {
      sessionStorage.setItem('kyc-audio', 'off')
      stop()
    } else {
      sessionStorage.setItem('kyc-audio', 'on')
      void start()
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      data-ambient-toggle
      aria-pressed={playing}
      aria-label={playing ? 'Mute café ambience' : 'Play café ambience'}
      title={playing ? 'Sound on — café ambience' : 'Sound off'}
      className={cx(
        'group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-500',
        tone === 'dark'
          ? 'border-espresso/20 text-espresso hover:border-caramel hover:bg-caramel/10'
          : 'border-cream/30 text-cream hover:border-caramel hover:bg-caramel/10',
      )}
    >
      <span className="flex h-4 w-4 items-end justify-center gap-[2.5px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[2px] rounded-full bg-caramel transition-all duration-500"
            style={{
              height: playing ? `${[9, 16, 12, 6][i]}px` : '4px',
              animation: playing ? `breathe ${1.6 + i * 0.25}s ease-in-out ${i * 0.12}s infinite` : undefined,
            }}
          />
        ))}
      </span>
      <span className="sr-only">{playing ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
