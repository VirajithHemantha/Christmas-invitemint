/**
 * A rotating 3D Christmas tree made only of light.
 * Points gather from scattered sparkles, spin slowly, and can burst toward the viewer.
 */

type Pt = {
  h: number; // 0 top → 1 base
  a: number; // angle
  r: number; // radius (tree units)
  sx: number; sy: number; sz: number; // scattered start
  vx: number; vy: number; vz: number; // burst velocity
  delay: number;
  size: number;
  sprite: number;
  tw: number;
  twSpeed: number;
};

const COLORS = ['255,206,128', '255,244,222', '255,96,80', '255,226,170'];

function makeSprite(rgb: string) {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grd.addColorStop(0, `rgba(255,255,255,1)`);
  grd.addColorStop(0.12, `rgba(${rgb},1)`);
  grd.addColorStop(0.35, `rgba(${rgb},0.35)`);
  grd.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grd;
  g.fillRect(0, 0, s, s);
  return c;
}

export class LightTree {
  private ctx: CanvasRenderingContext2D;
  private pts: Pt[] = [];
  private dust: { x: number; y: number; s: number; v: number; p: number }[] = [];
  private sprites: HTMLCanvasElement[];
  private raf = 0;
  private t0 = performance.now();
  private burstAt = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  rot = 0;

  constructor(private canvas: HTMLCanvasElement, private opts: { centerY: number } = { centerY: 0.42 }) {
    this.ctx = canvas.getContext('2d')!;
    this.sprites = COLORS.map(makeSprite);
    this.resize();
    this.build();
    window.addEventListener('resize', this.resize);
    this.loop();
  }

  private R = 0.4;

  private build() {
    const small = this.w < 700;
    const rnd = Math.random;
    const scatter = (p: Partial<Pt>): Pt => {
      const th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1), rad = 1.1 + rnd() * 1.4;
      const dir = { x: Math.sin(ph) * Math.cos(th), y: Math.cos(ph), z: Math.sin(ph) * Math.sin(th) };
      return {
        h: 0, a: 0, r: 0,
        sx: dir.x * rad, sy: 0.5 + dir.y * rad, sz: dir.z * rad,
        vx: 0, vy: 0, vz: 0,
        delay: 0, size: 1, sprite: 0, tw: rnd() * 6.28, twSpeed: 1 + rnd() * 3,
        ...p,
      } as Pt;
    };

    // light garlands spiralling down
    const spirals = 3, per = small ? 120 : 170;
    for (let k = 0; k < spirals; k++) {
      for (let i = 0; i < per; i++) {
        const h = 0.04 + (i / per) * 0.96;
        this.pts.push(
          scatter({
            h,
            a: h * 6.2 * Math.PI + (k * 2 * Math.PI) / spirals,
            r: h * this.R * 1.04,
            size: 0.9 + rnd() * 0.5,
            sprite: k === 1 ? 1 : 0,
            delay: 0.25 + h * 1.1 + rnd() * 0.25,
          }),
        );
      }
    }
    // the body of the tree
    const fill = small ? 420 : 620;
    for (let i = 0; i < fill; i++) {
      const h = Math.sqrt(rnd()) * 0.98 + 0.02;
      const c = rnd();
      this.pts.push(
        scatter({
          h,
          a: rnd() * Math.PI * 2,
          r: h * this.R * (0.55 + 0.45 * Math.sqrt(rnd())),
          size: 0.45 + rnd() * 0.6,
          sprite: c < 0.07 ? 2 : c < 0.3 ? 1 : c < 0.45 ? 3 : 0,
          delay: 0.2 + h * 1.2 + rnd() * 0.5,
        }),
      );
    }
    // a glowing ring at the foot
    for (let i = 0; i < 90; i++) {
      this.pts.push(
        scatter({
          h: 1.03 + rnd() * 0.02,
          a: rnd() * Math.PI * 2,
          r: this.R * (0.9 + rnd() * 0.55),
          size: 0.3 + rnd() * 0.4,
          sprite: 0,
          delay: 1.4 + rnd() * 0.6,
        }),
      );
    }
    this.dust = Array.from({ length: small ? 50 : 90 }, () => ({
      x: rnd(), y: rnd(), s: 0.3 + rnd() * 0.8, v: 0.00015 + rnd() * 0.0004, p: rnd() * 6.28,
    }));
  }

  private resize = () => {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  };

  burst() {
    this.burstAt = performance.now();
    for (const p of this.pts) {
      const ang = p.a + this.rot;
      const x = Math.cos(ang) * p.r, z = Math.sin(ang) * p.r, y = p.h - 0.5;
      const len = Math.hypot(x, y, z) || 1;
      const sp = 0.6 + Math.random() * 1.6;
      p.vx = (x / len) * sp;
      p.vy = (y / len) * sp;
      p.vz = -1.2 - Math.random() * 1.6; // toward the viewer
    }
  }

  private loop = () => {
    const now = performance.now();
    const t = (now - this.t0) / 1000;
    const { ctx, w, h } = this;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';

    const unit = Math.min(h * 0.5, w * 1.0);
    const cx = w / 2;
    const cy = h * this.opts.centerY;
    const F = 2.6;
    this.rot += 0.0045;

    const bt = this.burstAt ? (now - this.burstAt) / 1000 : 0;
    const burstFade = this.burstAt ? Math.max(0, 1 - bt / 1.3) : 1;

    // drifting dust
    for (const d of this.dust) {
      d.y -= d.v;
      if (d.y < -0.02) d.y = 1.02;
      const a = (0.25 + 0.25 * Math.sin(t * 1.3 + d.p)) * burstFade;
      const s = d.s * 10;
      ctx.globalAlpha = a;
      ctx.drawImage(this.sprites[3], d.x * w - s / 2, d.y * h - s / 2, s, s);
    }

    // soft pool of light under the tree
    const assembled = Math.min(1, Math.max(0, (t - 1.2) / 1.5));
    ctx.globalAlpha = 0.5 * assembled * burstFade;
    const pool = ctx.createRadialGradient(cx, cy + unit * 0.55, 0, cx, cy + unit * 0.55, unit * 0.6);
    pool.addColorStop(0, 'rgba(255,190,110,0.55)');
    pool.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = pool;
    ctx.save();
    ctx.translate(cx, cy + unit * 0.55);
    ctx.scale(1, 0.22);
    ctx.translate(-cx, -(cy + unit * 0.55));
    ctx.fillRect(cx - unit, cy, unit * 2, unit * 1.2);
    ctx.restore();

    for (const p of this.pts) {
      const ang = p.a + this.rot;
      let x = Math.cos(ang) * p.r;
      let z = Math.sin(ang) * p.r;
      let y = p.h - 0.5;
      // gather
      const k = Math.min(1, Math.max(0, (t - p.delay) / 1.6));
      const e = 1 - Math.pow(1 - k, 3);
      if (e < 1) {
        x = p.sx + (x - p.sx) * e;
        y = p.sy - 0.5 + (y - (p.sy - 0.5)) * e;
        z = p.sz + (z - p.sz) * e;
      }
      if (this.burstAt) {
        const bb = bt * bt * 0.9 + bt * 0.6;
        x += p.vx * bb;
        y += p.vy * bb;
        z += p.vz * bb;
      }
      const depth = F + z;
      if (depth < 0.15) continue;
      const s = F / depth;
      const X = cx + x * unit * s;
      const Y = cy + y * unit * s;
      const back = z > 0 ? 1 - Math.min(0.65, z * 1.4) : 1;
      const twinkle = 0.55 + 0.45 * Math.sin(t * p.twSpeed + p.tw);
      const size = p.size * 14 * s * (0.75 + 0.35 * twinkle);
      ctx.globalAlpha = Math.min(1, (0.25 + 0.75 * e) * back * (0.6 + 0.4 * twinkle) * burstFade);
      ctx.drawImage(this.sprites[p.sprite], X - size / 2, Y - size / 2, size, size);
    }

    // the star
    const starIn = Math.min(1, Math.max(0, (t - 2.1) / 0.8));
    if (starIn > 0 && burstFade > 0) {
      const sx = cx, sy = cy - unit * 0.53;
      const pulse = 0.85 + 0.15 * Math.sin(t * 2.2);
      ctx.globalAlpha = starIn * burstFade;
      const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 60 * pulse);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.15, 'rgba(255,232,170,0.9)');
      g.addColorStop(1, 'rgba(255,200,110,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, 60 * pulse, 0, Math.PI * 2);
      ctx.fill();
      // flare rays
      const ray = (len: number, thick: number, rot: number) => {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(rot);
        const lg = ctx.createLinearGradient(-len, 0, len, 0);
        lg.addColorStop(0, 'rgba(255,230,170,0)');
        lg.addColorStop(0.5, 'rgba(255,248,230,0.95)');
        lg.addColorStop(1, 'rgba(255,230,170,0)');
        ctx.fillStyle = lg;
        ctx.fillRect(-len, -thick / 2, len * 2, thick);
        ctx.restore();
      };
      ray(Math.min(w * 0.45, 220) * pulse, 1.6, 0);
      ray(70 * pulse, 1.4, Math.PI / 2);
      ray(26 * pulse, 1, Math.PI / 4 + t * 0.2);
      ray(26 * pulse, 1, -Math.PI / 4 + t * 0.2);
    }

    ctx.globalAlpha = 1;
    this.raf = requestAnimationFrame(this.loop);
  };

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
  }
}
