/**
 * Cosmic Web Audio Synthesizer
 * Pure native Web Audio API - zero external assets or network dependencies.
 * Generates an ethereal interstellar drone and harmonic celestial interaction chimes.
 */

class CosmicSoundEngine {
    private ctx: AudioContext | null = null
    private isPlaying: boolean = false
    private masterGain: GainNode | null = null
    private droneGain: GainNode | null = null
    private activeOscillators: OscillatorNode[] = []
    private lfo: OscillatorNode | null = null
    private noiseNode: AudioNode | null = null

    private initContext() {
        if (!this.ctx && typeof window !== 'undefined') {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext
            if (AudioContextClass) {
                this.ctx = new AudioContextClass()
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume()
        }
    }

    public isAmbientActive(): boolean {
        return this.isPlaying
    }

    public toggleAmbient(): boolean {
        this.initContext()
        if (!this.ctx) return false

        if (this.isPlaying) {
            this.stopAmbient()
            return false
        } else {
            this.startAmbient()
            return true
        }
    }

    public startAmbient() {
        this.initContext()
        if (!this.ctx) return

        if (this.isPlaying) return
        this.isPlaying = true

        const now = this.ctx.currentTime

        // Master Gain
        if (!this.masterGain) {
            this.masterGain = this.ctx.createGain()
            this.masterGain.connect(this.ctx.destination)
        }

        // Drone Gain with smooth fade in
        this.droneGain = this.ctx.createGain()
        this.droneGain.gain.setValueAtTime(0.0001, now)
        this.droneGain.gain.linearRampToValueAtTime(0.35, now + 2.5)
        this.droneGain.connect(this.masterGain)

        // Resonant Lowpass Filter for breathing nebula effect
        const filter = this.ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.setValueAtTime(260, now)
        filter.Q.setValueAtTime(3.0, now)
        filter.connect(this.droneGain)

        // LFO to slowly modulate filter frequency (breathing cosmic tide)
        const lfo = this.ctx.createOscillator()
        const lfoGain = this.ctx.createGain()
        lfo.type = 'sine'
        lfo.frequency.setValueAtTime(0.06, now) // 16-second cycle
        lfoGain.gain.setValueAtTime(120, now) // +/- 120Hz modulation
        lfo.connect(lfoGain)
        lfoGain.connect(filter.frequency)
        lfo.start(now)
        this.lfo = lfo

        // Harmonics configuration (Root A1 = 55Hz, Fifth E2 = 82.4Hz, Octave A2 = 110Hz, Sub A0 = 27.5Hz)
        const frequencies = [
            { freq: 27.5, type: 'sine' as OscillatorType, gain: 0.4 },
            { freq: 55.0, type: 'sine' as OscillatorType, gain: 0.5 },
            { freq: 82.4, type: 'triangle' as OscillatorType, gain: 0.25 },
            { freq: 110.0, type: 'sine' as OscillatorType, gain: 0.2 },
            { freq: 164.8, type: 'sine' as OscillatorType, gain: 0.1 }
        ]

        this.activeOscillators = []

        frequencies.forEach(({ freq, type, gain: oscVolume }) => {
            if (!this.ctx) return
            const osc = this.ctx.createOscillator()
            const g = this.ctx.createGain()

            osc.type = type
            // Add subtle micro-detuning for lush analog warmth
            osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 0.4, now)
            g.gain.setValueAtTime(oscVolume, now)

            osc.connect(g)
            g.connect(filter)
            osc.start(now)
            this.activeOscillators.push(osc)
        })

        // Pink noise generator for gentle solar wind atmosphere
        try {
            const bufferSize = this.ctx.sampleRate * 2
            const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate)
            const output = noiseBuffer.getChannelData(0)
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1
                b0 = 0.99886 * b0 + white * 0.0555179
                b1 = 0.99332 * b1 + white * 0.0750759
                b2 = 0.96900 * b2 + white * 0.1538520
                b3 = 0.86650 * b3 + white * 0.3104856
                b4 = 0.55000 * b4 + white * 0.5329522
                b5 = -0.7616 * b5 - white * 0.0168980
                output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.015
                b6 = white * 0.115926
            }

            const whiteNoise = this.ctx.createBufferSource()
            whiteNoise.buffer = noiseBuffer
            whiteNoise.loop = true

            const noiseFilter = this.ctx.createBiquadFilter()
            noiseFilter.type = 'bandpass'
            noiseFilter.frequency.setValueAtTime(450, now)
            noiseFilter.Q.setValueAtTime(1.5, now)

            const noiseGain = this.ctx.createGain()
            noiseGain.gain.setValueAtTime(0.08, now)

            whiteNoise.connect(noiseFilter)
            noiseFilter.connect(noiseGain)
            noiseGain.connect(this.droneGain)

            whiteNoise.start(now)
            this.noiseNode = whiteNoise
        } catch {
            // Ignore noise generation if buffer creation not permitted
        }
    }

    public stopAmbient() {
        if (!this.ctx || !this.isPlaying || !this.droneGain) return

        const now = this.ctx.currentTime
        this.droneGain.gain.cancelScheduledValues(now)
        this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, now)
        this.droneGain.gain.linearRampToValueAtTime(0.0001, now + 1.2)

        setTimeout(() => {
            this.activeOscillators.forEach(osc => {
                try {
                    osc.stop()
                    osc.disconnect()
                } catch {}
            })
            this.activeOscillators = []

            if (this.lfo) {
                try {
                    this.lfo.stop()
                    this.lfo.disconnect()
                } catch {}
                this.lfo = null
            }

            if (this.noiseNode) {
                try {
                    (this.noiseNode as any).stop?.()
                    this.noiseNode.disconnect()
                } catch {}
                this.noiseNode = null
            }

            this.isPlaying = false
        }, 1300)
    }

    /**
     * Crystalline celestial star chime
     */
    public playStarChime(galaxyCategory?: string) {
        this.initContext()
        if (!this.ctx) return

        const now = this.ctx.currentTime

        // Base frequency by category
        const categoryFreqs: Record<string, number> = {
            hope: 659.25,     // E5
            regret: 523.25,   // C5
            advice: 587.33,   // D5
            dream: 783.99,    // G5
            gratitude: 880.00 // A5
        }

        const baseFreq = (galaxyCategory && categoryFreqs[galaxyCategory]) || 659.25

        const chimeGain = this.ctx.createGain()
        chimeGain.connect(this.ctx.destination)
        chimeGain.gain.setValueAtTime(0.0001, now)
        chimeGain.gain.linearRampToValueAtTime(0.2, now + 0.02)
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4)

        // Dual resonant crystal tones
        const osc1 = this.ctx.createOscillator()
        const osc2 = this.ctx.createOscillator()

        osc1.type = 'sine'
        osc1.frequency.setValueAtTime(baseFreq, now)

        osc2.type = 'sine'
        osc2.frequency.setValueAtTime(baseFreq * 1.5, now) // Harmonic perfect fifth

        osc1.connect(chimeGain)
        osc2.connect(chimeGain)

        osc1.start(now)
        osc2.start(now)
        osc1.stop(now + 1.5)
        osc2.stop(now + 1.5)
    }

    /**
     * Cinematic warp glide sound when navigating between galaxies
     */
    public playWarpSound() {
        this.initContext()
        if (!this.ctx) return

        const now = this.ctx.currentTime
        const warpGain = this.ctx.createGain()
        warpGain.connect(this.ctx.destination)

        warpGain.gain.setValueAtTime(0.0001, now)
        warpGain.gain.linearRampToValueAtTime(0.15, now + 0.15)
        warpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8)

        const osc = this.ctx.createOscillator()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(110, now)
        osc.frequency.exponentialRampToValueAtTime(330, now + 0.4)
        osc.frequency.exponentialRampToValueAtTime(165, now + 0.8)

        osc.connect(warpGain)
        osc.start(now)
        osc.stop(now + 0.85)
    }

    /**
     * Cast Echo sound
     */
    public playEchoCastSound() {
        this.initContext()
        if (!this.ctx) return

        const now = this.ctx.currentTime
        const triad = [440, 554.37, 659.25, 880] // A4, C#5, E5, A5

        triad.forEach((freq, idx) => {
            if (!this.ctx) return
            const osc = this.ctx.createOscillator()
            const gain = this.ctx.createGain()

            const delay = idx * 0.1
            const start = now + delay

            gain.connect(this.ctx.destination)
            gain.gain.setValueAtTime(0.0001, start)
            gain.gain.linearRampToValueAtTime(0.12, start + 0.03)
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.2)

            osc.type = 'sine'
            osc.frequency.setValueAtTime(freq, start)

            osc.connect(gain)
            osc.start(start)
            osc.stop(start + 1.3)
        })
    }
}

export const cosmicAudio = new CosmicSoundEngine()
