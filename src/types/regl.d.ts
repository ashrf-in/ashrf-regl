declare module 'regl' {
  export interface Regl {
    context: (property: string) => () => any
    frame: (callback: (context: FrameContext) => void) => void
    clear: (options: ClearOptions) => void
    destroy: () => void
    (options: DrawConfig): DrawCommand
  }

  export interface FrameContext {
    time: number
    viewportWidth: number
    viewportHeight: number
    pixelRatio: number
    drawingBufferWidth: number
    drawingBufferHeight: number
  }

  export interface ClearOptions {
    color?: [number, number, number, number]
    depth?: number
    stencil?: number
  }

  export interface DrawConfig {
    frag?: string
    vert?: string
    attributes?: Record<string, any>
    uniforms?: Record<string, any | ((context: FrameContext) => any)>
    count?: number
    primitive?: 'points' | 'lines' | 'line strip' | 'line loop' | 'triangles' | 'triangle strip' | 'triangle fan'
    depth?: { enable?: boolean }
    blend?: {
      enable?: boolean
      func?: { src?: string; dst?: string }
    }
  }

  export type DrawCommand = () => void

  export interface CreateOptions {
    canvas?: HTMLCanvasElement
    container?: HTMLElement
    attributes?: {
      alpha?: boolean
      antialias?: boolean
      premultipliedAlpha?: boolean
      preserveDrawingBuffer?: boolean
      preferLowPowerToHighPerformance?: boolean
      failIfMajorPerformanceCaveat?: boolean
    }
    pixelRatio?: number
    extensions?: string[]
    optionalExtensions?: string[]
    profile?: boolean
    onDone?: (err: Error | null, regl: Regl) => void
  }

  export default function createRegl(options?: CreateOptions): Regl
}
