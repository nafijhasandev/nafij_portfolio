// The flow texture packs velocity in xy, pressure in z and divergence in w.
// Dye has its own, higher-resolution texture so small curls stay sharp.
const vertex = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 result;
uniform sampler2D flow, ink;
uniform vec2 cell;
uniform vec4 stroke;
uniform float dt, hue, strength;

// Distance from this pixel to the segment swept out since the last frame.
float brush(float radius) {
  vec2 p = (uv - stroke.xy) / cell;
  vec2 d = (stroke.zw - stroke.xy) / cell;
  p -= d * clamp(dot(p, d) / max(.001, dot(d, d)), 0., 1.);
  return strength * exp(-dot(p, p) / (radius * radius));
}
`;

const move = `
  vec4 state = texture(flow, uv);
  vec2 v = texture(flow, uv - dt * cell * state.xy).xy * exp(-1.1 * dt);
  vec2 impulse = (stroke.zw - stroke.xy) / cell;
  v += impulse * (20. / (1. + length(impulse) * .085)) * brush(3.65);
  result = vec4(v, state.z * .7, 0.);
`;

const neighbors = `
  vec4 c = texture(flow, uv);
  vec4 l = texture(flow, uv - vec2(cell.x, 0.));
  vec4 r = texture(flow, uv + vec2(cell.x, 0.));
  vec4 b = texture(flow, uv - vec2(0., cell.y));
  vec4 t = texture(flow, uv + vec2(0., cell.y));
`;

// Recover fine eddies lost to texture interpolation. The fourth channel
// temporarily holds curl until the divergence pass replaces it.
const curl = neighbors + `
  result = vec4(c.xyz, .5 * (r.y - l.y - t.x + b.x));
`;
const confine = neighbors + `
  vec2 normal = vec2(abs(t.w) - abs(b.w), abs(l.w) - abs(r.w));
  vec2 force = c.w * normal / (length(normal) + .001);
  result = vec4(c.xy + 7. * dt * force, c.z, 0.);
`;

// Projecting away divergence makes ink curl around the moving pointer.
const divergence = neighbors + `
  if (uv.x < cell.x) l.x = -c.x;
  if (1. - uv.x < cell.x) r.x = -c.x;
  if (uv.y < cell.y) b.y = -c.y;
  if (1. - uv.y < cell.y) t.y = -c.y;
  result = vec4(c.xyz, .5 * (r.x - l.x + t.y - b.y));
`;
const pressure = neighbors + `
  result = vec4(c.xy, .25 * (l.z + r.z + b.z + t.z - c.w), c.w);
`;
const project = neighbors + `
  vec2 v = c.xy - .5 * vec2(r.z - l.z, t.z - b.z);
  result = vec4(clamp(v, -170., 170.), c.zw);
`;

const dye = `
  vec2 v = texture(flow, uv).xy;
  vec4 old = texture(ink, uv - dt * cell * v) * exp(-.75 * dt);
  vec3 rgb = .5 + .5 * cos(hue + vec3(0., -2.094, 2.094));
  vec3 color = smoothstep(vec3(.13), vec3(.89), rgb);
  result = mix(old, vec4(color, 1.), .45 * brush(4.));
`;

const display = `
  vec4 paint = texture(ink, uv);
  vec2 d = cell * .6;
  vec2 slope = vec2(texture(ink, uv + vec2(d.x, 0.)).a, texture(ink, uv + vec2(0., d.y)).a)
             - vec2(texture(ink, uv - vec2(d.x, 0.)).a, texture(ink, uv - vec2(0., d.y)).a);
  float alpha = min(.70, .40 * paint.a + .95 * length(slope));
  result = vec4(paint.rgb / max(paint.a, .001) * alpha, alpha);
`;

function createProgram(gl: WebGL2RenderingContext, body: string) {
  const program = gl.createProgram()!;
  function attach(type: number, code: string) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, vertex);
  attach(gl.FRAGMENT_SHADER, fragment + "void main() {\n" + body + "\n}");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const location = (name: string) => gl.getUniformLocation(program, name);
  gl.useProgram(program);
  gl.uniform1i(location("ink"), 1);
  return {
    program, cell: location("cell"), stroke: location("stroke"),
    dt: location("dt"), hue: location("hue"), strength: location("strength"),
  };
}

function createTarget(gl: WebGL2RenderingContext, width: number, height: number) {
  const texture = gl.createTexture();
  const buffer = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, width, height);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  return { texture, buffer, width, height };
}

export function createInk(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { depth: false, antialias: false, powerPreference: "low-power" });
  if (!context?.getExtension("EXT_color_buffer_float")) return null;
  const gl = context;
  type Pass = NonNullable<ReturnType<typeof createProgram>>;
  const passes: Pass[] = [];
  for (const source of [move, curl, confine, divergence, pressure, project, dye, display]) {
    const pass = createProgram(gl, source);
    if (!pass) {
      passes.forEach(item => gl.deleteProgram(item.program));
      return null;
    }
    passes.push(pass);
  }

  const [advect, rotation, eddies, divergencePass, solve, projection, paint, composite] = passes;
  const gridScale = Math.min(128 / Math.min(innerWidth, innerHeight), 320 / Math.max(innerWidth, innerHeight));
  const width = Math.max(1, Math.round(innerWidth * gridScale));
  const height = Math.max(1, Math.round(innerHeight * gridScale));
  const scale = Math.min(1, 1440 / Math.max(innerWidth, innerHeight));
  canvas.width = Math.round(innerWidth * scale);
  canvas.height = Math.round(innerHeight * scale);
  const flow = [createTarget(gl, width, height), createTarget(gl, width, height)];
  const ink = [createTarget(gl, canvas.width, canvas.height), createTarget(gl, canvas.width, canvas.height)];
  const screen = { buffer: null, width: canvas.width, height: canvas.height };
  let x = 0, y = 0, previousX = 0, previousY = 0;
  let pending = false, inside = false;
  let frame = 0, lastFrame = 0, lastMove = 0;

  function render(now: number) {
    frame = 0;
    if (now - lastMove > 6500 || gl.isContextLost()) {
      canvas.removeAttribute("data-active");
      return;
    }
    const dt = Math.min(.04, Math.max(.001, (now - lastFrame) / 1000));
    lastFrame = now;

    function draw(pass: Pass, target: typeof screen | typeof flow[number]) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.buffer);
      gl.viewport(0, 0, target.width, target.height);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, flow[0].texture);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, ink[0].texture);
      gl.useProgram(pass.program);
      gl.uniform2f(pass.cell, 1 / width, 1 / height);
      gl.uniform4f(pass.stroke, previousX, previousY, x, y);
      gl.uniform1f(pass.strength, pending ? 1 : 0);
      gl.uniform1f(pass.dt, dt);
      gl.uniform1f(pass.hue, (now % 2400) * Math.PI / 1200);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // Each pass reads the previous state and writes to the other texture.
    function updateFlow(pass: Pass) {
      draw(pass, flow[1]);
      flow.reverse();
    }
    updateFlow(advect);
    updateFlow(rotation);
    updateFlow(eddies);
    updateFlow(divergencePass);
    for (let i = 0; i < 12; ++i) updateFlow(solve);
    updateFlow(projection);
    draw(paint, ink[1]);
    ink.reverse();
    draw(composite, screen);
    previousX = x;
    previousY = y;
    pending = false;
    frame = requestAnimationFrame(render);
  }

  return {
    move(event: PointerEvent) {
      x = event.clientX / innerWidth;
      y = 1 - event.clientY / innerHeight;
      const now = performance.now();
      if (!inside || !frame || now - lastMove > 120) {
        previousX = x;
        previousY = y;
      }
      lastMove = now;
      inside = pending = true;
      if (!frame) {
        canvas.setAttribute("data-active", "");
        frame = requestAnimationFrame(render);
      }
    },
    leave() { inside = false; },
    dispose() {
      cancelAnimationFrame(frame);
      canvas.removeAttribute("data-active");
      passes.forEach(pass => gl.deleteProgram(pass.program));
      for (const target of [...flow, ...ink]) {
        gl.deleteTexture(target.texture);
        gl.deleteFramebuffer(target.buffer);
      }
    },
  };
}
