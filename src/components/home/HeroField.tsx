"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

// A warped silk flow drawn as a halftone dot matrix. `k` (loss 0..1) floods it from purple to gold.
const FRAG = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;uniform float s;uniform float l;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
float silk(vec2 fc){
 vec2 p=(fc-.5*r)/r.y;
 vec2 q=vec2(fbm(p*1.3+t*.05),fbm(p*1.3+vec2(5.2,1.3)-t*.04));
 float w=fbm(p*1.6+2.2*q+t*.03);
 return pow(.5+.5*sin(w*10.+p.x*2.5-t*.35),2.2);
}
void main(){
 vec2 fc=gl_FragCoord.xy;
 vec2 uv=fc/r;
 float cell=9.*s;
 vec2 g=fc/cell,gi=floor(g),gf=fract(g)-.5;
 vec2 c=(gi+.5)*cell;
 float v=silk(c);
 float md=length(c-m)/(260.*s);
 float lens=exp(-md*md*2.5);
 // only a few scattered dots turn yellow (slightly more as the loss grows), each twinkling
 float gold=step(.975-k*.015,h(gi))*(.6+.4*sin(t*1.5+h(gi+7.)*6.28))*(1.-l);
 float fade=smoothstep(.0,.55,uv.x)*.85+.15;
 float rad=.26*sqrt(clamp(v*fade+lens*.5,0.,1.));
 rad=max(rad,gold*.24);
 float d=length(gf);
 float pt=smoothstep(rad,rad-.08,d);
 vec3 ink=vec3(.2,.06,.27),pur=vec3(.373,.145,.62),lil=vec3(.72,.55,1.),yel=vec3(.988,.8,.157);
 vec3 dc=mix(mix(pur*1.2,lil,v*.35+lens*.3),yel*1.6,gold);
 vec3 glow=pur*.8*silk(fc)*fade*.6;
 vec3 col=ink+glow+dc*pt*(.35+.5*v);
 col*=1.-.18*smoothstep(.6,1.,length(uv-vec2(.6,.5)));
 // light: purple dots on paper
 vec3 paper=mix(vec3(.969,.949,.973),vec3(.92,.87,.97),silk(fc)*fade*.7);
 float lf=smoothstep(.2,.7,uv.x)*.8+.2;
 vec3 lc=mix(paper,mix(pur,lil*.8,v*.3+lens*.4),pt*(.15+.45*v)*lf);
 gl_FragColor=vec4(mix(col,lc,l),1.);
}`;

export default function HeroField({ level, light = false }: { level: number; light?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const lvl = useRef(level);

  useEffect(() => {
    lvl.current = level;
  }, [level]);

  useEffect(() => {
    const cv = ref.current!;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;
    const sh = (type: number, src: string) => {
      const o = gl.createShader(type)!;
      gl.shaderSource(o, src);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
      return o;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (k: string) => gl.getUniformLocation(pr, k);
    const [uR, uT, uM, uK, uS, uL] = ["r", "t", "m", "k", "s", "l"].map(u);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let k = lvl.current;
    let dpr = 1;
    let raf = 0;
    let visible = true;

    const size = () => {
      dpr = Math.min(devicePixelRatio, 1.5);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
    };
    const move = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      mouse.tx = (e.clientX - b.left) * dpr;
      mouse.ty = (b.bottom - e.clientY) * dpr;
    };
    const frame = (time: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      k += (lvl.current - k) * 0.06;
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, still ? 12 : time / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.uniform1f(uK, k);
      gl.uniform1f(uS, dpr);
      gl.uniform1f(uL, light ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });

    size();
    io.observe(cv);
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
    };
  }, [light]);

  return <canvas ref={ref} className="absolute inset-0 size-full" />;
}
