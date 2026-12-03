import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { companyInfo, heroSlides } from '../../data/ambilux';
import {
  ClipSwapFrame,
  RiseSwapText,
  SlidingCurtainButton,
  useReducedMotion,
  useSmoothValue,
  useViewportSize,
} from './MotionPrimitives';
import { LinneaHeader } from './LinneaHeader';

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uRes;
uniform vec2 uSizeFrom;
uniform vec2 uSizeTo;
uniform vec2 uFocusFrom;
uniform vec2 uFocusTo;
uniform float uProgress;
uniform float uIntro;
uniform float uTime;

vec3 m289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 m289(vec2 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 perm(vec3 x){ return m289(((x * 34.0) + 1.0) * x); }

float noise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = m289(i);
  vec3 p = perm(perm(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 a0 = x - floor(x + 0.5);
  vec3 g = a0 * vec3(x0.x, x12.xz) + h * vec3(x0.y, x12.yw);
  return 130.0 * dot(m, g);
}

vec2 cover(vec2 uv, vec2 size, vec2 focus){
  float rs = uRes.x / uRes.y;
  float ri = size.x / size.y;
  vec2 k = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
  vec2 c = clamp(focus, k * 0.5, 1.0 - k * 0.5);
  return (uv - 0.5) * k + c;
}

void main(){
  float amp = 0.15;
  float n = noise(vec2(vUv.x * 2.6, vUv.y * 1.4 + uTime * 0.12)) * 0.7
          + noise(vUv * 6.5 - vec2(uTime * 0.08, 0.0)) * 0.3;
  float front = uProgress * (1.0 + amp * 2.0) - amp;
  float d = vUv.y - front + n * amp;
  float edge = 1.0 - smoothstep(0.0, 0.07, abs(d));
  vec2 bend = vec2(n * 0.012, 0.04) * edge;
  vec4 a = texture2D(uFrom, cover(vUv + bend, uSizeFrom, uFocusFrom));
  vec4 b = texture2D(uTo, cover(vUv - bend * 0.6, uSizeTo, uFocusTo));
  a = mix(a, vec4(0.0), uIntro);
  vec4 col = mix(b, a, smoothstep(-0.004, 0.008, d));
  col.rgb += vec3(1.0, 0.97, 0.92) * edge * 0.07 * col.a;
  gl_FragColor = col;
}
`;

function computeSegment(pos: number, count: number) {
  const clamped = Math.min(Math.max(pos, 0), count - 1);
  const from = Math.min(Math.floor(clamped), Math.max(0, count - 2));
  const p = Math.min(Math.max((clamped - from - 0.12) / 0.76, 0), 1);
  return { from, to: Math.min(from + 1, count - 1), p };
}

function parseFocus(posStr?: string): [number, number] {
  const m = (posStr ?? '50% 50%').match(/([\d.]+)%\s+([\d.]+)%/);
  return m ? [parseFloat(m[1]) / 100, parseFloat(m[2]) / 100] : [0.5, 0.5];
}

function WebGLBackdrop({
  pos,
  reduced,
}: {
  pos: number;
  reduced: boolean;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<'pending' | 'gl' | 'css'>('pending');
  const [introDone, setIntroDone] = useState(false);
  const posRef = useRef(pos);
  posRef.current = pos;
  const drawHandleRef = useRef<{ draw: () => void } | null>(null);
  const initialIndexRef = useRef(Math.round(pos));

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    let mounted = true;
    const fallbackCss = () => {
      if (mounted) {
        setMode('css');
        setIntroDone(true);
      }
    };

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
    });
    if (!gl) {
      fallbackCss();
      return;
    }

    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };

    const vert = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vert || !frag || !program) {
      fallbackCss();
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      fallbackCss();
      return;
    }

    gl.useProgram(program);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = {
      from: gl.getUniformLocation(program, 'uFrom'),
      to: gl.getUniformLocation(program, 'uTo'),
      res: gl.getUniformLocation(program, 'uRes'),
      sFrom: gl.getUniformLocation(program, 'uSizeFrom'),
      sTo: gl.getUniformLocation(program, 'uSizeTo'),
      fFrom: gl.getUniformLocation(program, 'uFocusFrom'),
      fTo: gl.getUniformLocation(program, 'uFocusTo'),
      p: gl.getUniformLocation(program, 'uProgress'),
      intro: gl.getUniformLocation(program, 'uIntro'),
      time: gl.getUniformLocation(program, 'uTime'),
    };

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);

    interface TexInfo {
      tex: WebGLTexture;
      w: number;
      h: number;
    }
    let textures: TexInfo[] = [];
    let ready = false;
    let raf = 0;

    const renderFrame = (fromIdx: number, toIdx: number, progress: number, introFlag: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.round(host.clientWidth * dpr));
      const ch = Math.max(1, Math.round(host.clientHeight * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      gl.viewport(0, 0, cw, ch);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const texA = textures[fromIdx];
      const texB = textures[toIdx];
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texA.tex);
      gl.uniform1i(u.from, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texB.tex);
      gl.uniform1i(u.to, 1);

      gl.uniform2f(u.res, cw, ch);
      gl.uniform2f(u.sFrom, texA.w, texA.h);
      gl.uniform2f(u.sTo, texB.w, texB.h);

      const fA = parseFocus(heroSlides[fromIdx]?.pos);
      const fB = parseFocus(heroSlides[toIdx]?.pos);
      gl.uniform2f(u.fFrom, fA[0], 1 - fA[1]);
      gl.uniform2f(u.fTo, fB[0], 1 - fB[1]);

      gl.uniform1f(u.p, progress);
      gl.uniform1f(u.intro, introFlag);
      gl.uniform1f(u.time, performance.now() / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const drawScrollState = () => {
      raf = 0;
      if (!mounted || !textures.length || !ready) return;
      const { from, to, p } = computeSegment(posRef.current, textures.length);
      renderFrame(from, to, p, 0);
    };

    drawHandleRef.current = {
      draw: () => {
        if (!raf) raf = requestAnimationFrame(drawScrollState);
      },
    };

    Promise.all(
      heroSlides.map(
        (slide) =>
          new Promise<TexInfo>((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.decoding = 'async';
            img.onload = () => {
              const tex = gl.createTexture();
              if (!tex) {
                reject(new Error('No GL texture'));
                return;
              }
              gl.bindTexture(gl.TEXTURE_2D, tex);
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
              resolve({ tex, w: img.naturalWidth, h: img.naturalHeight });
            };
            img.onerror = reject;
            img.src = slide.img;
          }),
      ),
    )
      .then((loaded) => {
        if (!mounted) return;
        textures = loaded;
        setMode('gl');
        const seg = computeSegment(posRef.current, textures.length);
        const startIdx = seg.p > 0.5 ? seg.to : seg.from;

        const finishIntro = () => {
          ready = true;
          setIntroDone(true);
          drawScrollState();
        };

        if (reduced) {
          finishIntro();
          return;
        }

        const start = performance.now();
        const animIntro = (now: number) => {
          if (!mounted) return;
          const t = Math.min((now - start) / 1450, 1);
          renderFrame(startIdx, startIdx, 1 - Math.pow(1 - t, 4), 1);
          if (t < 1) {
            requestAnimationFrame(animIntro);
          } else {
            finishIntro();
          }
        };
        requestAnimationFrame(animIntro);
      })
      .catch(fallbackCss);

    const resizeObs = new ResizeObserver(() => {
      if (textures.length && ready) drawScrollState();
    });
    resizeObs.observe(host);

    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      resizeObs.disconnect();
      drawHandleRef.current = null;
      textures.forEach((t) => gl.deleteTexture(t.tex));
    };
  }, [reduced]);

  useEffect(() => {
    drawHandleRef.current?.draw();
  }, [pos]);

  const cssSeg = computeSegment(pos, heroSlides.length);

  return (
    <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroSlides[initialIndexRef.current]?.img ?? heroSlides[0].img})`,
          backgroundSize: 'cover',
          backgroundPosition: heroSlides[initialIndexRef.current]?.pos ?? 'center',
          filter: 'blur(26px) saturate(1.06)',
          transform: 'scale(1.1)',
          opacity: introDone ? 0 : 1,
          transition: 'opacity 600ms ease',
        }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
        style={{ display: mode === 'css' ? 'none' : 'block' }}
      />
      {mode === 'css' && (
        <div className="absolute inset-0">
          <img
            src={heroSlides[cssSeg.from].img}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: heroSlides[cssSeg.from].pos }}
          />
          <img
            src={heroSlides[cssSeg.to].img}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              objectPosition: heroSlides[cssSeg.to].pos,
              clipPath: `inset(${(1 - cssSeg.p) * 100}% 0% 0% 0%)`,
            }}
          />
        </div>
      )}
    </div>
  );
}

function SlideLineMask({
  children,
  show,
  delay,
  reduced,
}: {
  children: React.ReactNode;
  show: boolean;
  delay: number;
  reduced: boolean;
}) {
  return (
    <span className="block overflow-hidden" style={{ paddingBottom: '0.04em', marginBottom: '-0.04em' }}>
      <span
        className="block"
        style={{
          transform: show || reduced ? 'none' : 'translateY(105%)',
          transition: reduced ? 'none' : `transform 1300ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        }}
      >
        {children}
      </span>
    </span>
  );
}

function HeroBlurReveal({
  children,
  show,
  delay,
  reduced,
  full = false,
}: {
  children: React.ReactNode;
  show: boolean;
  delay: number;
  reduced: boolean;
  full?: boolean;
}) {
  const shown = show || reduced;
  return (
    <div
      style={{
        height: full ? '100%' : undefined,
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(36px) scale(0.97)',
        filter: shown ? 'none' : 'blur(10px)',
        transition: reduced
          ? 'none'
          : `opacity 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, filter 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function DisplayLockup({
  index,
  next,
  ready,
  reduced,
}: {
  index: number;
  next: () => void;
  ready: boolean;
  reduced: boolean;
}) {
  const { w } = useViewportSize();
  const topWordRef = useRef<HTMLSpanElement | null>(null);
  const bottomWordRef = useRef<HTMLSpanElement | null>(null);
  const [thumbW, setThumbW] = useState(140);

  useLayoutEffect(() => {
    const syncWidth = () => {
      if (topWordRef.current && bottomWordRef.current) {
        const diff = topWordRef.current.offsetWidth - bottomWordRef.current.offsetWidth - 10;
        setThumbW(Math.max(82, Math.min(diff, 210)));
      }
    };
    syncWidth();
    document.fonts?.ready.then(syncWidth);
    const id = window.setTimeout(syncWidth, 450);
    return () => window.clearTimeout(id);
  }, [w]);

  const current = heroSlides[index];

  return (
    <div
      aria-hidden="true"
      className="font-archivo font-bold uppercase text-[#1F1B17]"
      style={{
        fontSize: 'clamp(2.85rem, 8.6vw, 7.25rem)',
        lineHeight: 0.9,
        letterSpacing: '-0.035em',
      }}
    >
      <div>
        <SlideLineMask show={ready} delay={220} reduced={reduced}>
          <span ref={topWordRef} className="inline-block">
            AMBIENT
          </span>
        </SlideLineMask>
      </div>
      <div className="flex items-stretch">
        <SlideLineMask show={ready} delay={340} reduced={reduced}>
          <span ref={bottomWordRef} className="inline-block">
            WORKS
          </span>
        </SlideLineMask>
        <div
          className="ml-2.5 pt-[0.09em] pb-[0.03em] sm:ml-3"
          style={{ width: thumbW }}
        >
          <HeroBlurReveal show={ready} delay={640} reduced={reduced} full>
            <button
              type="button"
              onClick={next}
              aria-label={`${current.name} — ${current.place}. Next showcase`}
              className="group relative block h-full w-full overflow-hidden rounded-[3px] bg-[#E6DED3] text-left shadow-[0_14px_30px_-14px_rgba(31,27,23,0.35)]"
            >
              <ClipSwapFrame
                index={index}
                reduced={reduced}
                render={(idx) => (
                  <img
                    src={heroSlides[idx].img}
                    alt=""
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    style={{ objectPosition: heroSlides[idx].pos }}
                  />
                )}
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-1.5 right-2 z-10 sm:bottom-2 sm:right-2.5">
                <RiseSwapText
                  k={index}
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 600,
                    fontSize: 'clamp(8px, 0.72vw, 11px)',
                    letterSpacing: '0.06em',
                    lineHeight: 1.2,
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {current.tag}
                </RiseSwapText>
              </span>
            </button>
          </HeroBlurReveal>
        </div>
      </div>
    </div>
  );
}

export function WebGLLiquidHero() {
  const { w } = useViewportSize();
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const trackRef = useRef<HTMLElement | null>(null);
  const [scrollFraction, setScrollFraction] = useState(0);
  const isWide = w >= 768;

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setScrollFraction(total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const smoothPos = useSmoothValue(scrollFraction, reduced) * (heroSlides.length - 1);
  const seg = computeSegment(smoothPos, heroSlides.length);
  const activeIdx = seg.p >= 0.5 ? seg.to : seg.from;

  const advanceSlide = () => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const nextScrollTop =
      activeIdx >= heroSlides.length - 1
        ? top + el.offsetHeight
        : top + ((activeIdx + 1) / (heroSlides.length - 1)) * travel;
    window.scrollTo({ top: nextScrollTop, behavior: reduced ? 'auto' : 'smooth' });
  };

  const progressBars = (vertical: boolean, sizePx: number) => (
    <span className={`flex ${vertical ? 'flex-col' : ''}`} style={{ gap: 6 }}>
      {heroSlides.map((slide, idx) => (
        <span
          key={slide.tag}
          className="relative block overflow-hidden rounded-full bg-[#1F1B17]/15"
          style={vertical ? { width: 3, height: sizePx } : { width: sizePx, height: 3 }}
        >
          <span
            className="absolute inset-0 block rounded-full bg-[#1F1B17]"
            style={{
              transform:
                idx <= activeIdx ? 'none' : vertical ? 'scaleY(0)' : 'scaleX(0)',
              transformOrigin: vertical ? 'top' : 'left',
              transition: reduced ? 'none' : 'transform 700ms cubic-bezier(0.16,1,0.3,1)',
              opacity: idx === activeIdx ? 1 : 0.45,
            }}
          />
        </span>
      ))}
    </span>
  );

  return (
    <section
      ref={trackRef}
      aria-label="AMBILUX by Ambient Works — Architectural Lighting"
      className="relative w-full bg-[#EFE8DE]"
      style={{ height: `calc(100svh + ${(heroSlides.length - 1) * 65}svh)` }}
    >
      <div className="sticky top-0 min-h-[560px] w-full overflow-hidden" style={{ height: '100svh' }}>
        <WebGLBackdrop pos={smoothPos} reduced={reduced} />

        {/* Warm cream editorial contrast scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background: isWide
              ? 'linear-gradient(90deg, rgba(247,242,235,0.92) 0%, rgba(247,242,235,0.74) 32%, rgba(247,242,235,0.2) 56%, rgba(247,242,235,0) 70%), linear-gradient(180deg, rgba(247,242,235,0.55) 0%, rgba(247,242,235,0) 15%, rgba(247,242,235,0) 60%, rgba(247,242,235,0.84) 100%)'
              : 'linear-gradient(180deg, rgba(247,242,235,0.92) 0%, rgba(247,242,235,0.74) 40%, rgba(247,242,235,0.14) 60%, rgba(247,242,235,0.55) 80%, rgba(247,242,235,0.92) 100%)',
          }}
        />

        <LinneaHeader floating ready={ready} />

        <div className="pointer-events-none absolute inset-0 z-[5] flex flex-col justify-between px-5 pt-24 pb-10 sm:px-9 sm:pt-28 sm:pb-12">
          <div className="pointer-events-auto">
            <h1 className="sr-only">
              AMBILUX — {companyInfo.tagline}
            </h1>
            <DisplayLockup
              index={activeIdx}
              next={advanceSlide}
              ready={ready}
              reduced={reduced}
            />
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <HeroBlurReveal show={ready} delay={760} reduced={reduced}>
                <SlidingCurtainButton label="Explore products" to="/products" tone="ink" />
              </HeroBlurReveal>
              <HeroBlurReveal show={ready} delay={840} reduced={reduced}>
                <SlidingCurtainButton label="Executed projects" to="/projects" tone="cream" />
              </HeroBlurReveal>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-col justify-between gap-6 md:flex-row md:items-end">
            {/* Scroll progress */}
            <div
              aria-hidden="true"
              className="hidden items-center gap-3.5 font-inter-tight text-xs font-medium uppercase tracking-[0.14em] text-[#1F1B17]/75 md:flex"
              style={{
                opacity: ready ? 1 : 0,
                transition: 'opacity 900ms ease 1000ms',
              }}
            >
              <span>{activeIdx < heroSlides.length - 1 ? 'Scroll' : 'Keep scrolling'}</span>
              {progressBars(false, 28)}
              <span className="tabular-nums text-[#1F1B17]">
                {String(activeIdx + 1).padStart(2, '0')}
                <span className="text-[#1F1B17]/40">
                  {' '}
                  / {String(heroSlides.length).padStart(2, '0')}
                </span>
              </span>
            </div>

            <HeroBlurReveal show={ready} delay={920} reduced={reduced}>
              <p className="max-w-xl pr-5 font-inter-tight text-[16px] font-medium leading-[1.32] tracking-[-0.012em] text-[#1F1B17] sm:text-[19px] md:pr-0 md:text-right lg:text-[21px]">
                {companyInfo.tagline} — Architectural lighting solutions by {companyInfo.legalName}, crafted alongside architects and interior spaces from concept to completion.
              </p>
            </HeroBlurReveal>
          </div>
        </div>

        {/* Mobile vertical scroll dots */}
        <div
          aria-hidden="true"
          className="absolute right-3 top-1/2 z-[6] -translate-y-1/2 md:hidden"
          style={{
            opacity: ready ? 1 : 0,
            transition: 'opacity 900ms ease 1000ms',
          }}
        >
          {progressBars(true, 22)}
        </div>
      </div>
    </section>
  );
}
