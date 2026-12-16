/**
 * Detects device graphics capability and user motion preferences
 * to automatically provide a smooth fallback on low-end devices.
 */
export function detectGraphicsCapability() {
  if (typeof window === 'undefined') {
    return { supportsWebGL: false, tier: 'low', prefersReducedMotion: false };
  }

  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

  let supportsWebGL = false;
  let rendererName = '';

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');

    if (gl) {
      supportsWebGL = true;
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        rendererName = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '';
      }
    }
  } catch {
    supportsWebGL = false;
  }

  const hardwareThreads = navigator.hardwareConcurrency || 4;
  const deviceMemory = navigator.deviceMemory || 4;
  const isSmallScreen = window.innerWidth < 768;
  const isSoftwareRenderer = /swiftshader|llvmpipe|software/i.test(rendererName);

  let tier = 'high';
  if (!supportsWebGL || prefersReducedMotion || isSoftwareRenderer) {
    tier = 'low';
  } else if (hardwareThreads <= 2 || deviceMemory <= 2 || isSmallScreen) {
    tier = 'medium';
  }

  return {
    supportsWebGL,
    tier,
    prefersReducedMotion,
    rendererName,
  };
}
