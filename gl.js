(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  const io4 = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const hex = h => { h = h.replace('#', ''); const n = parseInt(h, 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

  const COMMON = `
mat2 r2(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float smin(float a, float b, float k){ float h = clamp(.5+.5*(b-a)/k, 0., 1.); return mix(b,a,h) - k*h*(1.-h); }
float sdCoin(vec3 p, float R){
  vec2 d = vec2(length(p.xy)-R, abs(p.z)-0.058);
  float c = min(max(d.x,d.y),0.) + length(max(d,0.)) - 0.08;
  vec2 q = vec2(length(p.xy)-R*0.72, abs(p.z)-0.145);
  return max(c, -(length(q)-0.045));
}
float sdBox(vec3 p, vec3 b, float r){ vec3 q = abs(p)-b+r; return length(max(q,0.)) + min(max(q.x,max(q.y,q.z)),0.) - r; }
float sdDrop(vec3 p, float R, float t){ return length(p*vec3(1.0,0.93,1.0)) - R + 0.045*sin(3.1*p.x+t*1.3)*sin(2.7*p.y-t*1.1)*sin(3.3*p.z+t); }
vec3 rainbow(float h){ return 0.5+0.5*cos(6.28318*(h+vec3(0.0,0.33,0.67))); }
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
`;

  function prog(gl, fs) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return { p, vao, u: n => gl.getUniformLocation(p, n) };
  }

  // shared run loop helper: only animate while on screen and tab visible
  function runner(el, frame) {
    let vis = false, raf = 0, page = document.visibilityState !== 'hidden';
    const loop = t => { raf = 0; if (!vis || !page) return; frame(t); raf = requestAnimationFrame(loop); };
    const go = () => { if (vis && page && !raf) raf = requestAnimationFrame(loop); };
    const foot = el.closest('.foot'), main = document.getElementById('main');
    if (foot && main) {
      const chk = () => { const v = main.getBoundingClientRect().bottom < innerHeight - 1; if (v !== vis) { vis = v; go(); } };
      addEventListener('scroll', chk, { passive: true }); addEventListener('resize', chk); chk();
    } else new IntersectionObserver(([e]) => { vis = e.isIntersecting; go(); }).observe(el);
    document.addEventListener('visibilitychange', () => { page = document.visibilityState !== 'hidden'; go(); });
    return { go, once: () => frame(performance.now()) };
  }

  /* ---------------- HERO ---------------- */
  const HERO_FS = `#version 300 es
precision highp float;
uniform sampler2D uPhoto, uMask, uEtch;
uniform vec2 uRes; uniform vec4 uImg; uniform float uT, uIn, uAsp, uTan, uDz, uS, uMOn;
uniform vec3 uW, uC, uM, uTint; uniform vec2 uCuv, uRot;
out vec4 o;
${COMMON}
vec2 iuv(vec2 uv){ return (uv-uImg.xy)/uImg.zw; }
float outside(vec2 iu){ vec2 d = max(max(-iu, iu-1.0), 0.0); return max(d.x, d.y); }
vec3 photo(vec2 uv, float lod){ vec2 iu = iuv(uv); float l = max(lod, clamp(outside(iu)*48.0, 0.0, 7.0)); return textureLod(uPhoto, iu, l).rgb; }
float hands(vec2 uv){ vec2 iu = iuv(uv); return (1.0-step(0.0001, outside(iu))) * texture(uMask, iu).r; }
float inSc(){ return 0.55 + 0.45*uIn; }
vec3 toLocal(vec3 p){
  vec3 q = (p-uC)/uS;
  q.y += (1.0-uIn)*1.25 - uW.y*0.06;
  q /= inSc();
  q.xz = r2(uRot.x)*q.xz;
  q.yz = r2(uRot.y - uW.y*0.2 - uW.x*0.08)*q.yz;
  return q;
}
float map(vec3 p){
  vec3 l = (p-uC)/uS;
  vec3 q = toLocal(p);
  float d = (uW.x*sdCoin(q,0.76) + uW.y*sdBox(q, vec3(0.95,0.6,0.032), 0.024) + uW.z*sdDrop(q,0.84,uT))*inSc();
  for (int i = 0; i < 3; i++){
    float a = uT*0.5 + float(i)*2.094;
    vec3 c = vec3(cos(a)*1.6, 0.5 + sin(a*1.3+float(i))*0.48, sin(a)*0.8);
    float r = (0.1 + 0.035*sin(uT*0.9+float(i)*2.0))*uIn;
    d = smin(d, length(l-c)-r, 0.36);
  }
  if (uMOn > 0.01) d = smin(d, length(l-uM) - (0.17 + 0.08*(uW.x+uW.y))*uMOn*uIn, 0.55 + 0.15*uW.x - 0.22*uW.y);
  return d*uS;
}
vec3 nrm(vec3 p){ vec2 k = vec2(1,-1)*0.0015*uS; return normalize(k.xyy*map(p+k.xyy)+k.yyx*map(p+k.yyx)+k.yxy*map(p+k.yxy)+k.xxx*map(p+k.xxx)); }
vec3 env(vec3 r){
  vec3 c = photo(clamp(uCuv + r.xy*vec2(0.3,0.4), 0.0, 1.0), 4.5)*1.05;
  c += vec3(1.0)*smoothstep(0.72,0.94,r.y)*smoothstep(0.55,0.25,abs(r.x))*1.5;
  c += uTint*smoothstep(0.55,0.9,-r.x)*smoothstep(0.8,0.2,abs(r.y))*1.1;
  c += vec3(1.0,0.86,0.55)*smoothstep(0.6,0.92,r.x)*smoothstep(0.7,0.1,abs(r.y-0.15))*0.8;
  return c;
}
void main(){
  vec2 uv = gl_FragCoord.xy/uRes;
  vec3 bg = photo(uv, 0.0);
  float hm = hands(uv);
  float dl = length((uv-uCuv)*vec2(uAsp,1.0));
  vec3 glow = mix(vec3(0.85,1.0,0.98), mix(vec3(1.0), rainbow(uv.x*1.6+uT*0.05), 0.45), uW.y);
  bg += hm*glow*0.12*exp(-dl*dl*34.0)*uIn;
  vec3 col = bg;
  vec3 ro = vec3(0.,0.,uDz);
  vec3 rd = normalize(vec3((uv-0.5)*2.0*uTan*vec2(uAsp,1.0), -1.0));
  vec3 oc = ro-uC; float R = 2.4*uS;
  float b = dot(oc,rd), cc = dot(oc,oc)-R*R, h = b*b-cc;
  if (h > 0.0){
    float t = max(-b-sqrt(h), 0.0), tmax = -b+sqrt(h), hit = 0.0; int st = 0;
    for (int i = 0; i < 90; i++){
      float d = map(ro+rd*t);
      if (d < 0.0006*uS){ hit = 1.0; st = i; break; }
      t += d*0.85; if (t > tmax) break;
    }
    if (hit > 0.5){
      vec3 p = ro+rd*t, n = nrm(p), v = -rd, r = reflect(rd,n);
      float fres = pow(1.0-max(dot(n,v),0.0), 4.0);
      vec3 chrome = env(r)*vec3(0.96,0.99,1.0)*(0.8+0.2*fres) + rainbow(dot(n,v)*1.6+uT*0.05)*fres*0.3;
      vec2 off = n.xy*0.055;
      vec3 refr = vec3(photo(uv+off,0.6).r, photo(uv+off*1.08,0.6).g, photo(uv+off*1.16,0.6).b);
      vec3 glass = refr*0.9 + 0.04 + env(r)*(0.12+0.75*fres);
      vec3 q = toLocal(p);
      vec2 cuv = vec2((q.z > 0.0 ? q.x : -q.x)/1.9+0.5, q.y/1.2+0.5);
      glass += texture(uEtch, cuv).a*step(0.018, abs(q.z))*0.34;
      float gw = smoothstep(0.35,0.85,uW.y)*(1.0-smoothstep(0.012,0.11, sdBox(q, vec3(0.95,0.6,0.032), 0.024)));
      vec3 obj = mix(chrome, glass, gw);
      obj *= 0.86 + 0.14*clamp(1.0-float(st)/70.0, 0.0, 1.0);
      col = mix(bg, mix(obj, bg, hm), smoothstep(0.0,0.55,uIn));
    }
  }
  col += (hash(gl_FragCoord.xy+uT)-0.5)*0.02;
  col *= 1.0 - 0.22*pow(length((uv-0.5)*vec2(1.0,0.9)), 2.2);
  o = vec4(col,1.0);
}`;

  function hero() {
    const cv = document.getElementById('heroGL'); if (!cv) return;
    const sec = cv.parentElement;
    const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return;
    let P; try { P = prog(gl, HERO_FS); } catch (e) { console.warn(e); return; }
    const U = {}; ['uPhoto', 'uMask', 'uEtch', 'uRes', 'uImg', 'uT', 'uIn', 'uAsp', 'uTan', 'uDz', 'uS', 'uMOn', 'uW', 'uC', 'uM', 'uTint', 'uCuv', 'uRot'].forEach(n => U[n] = P.u(n));
    const tex = (src, mip, wrap) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); return t; };
    const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });

    // etched card face
    const etch = () => {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const x = c.getContext('2d');
      x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.font = '600 74px Geist, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = '-4px';
      x.fillText('monet', 70, 132);
      x.lineWidth = 5; x.beginPath(); x.roundRect ? x.roundRect(70, 250, 110, 84, 16) : x.rect(70, 250, 110, 84); x.stroke();
      x.beginPath(); x.moveTo(70, 292); x.lineTo(180, 292); x.moveTo(125, 250); x.lineTo(125, 334); x.stroke();
      if ('letterSpacing' in x) x.letterSpacing = '2px'; x.font = '500 34px Geist, sans-serif';
      x.fillText('Zara Bello', 70, 560); x.textAlign = 'right'; x.fillText('•••• 4410', 954, 560);
      for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(914, 110, 18 + i * 14, -.9, .9); x.stroke(); }
      return c;
    };

    // object rest in photo pixels (1536 x 1024)
    const REST = { x: 772.6, y: 784, unit: 130 };
    const order = [1, 0, 2];
    const st = { shape: 1, last: 0, user: false };
    const W = [0, 1, 0];
    const mouse = { x: .5, y: .5, moved: -1e9 };
    let t0 = 0, introAt = 0, ready = false, rot = [0, 0], blob = [0, 0], mOn = 0, dpr = 1, cw = 1, ch = 1;
    window.__heroShape = (s, user) => { st.shape = s; st.last = performance.now(); if (user) st.user = true; window.__heroPressed && window.__heroPressed(s); };
    const size = () => { dpr = Math.min(innerWidth < 810 ? 1.25 : 1.5, devicePixelRatio || 1); cw = sec.clientWidth; ch = sec.clientHeight; cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); };
    new ResizeObserver(size).observe(sec); size();
    addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / r.width; mouse.y = (e.clientY - r.top) / r.height; mouse.moved = performance.now(); }, { passive: true });

    const TAN = Math.tan(15 * Math.PI / 180), DZ = 6;
    const frame = now => {
      if (!ready) return;
      const t = (now - t0) / 1000;
      if (!RM && !st.user && now - st.last > 5200 && introAt && now - introAt > 3000) window.__heroShape(order[(order.indexOf(st.shape) + 1) % 3]);
      for (let i = 0; i < 3; i++) W[i] += ((i === st.shape ? 1 : 0) - W[i]) * .035;
      const R = window.__heroRect(cw, ch), asp = cw / ch;
      const sx = R.x + REST.x / 1536 * R.w, sy = R.y + REST.y / 1024 * R.h;
      const cuv = [sx / cw, 1 - sy / ch + Math.sin(t * 1.1) * .004];
      const C = [(cuv[0] - .5) * 2 * TAN * DZ * asp, (cuv[1] - .5) * 2 * TAN * DZ];
      const S = REST.unit / 1024 * R.h / ch * 2 * TAN * DZ;
      const idle = now - mouse.moved > 2500;
      const tx = idle ? Math.sin(t * .45) * .5 : (cl(mouse.x, 0, 1) - .5) * 1.4, ty = idle ? Math.sin(t * .33) * .12 : (cl(mouse.y, 0, 1) - .5) * .35;
      rot[0] += (tx - rot[0]) * .04; rot[1] += (ty - rot[1]) * .04;
      const unitUV = S / (2 * TAN * DZ);
      let mx = (mouse.x - cuv[0]) * asp / unitUV, my = (1 - mouse.y - cuv[1]) / unitUV; const md = Math.hypot(mx, my), k = md > 1.5 ? 1.5 / md : 1;
      blob[0] += (mx * k - blob[0]) * .1; blob[1] += (my * k - blob[1]) * .1;
      mOn += ((!idle && md < 4.5 ? 1 : 0) - mOn) * .06;
      const inn = RM ? 1 : (introAt ? 1 - (1 - cl((now - introAt) / 1000 / 2.4, 0, 1)) ** 4 : 0);
      const flat = Math.min(1, W[0] + W[1]);
      gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(P.p); gl.bindVertexArray(P.vao);
      gl.uniform2f(U.uRes, cv.width, cv.height);
      gl.uniform4f(U.uImg, R.x / cw, 1 - (R.y + R.h) / ch, R.w / cw, R.h / ch);
      gl.uniform1f(U.uT, t); gl.uniform1f(U.uIn, inn); gl.uniform1f(U.uAsp, asp); gl.uniform1f(U.uTan, TAN); gl.uniform1f(U.uDz, DZ); gl.uniform1f(U.uS, S);
      gl.uniform1f(U.uMOn, mOn); gl.uniform3f(U.uW, W[0], W[1], W[2]); gl.uniform3f(U.uC, C[0], C[1], 0);
      gl.uniform3f(U.uM, blob[0], blob[1], .6 * W[2]); gl.uniform3f(U.uTint, .21, .93, .87);
      gl.uniform2f(U.uCuv, cuv[0], cuv[1]);
      gl.uniform2f(U.uRot, rot[0] * (1 - flat) + Math.sin(t * .5) * .06 * flat, rot[1] * (1 - flat) + Math.sin(t * .37) * .04 * flat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const run = runner(sec, frame);
    const startIntro = () => { if (!introAt) introAt = performance.now(); };
    Promise.all([load('/img/hero.jpg'), load('/img/hero-mask.png'), document.fonts ? document.fonts.ready : 0]).then(([ph, mk]) => {
      if (!ph) return;
      gl.activeTexture(gl.TEXTURE0); const tp = tex(ph, true, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      gl.activeTexture(gl.TEXTURE1); const tm = tex(mk || ph, false, gl.CLAMP_TO_EDGE);
      gl.activeTexture(gl.TEXTURE2); const te = tex(etch(), true, gl.CLAMP_TO_EDGE);
      gl.useProgram(P.p); gl.uniform1i(U.uPhoto, 0); gl.uniform1i(U.uMask, 1); gl.uniform1i(U.uEtch, 2);
      t0 = performance.now(); st.last = t0; ready = true;
      addEventListener('monet:intro', startIntro); if (window.__monetIntro) startIntro();
      run.go(); requestAnimationFrame(() => cv.classList.add('on'));
    });
  }

  /* ---------------- LIQUID (tiles + footer) ---------------- */
  const LIQ_FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT, uMOn, uIn, uZoom; uniform vec3 uW, uM, uOff, uDeep, uLight, uL, uR; uniform vec2 uRot;
out vec4 o;
${COMMON}
float map(vec3 p){
  p -= uOff;
  vec3 q = p; q.xz = r2(uRot.x)*q.xz; q.yz = r2(uRot.y)*q.yz;
  float d = uW.x*sdCoin(q,0.86) + uW.y*sdBox(q, vec3(1.22,0.77,0.07), 0.07) + uW.z*sdDrop(q,0.86,uT);
  d /= max(uIn, 0.001);
  for (int i = 0; i < 4; i++){
    float a = uT*0.45 + float(i)*1.5708;
    vec3 c = vec3(cos(a)*1.62, sin(a*1.3+float(i))*0.95, sin(a)*0.7);
    d = smin(d, length(p-c) - (0.12+0.05*sin(uT*0.9+float(i)*2.0))*uIn, 0.42);
  }
  if (uMOn > 0.01) d = smin(d, length(p-(uM-uOff)) - 0.2*uMOn, 0.62);
  return d;
}
vec3 nrm(vec3 p){ const vec2 k = vec2(1,-1)*0.0015; return normalize(k.xyy*map(p+k.xyy)+k.yyx*map(p+k.yyx)+k.yxy*map(p+k.yxy)+k.xxx*map(p+k.xxx)); }
vec3 env(vec3 r){
  vec3 mid = mix(uDeep, uLight, 0.35)*1.25;
  vec3 c = mix(uLight, mid, smoothstep(-0.55,0.1,r.y));
  c = mix(c, uDeep, smoothstep(0.1,0.9,r.y));
  c += vec3(1.0)*smoothstep(0.82,0.9,r.y)*smoothstep(0.55,0.35,abs(r.x))*1.6;
  c += uL*smoothstep(0.55,0.85,-r.x)*smoothstep(0.7,0.2,abs(r.y))*1.7;
  c += uR*smoothstep(0.55,0.85,r.x)*smoothstep(0.7,0.1,abs(r.y-0.1))*1.4;
  c = mix(c, uLight*1.05, smoothstep(-0.3,-0.9,r.y)*0.6);
  return c;
}
void main(){
  vec2 uv = (gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 bg = mix(uLight, uDeep, smoothstep(-0.55,0.55,uv.y));
  bg += mix(uDeep,uLight,0.5)*0.35*exp(-dot(uv-vec2(0.0,0.05),uv-vec2(0.0,0.05))*3.0);
  float f = 1.0/(3.348*uZoom);
  float sh = exp(-pow((uv.y-(uOff.y-1.3)*f)*9.0*uZoom,2.0) - pow((uv.x-uOff.x*f)*2.4*uZoom,2.0));
  bg *= 1.0 - 0.28*sh*uIn;
  vec3 ro = vec3(0.,0.,5.4), rd = normalize(vec3(uv*0.62*uZoom, -1.0));
  vec3 col = bg;
  vec3 oc = ro-uOff; float b = dot(oc,rd), cc = dot(oc,oc)-2.6*2.6, h = b*b-cc;
  if (h > 0.0){
    float t = max(-b-sqrt(h), 0.0), hit = 0.0; int st = 0;
    for (int i = 0; i < 90; i++){ float d = map(ro+rd*t); if (d < 0.0008){ hit = 1.0; st = i; break; } t += d*0.85; if (t > 9.0) break; }
    if (hit > 0.5){
      vec3 p = ro+rd*t, n = nrm(p), v = -rd, r = reflect(rd,n);
      float fres = pow(1.0-max(dot(n,v),0.0), 4.0);
      vec3 c = env(r)*vec3(0.96,0.97,1.0)*(0.82+0.18*fres);
      c += rainbow(dot(n,v)*1.6+uT*0.05)*fres*0.35;
      c *= 0.78 + 0.22*clamp(1.0-float(st)/60.0, 0.0, 1.0);
      col = c;
    }
  }
  col += (hash(gl_FragCoord.xy+uT)-0.5)*0.018;
  o = vec4(col,1.0);
}`;

  const SHAPES = ['coin', 'card', 'drop'];
  function liquid(host) {
    const cfg = JSON.parse(host.dataset.liquid);
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); host.appendChild(cv);
    const bgCss = `radial-gradient(60% 50% at 50% 52%,rgba(255,255,255,.28),transparent 70%),linear-gradient(180deg,${cfg.light} 0%,${cfg.deep} 100%)`;
    if (!host.closest('.foot')) host.style.backgroundImage = bgCss;
    const gl = cv.getContext('webgl2', { antialias: false, alpha: false });
    if (!gl) { cv.remove(); return; }
    let P; try { P = prog(gl, LIQ_FS); } catch (e) { console.warn(e); cv.remove(); return; }
    const U = {}; ['uRes', 'uT', 'uMOn', 'uIn', 'uZoom', 'uW', 'uM', 'uOff', 'uDeep', 'uLight', 'uL', 'uR', 'uRot'].forEach(n => U[n] = P.u(n));
    const col = { d: hex(cfg.deep), l: hex(cfg.light), a: hex(cfg.left), b: hex(cfg.right) };
    const mob = () => innerWidth < 810 && cfg.mox !== undefined;
    const cyc = cfg.shape === 'cycle';
    let cur = cyc ? 1 : SHAPES.indexOf(cfg.shape), lastSwap = 0, t0 = 0, rx = 0, ry = 0, bx = 0, by = 0, mOn = 0;
    const W = [0, 0, 0]; W[cur] = 1;
    const m = { x: .5, y: .5, moved: -1e9, inside: false };
    addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); m.x = (e.clientX - r.left) / r.width; m.y = (e.clientY - r.top) / r.height; m.inside = m.x > -.1 && m.x < 1.1 && m.y > -.1 && m.y < 1.1; m.moved = performance.now(); }, { passive: true });
    const size = () => { const d = Math.min(innerWidth < 810 ? 1 : 1.35, devicePixelRatio || 1); cv.width = Math.max(1, Math.round(host.clientWidth * d)); cv.height = Math.max(1, Math.round(host.clientHeight * d)); };
    new ResizeObserver(size).observe(host); size();
    gl.useProgram(P.p);
    const frame = now => {
      if (!t0) { t0 = now; lastSwap = now; }
      const s = (now - t0) / 1000;
      if (cyc && !RM && now - lastSwap > 4200 && s > 2.5) { cur = (cur + 1) % 3; lastSwap = now; }
      for (let i = 0; i < 3; i++) W[i] += ((i === cur ? 1 : 0) - W[i]) * .035;
      const zoom = mob() ? cfg.mzoom : cfg.zoom, ox = mob() ? cfg.mox : cfg.ox, oy = mob() ? cfg.moy : cfg.oy;
      const idle = !m.inside || now - m.moved > 2500;
      rx += ((idle ? Math.sin(s * .3) * .6 : (m.x - .5) * 1.6) - rx) * .04; ry += ((idle ? Math.sin(s * .23) * .25 : (m.y - .5) * .9) - ry) * .04;
      const asp = cv.width / cv.height, f = 1.24 * 5.4 * .62 / zoom;
      bx += ((m.x - .5) * asp * f - bx) * .12; by += (-(m.y - .5) * f - by) * .12;
      mOn += ((idle ? 0 : cl(1.6 - Math.hypot(bx - ox, by - oy) * .55, 0, 1)) - mOn) * .06;
      const inn = RM ? 1 : io4(cl((s - .2) / 2.2, 0, 1));
      gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(P.p); gl.bindVertexArray(P.vao);
      gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform1f(U.uT, s); gl.uniform3f(U.uW, W[0], W[1], W[2]);
      gl.uniform2f(U.uRot, rx + s * .25, ry); gl.uniform3f(U.uM, bx, by, .9); gl.uniform1f(U.uMOn, mOn); gl.uniform1f(U.uIn, .15 + .85 * inn);
      gl.uniform3f(U.uOff, ox, oy, 0); gl.uniform1f(U.uZoom, zoom);
      gl.uniform3fv(U.uDeep, col.d); gl.uniform3fv(U.uLight, col.l); gl.uniform3fv(U.uL, col.a); gl.uniform3fv(U.uR, col.b);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!cv.classList.contains('on')) requestAnimationFrame(() => cv.classList.add('on'));
    };
    runner(host, frame).go();
  }

  const boot = () => { hero(); document.querySelectorAll('[data-liquid]').forEach(liquid); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', boot) : boot();
})();
