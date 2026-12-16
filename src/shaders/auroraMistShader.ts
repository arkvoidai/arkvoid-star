export const AURORA_VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const AURORA_FRAGMENT_SHADER = `
precision mediump float;

varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_pointer;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  vec2 pointerOffset = (u_pointer - 0.5) * 0.24;
  float t = u_time * 0.095;

  // Domain-warped ink mist
  vec2 q = vec2(
    fbm(p * 1.45 + vec2(t * 0.6, -t * 0.4) + pointerOffset),
    fbm(p * 1.45 + vec2(5.2, 1.3) - vec2(t * 0.5, t * 0.35))
  );

  vec2 r = vec2(
    fbm(p * 1.85 + 1.35 * q + vec2(1.7, 9.2) + 0.18 * t),
    fbm(p * 1.85 + 1.35 * q + vec2(8.3, 2.8) - 0.14 * t)
  );

  float mist = fbm(p * 1.6 + 1.25 * r);

  // Arkvoid Ink & Aurora on Porcelain palette
  vec3 porcelain = vec3(0.957, 0.961, 0.973); // #F4F5F8
  vec3 sky       = vec3(0.612, 0.769, 1.000); // #9CC4FF
  vec3 ultramarine = vec3(0.165, 0.231, 1.000); // #2A3BFF
  vec3 violet    = vec3(0.478, 0.361, 1.000); // #7A5CFF

  // Softly concentrate aurora ribbons across upper and right horizon
  float ribbon = smoothstep(0.24, 0.86, mist + (uv.y - 0.35) * 0.22);
  float deepBand = smoothstep(0.48, 0.92, dot(q, r) * 0.95 + (1.0 - uv.x) * 0.12);

  vec3 aurora = mix(sky, ultramarine, smoothstep(0.25, 0.78, q.x));
  aurora = mix(aurora, violet, smoothstep(0.38, 0.88, r.y) * 0.52);

  vec3 color = mix(porcelain, mix(porcelain, aurora, 0.48), ribbon);
  color = mix(color, mix(porcelain, ultramarine, 0.26), deepBand * 0.42);

  // Keep top-left headline area clean & high-contrast on porcelain
  float headClear = smoothstep(0.0, 0.78, length(uv - vec2(0.26, 0.62)));
  color = mix(porcelain, color, mix(0.42, 1.0, headClear));

  gl_FragColor = vec4(color, 1.0);
}
`;

export interface AuroraGLProgram {
  program: WebGLProgram;
  positionBuffer: WebGLBuffer;
  aPosition: number;
  uTime: WebGLUniformLocation | null;
  uResolution: WebGLUniformLocation | null;
  uPointer: WebGLUniformLocation | null;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function createAuroraGLProgram(gl: WebGLRenderingContext): AuroraGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, AURORA_VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, AURORA_FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const positionBuffer = gl.createBuffer();
  if (!positionBuffer) {
    gl.deleteProgram(program);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );

  const aPosition = gl.getAttribLocation(program, 'a_position');
  return {
    program,
    positionBuffer,
    aPosition,
    uTime: gl.getUniformLocation(program, 'u_time'),
    uResolution: gl.getUniformLocation(program, 'u_resolution'),
    uPointer: gl.getUniformLocation(program, 'u_pointer'),
  };
}
