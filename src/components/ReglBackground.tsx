'use client'

import { useEffect, useRef, useCallback } from 'react'
import regl, { Regl, FrameContext } from 'regl'

// Vertex shader for full-screen quad
const vertexShader = `
  precision mediump float;
  attribute vec2 position;
  varying vec2 uv;
  void main() {
    uv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0, 1);
  }
`

// Fragment shader for digital rain / matrix effect
const matrixFragmentShader = `
  precision mediump float;
  varying vec2 uv;
  uniform float time;
  uniform vec2 resolution;
  
  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
  }
  
  void main() {
    vec2 st = uv * vec2(80.0, 40.0);
    vec2 ipos = floor(st);
    
    float speed = 2.0;
    float column = ipos.x;
    float offset = random(vec2(column, 0.0)) * 100.0;
    
    float t = time * speed + offset;
    float row = ipos.y + floor(t);
    
    float fade = 1.0 - fract(t);
    float brightness = random(vec2(column, row));
    
    // Create trailing effect
    float trail = fract(t);
    float trailLength = 8.0;
    float inTrail = step(trail * trailLength, st.y - floor(st.y / 1.0) * 1.0);
    
    brightness *= fade * inTrail;
    
    // Color
    vec3 color = vec3(0.0, brightness * 0.9, brightness * 0.4);
    
    // Add occasional bright white characters
    if (brightness > 0.95) {
      color = vec3(0.8, 1.0, 0.9);
    }
    
    gl_FragColor = vec4(color, brightness * 0.3);
  }
`

// Fragment shader for geometric grid
const gridFragmentShader = `
  precision mediump float;
  varying vec2 uv;
  uniform float time;
  uniform vec2 resolution;
  uniform vec2 mouse;
  
  void main() {
    vec2 st = uv;
    
    // Grid
    vec2 grid = fract(st * 20.0);
    float lines = step(0.95, grid.x) + step(0.95, grid.y);
    
    // Pulse
    float pulse = sin(time * 2.0) * 0.5 + 0.5;
    
    // Mouse interaction
    float dist = distance(st, mouse);
    float glow = smoothstep(0.3, 0.0, dist) * pulse;
    
    // Color
    vec3 color = vec3(0.0, 0.3, 0.2) * lines;
    color += vec3(0.0, 1.0, 0.5) * glow * 0.3;
    
    // Corner gradient
    float vignette = 1.0 - distance(st, vec2(0.5)) * 0.8;
    color *= vignette;
    
    gl_FragColor = vec4(color, (lines * 0.2 + glow * 0.4));
  }
`

// Fragment shader for floating particles
const particleFragmentShader = `
  precision mediump float;
  varying vec2 uv;
  uniform float time;
  uniform vec2 resolution;
  
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  
  void main() {
    vec2 st = uv;
    vec3 color = vec3(0.0);
    
    // Create particles
    for (int i = 0; i < 50; i++) {
      float fi = float(i);
      vec2 pos = vec2(
        hash(vec2(fi, 0.0)),
        fract(hash(vec2(fi, 1.0)) + time * (0.1 + hash(vec2(fi, 2.0)) * 0.1))
      );
      
      float size = 0.003 + hash(vec2(fi, 3.0)) * 0.005;
      float dist = distance(st, pos);
      float particle = smoothstep(size, 0.0, dist);
      
      color += vec3(0.0, 0.8, 0.4) * particle * 0.5;
    }
    
    gl_FragColor = vec4(color, color.g);
  }
`

export function ReglBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reglRef = useRef<Regl | null>(null)
  const mouseRef = useRef<[number, number]>([0.5, 0.5])
  const frameRef = useRef<number>(0)

  const initRegl = useCallback(() => {
    if (!canvasRef.current || reglRef.current) return

    const r = regl({
      canvas: canvasRef.current,
      attributes: {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
      },
    })

    reglRef.current = r

    // Full-screen quad vertices
    const positions: [number, number][] = [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]

    // Grid shader
    const drawGrid = r({
      frag: gridFragmentShader,
      vert: vertexShader,
      attributes: { position: positions },
      uniforms: {
        time: r.context('time'),
        resolution: (ctx: FrameContext) => [ctx.viewportWidth, ctx.viewportHeight],
        mouse: () => mouseRef.current,
      },
      count: 4,
      primitive: 'triangle strip',
      depth: { enable: false },
      blend: {
        enable: true,
        func: { src: 'src alpha', dst: 'one minus src alpha' },
      },
    })

    // Matrix rain shader
    const drawMatrix = r({
      frag: matrixFragmentShader,
      vert: vertexShader,
      attributes: { position: positions },
      uniforms: {
        time: r.context('time'),
        resolution: (ctx: FrameContext) => [ctx.viewportWidth, ctx.viewportHeight],
      },
      count: 4,
      primitive: 'triangle strip',
      depth: { enable: false },
      blend: {
        enable: true,
        func: { src: 'src alpha', dst: 'one' },
      },
    })

    // Particle shader
    const drawParticles = r({
      frag: particleFragmentShader,
      vert: vertexShader,
      attributes: { position: positions },
      uniforms: {
        time: r.context('time'),
        resolution: (ctx: FrameContext) => [ctx.viewportWidth, ctx.viewportHeight],
      },
      count: 4,
      primitive: 'triangle strip',
      depth: { enable: false },
      blend: {
        enable: true,
        func: { src: 'src alpha', dst: 'one' },
      },
    })

    // Animation loop
    r.frame(({ time }) => {
      r.clear({ color: [0.04, 0.04, 0.04, 1], depth: 1 })
      
      // Layer 1: Grid (subtle background)
      drawGrid()
      
      // Layer 2: Matrix rain (ambient)
      drawMatrix()
      
      // Layer 3: Particles (foreground)
      drawParticles()
    })
  }, [])

  useEffect(() => {
    initRegl()

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = [e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight]
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (reglRef.current) {
        reglRef.current.destroy()
        reglRef.current = null
      }
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [initRegl])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  )
}
