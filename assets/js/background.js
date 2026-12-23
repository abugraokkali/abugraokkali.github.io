// Slowly moving black satin, drawn with a single full-screen WebGL triangle.
// Without WebGL the page keeps its plain black background.
(() => {
  const VERTEX = `
    attribute vec2 position;
    void main() { gl_Position = vec4(position, 0.0, 1.0); }
  `;

  const FRAGMENT = `
    precision highp float;
    uniform vec2 resolution;
    uniform float time;

    // Height of the folded cloth at point p.
    float height(vec2 p) {
      p = mat2(0.82, 0.57, -0.57, 0.82) * p * 1.25;
      p.y += 0.42 * sin(p.x * 1.5 + time * 0.9);
      p.x += 0.34 * sin(p.y * 2.1 - time * 0.7);
      p.y += 0.16 * sin(p.x * 3.4 + p.y * 1.2 + time * 0.6);
      return 0.50 * sin(p.y * 3.1 + time * 0.3)
           + 0.22 * sin(p.y * 6.3 + p.x * 1.4)
           + 0.07 * sin(p.y * 13.0 + p.x * 2.2 - time * 0.5);
    }

    float grain(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    }

    void main() {
      vec2 p = (gl_FragCoord.xy - 0.5 * resolution) / min(resolution.x, resolution.y) * 1.5;
      float e = 0.004;
      float h = height(p);
      vec3 normal = normalize(vec3(h - height(p + vec2(e, 0.0)), h - height(p + vec2(0.0, e)), e * 3.2));

      vec3 light = normalize(vec3(0.35, 0.75, 0.55));
      vec3 view = vec3(0.0, 0.0, 1.0);
      float specular = max(dot(normal, normalize(light + view)), 0.0);
      float diffuse = max(dot(normal, light), 0.0);

      float c = 0.035 * diffuse + 0.15 * pow(specular, 7.0) + 0.42 * pow(specular, 46.0);
      c *= 0.55 + 0.45 * smoothstep(-0.7, 0.6, h);

      // A little grain hides banding in the dark gradients.
      gl_FragColor = vec4(vec3(c) * vec3(0.96, 0.98, 1.02) + grain(gl_FragCoord.xy) / 170.0, 1.0);
    }
  `;

  // Phones get a smaller canvas; the cloth is soft enough to scale up unnoticed.
  const MAX_PIXELS = matchMedia('(pointer: coarse)').matches ? 2.5e5 : 1.8e6;
  const SPEED = 0.00016;

  const canvas = document.querySelector('.background');
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const resolution = gl.getUniformLocation(program, 'resolution');
  const time = gl.getUniformLocation(program, 'time');

  const draw = (now) => {
    gl.uniform1f(time, 4 + now * SPEED);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let width = 0;
  let height = 0;

  const resize = () => {
    // Mobile browsers fire resize while scrolling; redraw only if the canvas really changed.
    if (canvas.clientWidth === width && canvas.clientHeight === height) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(MAX_PIXELS / (width * height)));
    canvas.width = width * scale;
    canvas.height = height * scale;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    draw(performance.now());
  };

  resize();
  addEventListener('resize', resize);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(function loop(now) {
      draw(now);
      requestAnimationFrame(loop);
    });
  }
})();
