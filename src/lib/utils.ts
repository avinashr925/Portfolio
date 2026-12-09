import { clsx, type ClassValue } from 'clsx';

// Simple cn utility without tailwind-merge dependency
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

// Check if we're in a browser environment
export const isBrowser = typeof window !== 'undefined';

// Check WebGL support
export function isWebGLAvailable(): boolean {
  if (!isBrowser) return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// Check if device is touch-only
export function isTouchDevice(): boolean {
  if (!isBrowser) return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

// Check if device prefers reduced motion
export function prefersReducedMotion(): boolean {
  if (!isBrowser) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Estimate device performance tier
export function getDeviceTier(): 'low' | 'mid' | 'high' {
  if (!isBrowser) return 'high';
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl');
    if (!gl) return 'low';

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)).toLowerCase()
      : '';

    // Mobile GPUs
    if (
      renderer.includes('mali') ||
      renderer.includes('adreno 3') ||
      renderer.includes('powervr') ||
      renderer.includes('apple gpu') ||
      renderer.includes('swiftshader')
    ) {
      return 'low';
    }

    // Integrated GPUs
    if (
      renderer.includes('intel') ||
      renderer.includes('adreno 5') ||
      renderer.includes('adreno 6')
    ) {
      return 'mid';
    }

    return 'high';
  } catch {
    return 'mid';
  }
}

// Throttle function with type-safe parameters
export function throttle<Args extends unknown[]>(
  func: (...args: Args) => void,
  limit: number
): (...args: Args) => void {
  let inThrottle = false;
  return (...args: Args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// Linear interpolation
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}
