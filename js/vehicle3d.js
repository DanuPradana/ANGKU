// Lightweight Zero-Dependency Interactive 3D Isometric Miniature Vehicle Preview
// Supports real-time drag-to-rotate, class silhouettes, live route color, AC/Suspensi/Turbo mods & condition smoke!
(function () {
  "use strict";

  function shadeHex(hex, factor) {
    const clean = (hex || "#d97706").replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return hex;
    let r = (n >> 16) & 255;
    let g = (n >> 8) & 255;
    let b = n & 255;
    r = Math.max(0, Math.min(255, Math.round(r * factor)));
    g = Math.max(0, Math.min(255, Math.round(g * factor)));
    b = Math.max(0, Math.min(255, Math.round(b * factor)));
    return `rgb(${r},${g},${b})`;
  }

  class Vehicle3DViewer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.yaw = -0.68;
      this.pitch = 0.36;
      this.autoSpin = true;
      this.dragging = false;
      this.lastX = 0;
      this.lastY = 0;
      this.t = 0;
      this.smoke = [];
      this.state = {
        classType: "angkot",
        color: "#d97706",
        mods: { ac: false, suspensi: false, turbo: false },
        condition: 100,
        code: "AR-01",
      };
      this.raf = null;
      this._bind();
    }

    _bind() {
      this.canvas.style.cursor = "grab";
      this.canvas.addEventListener("pointerdown", (e) => {
        this.dragging = true;
        this.autoSpin = false;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.canvas.style.cursor = "grabbing";
        this.canvas.setPointerCapture(e.pointerId);
      });
      this.canvas.addEventListener("pointermove", (e) => {
        if (!this.dragging) return;
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.yaw += dx * 0.012;
        this.pitch = Math.max(0.14, Math.min(0.75, this.pitch + dy * 0.008));
      });
      const stop = () => {
        this.dragging = false;
        this.canvas.style.cursor = "grab";
      };
      this.canvas.addEventListener("pointerup", stop);
      this.canvas.addEventListener("pointercancel", stop);
    }

    setVehicle(opts) {
      this.state = {
        classType: opts.classType || "angkot",
        color: opts.color || "#d97706",
        mods: { ...(opts.mods || {}) },
        condition: typeof opts.condition === "number" ? opts.condition : 100,
        code: opts.code || "AR-01",
      };
    }

    start() {
      if (this.raf) return;
      let prev = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - prev) / 1000);
        prev = now;
        this.t += dt;
        if (this.autoSpin && !this.dragging) {
          this.yaw += dt * 0.55;
        }
        this._updateSmoke(dt);
        this.render();
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }

    stop() {
      if (this.raf) {
        cancelAnimationFrame(this.raf);
        this.raf = null;
      }
    }

    _updateSmoke(dt) {
      if (this.state.condition < 45 && Math.random() < dt * 7) {
        this.smoke.push({
          x: 0.9,
          y: 0.35,
          z: (Math.random() - 0.5) * 0.25,
          vx: 0.1 + Math.random() * 0.15,
          vy: 0.55 + Math.random() * 0.35,
          r: 6 + Math.random() * 5,
          life: 1.0,
        });
      }
      for (let i = this.smoke.length - 1; i >= 0; i--) {
        const s = this.smoke[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.r += 10 * dt;
        s.life -= dt * 0.85;
        if (s.life <= 0) this.smoke.splice(i, 1);
      }
    }

    _project(x, y, z, cx, cy, scale) {
      const cyaw = Math.cos(this.yaw);
      const syaw = Math.sin(this.yaw);
      const cp = Math.cos(this.pitch);
      const sp = Math.sin(this.pitch);

      // Rotate around Y (yaw)
      const x1 = x * cyaw - z * syaw;
      const z1 = x * syaw + z * cyaw;
      // Rotate around X (pitch)
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;

      const persp = 4.6 / (4.6 + z2 * 0.32);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy - y2 * scale * persp,
        depth: z2,
        persp,
      };
    }

    _collectBox(faces, cx, cy, scale, x0, y0, z0, x1, y1, z1, baseColor, opts = {}) {
      const pts = [
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
      ].map((p) => this._project(p[0], p[1], p[2], cx, cy, scale));

      const quads = [
        { idx: [4, 5, 6, 7], shade: opts.frontShade || 1.04 }, // +z side
        { idx: [1, 0, 3, 2], shade: 0.78 }, // -z side
        { idx: [5, 1, 2, 6], shade: opts.noseShade || 0.94 }, // +x nose
        { idx: [0, 4, 7, 3], shade: 0.72 }, // -x rear
        { idx: [3, 7, 6, 2], shade: opts.topShade || 1.18 }, // +y top
        { idx: [0, 1, 5, 4], shade: 0.55 }, // -y bottom
      ];

      for (const q of quads) {
        const qp = q.idx.map((i) => pts[i]);
        // backface culling in 2D screen space
        const ux = qp[1].sx - qp[0].sx;
        const uy = qp[1].sy - qp[0].sy;
        const vx = qp[2].sx - qp[0].sx;
        const vy = qp[2].sy - qp[0].sy;
        if (ux * vy - uy * vx > 0 && !opts.doubleSided) continue;
        const avgDepth = qp.reduce((a, p) => a + p.depth, 0) / 4;
        faces.push({
          pts: qp,
          depth: avgDepth,
          fill: opts.rawFill || shadeHex(baseColor, q.shade),
          stroke: opts.stroke || "rgba(255,255,255,0.22)",
          lineWidth: opts.lineWidth || 0.8,
        });
      }
    }

    render() {
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = w / dpr;
      const ch = h / dpr;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Clean warm showroom pedestal backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, ch);
      bg.addColorStop(0, "#eef6f3");
      bg.addColorStop(0.62, "#f8f4ea");
      bg.addColorStop(1, "#e6dec9");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cw, ch);

      const cx = cw / 2;
      const cy = ch * 0.62;
      const scale = Math.min(cw, ch) * 0.28;
      const st = this.state;
      const cls = st.classType;
      const hasAC = Boolean(st.mods.ac);
      const hasSusp = Boolean(st.mods.suspensi);
      const hasTurbo = Boolean(st.mods.turbo);

      // Proportions per real Indonesian transit class!
      const dims = {
        angkot: { len: 1.05, wid: 0.56, bodyH: 0.42, cabH: 0.44, winY0: 0.48, winY1: 0.78 },
        elf: { len: 1.38, wid: 0.60, bodyH: 0.44, cabH: 0.50, winY0: 0.50, winY1: 0.86 },
        medium: { len: 1.72, wid: 0.66, bodyH: 0.48, cabH: 0.58, winY0: 0.54, winY1: 0.96 },
        bigbus: { len: 2.02, wid: 0.70, bodyH: 0.54, cabH: 0.68, winY0: 0.60, winY1: 1.12 },
      }[cls] || { len: 1.05, wid: 0.56, bodyH: 0.42, cabH: 0.44, winY0: 0.48, winY1: 0.78 };

      const lift = hasSusp ? 0.14 : 0.04;
      const wheelR = hasSusp ? 0.24 : 0.19;
      const bodyColor = st.condition < 40 ? shadeHex(st.color, 0.78) : st.color;

      // Pedestal disc shadow
      ctx.save();
      ctx.fillStyle = "rgba(32, 46, 38, 0.14)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + scale * 0.28, scale * dims.len * 0.92, scale * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(15, 118, 110, 0.22)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + scale * 0.28, scale * (dims.len * 0.92 + 0.18), scale * 0.56, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Gentle idle engine vibration
      const vib = st.condition < 40 ? Math.sin(this.t * 28) * 0.015 : Math.sin(this.t * 4) * 0.006;

      const faces = [];
      const L = dims.len;
      const W = dims.wid;
      const baseY = wheelR * 0.7 + lift + vib;
      const midY = baseY + dims.bodyH;
      const topY = midY + dims.cabH;

      // 1. Dark undercarriage chassis
      this._collectBox(faces, cx, cy, scale, -L + 0.08, baseY - 0.1, -W + 0.05, L - 0.08, baseY + 0.04, W - 0.05, "#262f2b");

      // 2. Wheels (4 wheels, or 6 for bigbus!)
      const wheelXs = cls === "bigbus" ? [-L + 0.42, -L + 0.85, L - 0.45] : [-L + 0.36, L - 0.36];
      for (const wx of wheelXs) {
        for (const side of [-1, 1]) {
          const wz = side * (W - 0.02);
          const wt = hasSusp ? 0.12 : 0.09;
          this._collectBox(
            faces, cx, cy, scale,
            wx - wheelR, wheelR * 0.05, wz - wt * 0.5,
            wx + wheelR, wheelR * 1.48 + (hasSusp ? 0.04 : 0), wz + wt * 0.5,
            "#1f2937"
          );
          // Silver hubcap accent
          this._collectBox(
            faces, cx, cy, scale,
            wx - wheelR * 0.45, wheelR * 0.42, wz + side * (wt * 0.48),
            wx + wheelR * 0.45, wheelR * 1.12, wz + side * (wt * 0.56),
            hasSusp ? "#fbbf24" : "#e5e7eb"
          );
        }
      }

      // 3. Lower painted body
      this._collectBox(faces, cx, cy, scale, -L, baseY, -W, L, midY, W, bodyColor);

      // 4. Upper cabin / roof shell (slightly creamy two-tone like real Indonesian angkot/bus!)
      this._collectBox(faces, cx, cy, scale, -L + 0.03, midY, -W + 0.02, L - 0.06, topY, W - 0.02, "#f8f4e8");

      // 5. Painted roof cap stripe
      this._collectBox(faces, cx, cy, scale, -L + 0.05, topY - 0.06, -W + 0.04, L - 0.08, topY + 0.04, W - 0.04, bodyColor);

      // 6. Tinted panoramic windows (both sides + front windshield + rear)
      const wy0 = midY + 0.06;
      const wy1 = topY - 0.1;
      const winColor = "#1e3a4c";
      // Left & right side window strips
      this._collectBox(faces, cx, cy, scale, -L + 0.18, wy0, W - 0.015, L - 0.2, wy1, W + 0.015, winColor, { stroke: "rgba(186,230,253,0.45)" });
      this._collectBox(faces, cx, cy, scale, -L + 0.18, wy0, -W - 0.015, L - 0.2, wy1, -W + 0.015, winColor, { stroke: "rgba(186,230,253,0.45)" });
      // Front windshield
      this._collectBox(faces, cx, cy, scale, L - 0.08, wy0, -W + 0.1, L - 0.03, wy1, W - 0.1, "#38bdf8", { stroke: "rgba(255,255,255,0.6)" });
      // Rear window
      this._collectBox(faces, cx, cy, scale, -L + 0.01, wy0 + 0.04, -W + 0.14, -L + 0.06, wy1 - 0.02, W - 0.14, winColor);

      // 7. Headlights & front bumper
      this._collectBox(faces, cx, cy, scale, L - 0.02, baseY + 0.02, -W + 0.02, L + 0.08, baseY + 0.15, W - 0.02, "#374151");
      this._collectBox(faces, cx, cy, scale, L - 0.01, baseY + 0.16, W - 0.2, L + 0.04, baseY + 0.28, W - 0.08, "#fef08a");
      this._collectBox(faces, cx, cy, scale, L - 0.01, baseY + 0.16, -W + 0.08, L + 0.04, baseY + 0.28, -W + 0.2, "#fef08a");
      // Rear taillights
      this._collectBox(faces, cx, cy, scale, -L - 0.04, baseY + 0.16, W - 0.18, -L + 0.01, baseY + 0.28, W - 0.07, "#ef4444");
      this._collectBox(faces, cx, cy, scale, -L - 0.04, baseY + 0.16, -W + 0.07, -L + 0.01, baseY + 0.28, -W + 0.18, "#ef4444");

      // 8. Destination LED sign on top front ("KUNINGAN")
      this._collectBox(faces, cx, cy, scale, L - 0.12, topY - 0.1, -0.26, L - 0.03, topY - 0.01, 0.26, "#111827");

      // 9. MOD: AC Kabin (3D rooftop AC unit!)
      if (hasAC) {
        this._collectBox(faces, cx, cy, scale, -0.35, topY + 0.04, -0.28, 0.35, topY + 0.22, 0.28, "#bae6fd", { stroke: "rgba(2,132,199,0.5)" });
        this._collectBox(faces, cx, cy, scale, -0.22, topY + 0.22, -0.18, 0.22, topY + 0.26, 0.18, "#0284c7");
      }

      // 10. MOD: Turbo (gold racing stripe + sporty rear spoiler!)
      if (hasTurbo) {
        this._collectBox(faces, cx, cy, scale, -L + 0.02, baseY + 0.12, W - 0.005, L - 0.02, baseY + 0.21, W + 0.025, "#facc15");
        this._collectBox(faces, cx, cy, scale, -L + 0.02, baseY + 0.12, -W - 0.025, L - 0.02, baseY + 0.21, -W + 0.005, "#facc15");
        // Rear spoiler wing
        this._collectBox(faces, cx, cy, scale, -L - 0.12, topY + 0.08, -W + 0.05, -L + 0.08, topY + 0.14, W - 0.05, "#111827");
      }

      // 11. MOD: Suspensi Gunung (sturdy front bullbar + roof rack!)
      if (hasSusp) {
        this._collectBox(faces, cx, cy, scale, L + 0.06, baseY + 0.06, -W + 0.12, L + 0.14, baseY + 0.3, W - 0.12, "#475569");
        this._collectBox(faces, cx, cy, scale, -L + 0.2, topY + 0.04, -W + 0.1, -0.5, topY + 0.12, W - 0.1, "#475569");
      }

      // Painter's sort back-to-front
      faces.sort((a, b) => b.depth - a.depth);

      for (const f of faces) {
        ctx.beginPath();
        ctx.moveTo(f.pts[0].sx, f.pts[0].sy);
        for (let i = 1; i < f.pts.length; i++) ctx.lineTo(f.pts[i].sx, f.pts[i].sy);
        ctx.closePath();
        ctx.fillStyle = f.fill;
        ctx.fill();
        ctx.strokeStyle = f.stroke;
        ctx.lineWidth = f.lineWidth;
        ctx.stroke();
      }

      // Smoke puffs if condition is critical (< 45%)
      for (const s of this.smoke) {
        const pt = this._project(s.x, s.y + topY * 0.4, s.z, cx, cy, scale);
        ctx.fillStyle = `rgba(90, 96, 102, ${Math.max(0, s.life * 0.45)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Small corner label badge
      ctx.fillStyle = "rgba(36, 49, 41, 0.72)";
      ctx.font = "700 10px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`↺ Seret untuk putar 3D`, 10, 16);

      ctx.restore();
    }
  }

  window.Vehicle3DViewer = Vehicle3DViewer;
})();
