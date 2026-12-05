const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ForestMicroDioramaBuilder-CKkXpOM-.js","./capy-shared-core-DEKcA4u1.js","./vendor-three-B2dMhQ9T.js"])))=>i.map(i=>d[i]);
var ja=Object.defineProperty;var qa=(z,e,o)=>e in z?ja(z,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):z[e]=o;var b=(z,e,o)=>qa(z,typeof e!="symbol"?e+"":e,o);import{_ as Xa}from"./vendor-react-C75uee1T.js";import{aA as ma,aB as Ya,aC as bt,aD as $,aE as fa,aF as va,t as zt,aG as Za,aH as $a,aI as Ka,aJ as Qa}from"./capy-shared-core-DEKcA4u1.js";import{i as ht,f as Ja,g as _t,h as Nt,H as qe,j as pt,k as eo,l as to,S as La,m as Ra,F as Ta,n as Oa}from"./capy-world-renderer-RzQYatxa.js";import{e as Pe,X as ce,aC as lt,s as X,u as De,B as Ia,m as E,l as me,g as ya,aD as ao,D as ka,R as Da,f as Fa,L as ta,G as re,O as le,r as oo,S as so,h as se,i as L,Z as be,aE as Wt,ar as Ht,d as ye,M as H,au as Le,at as Re,$ as ze,aF as io,J as dt,q as $e,v as Mt,j as ne,I as Be,F as Ke,o as Ut,p as Qe,H as Et,y as no,aB as ro,aq as lo,Q as za,C as Vt,a as co,b as uo,ag as ho,z as po}from"./vendor-three-B2dMhQ9T.js";const Ie=`
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float noise3D(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(
      mix(hash13(i + vec3(0.0, 0.0, 0.0)), hash13(i + vec3(1.0, 0.0, 0.0)), f.x),
      mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), f.x),
      f.y
    ),
    mix(
      mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), f.x),
      mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  mat3 rot = mat3(
    0.00,  0.80,  0.60,
   -0.80,  0.36, -0.48,
   -0.60, -0.48,  0.64
  );
  for (int i = 0; i < 3; i++) {
    v += a * noise3D(p);
    p = rot * p * 2.04 + vec3(13.7, 7.3, 5.1);
    a *= 0.5;
  }
  return v;
}

float fbm4(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  mat3 rot = mat3(
    0.00,  0.80,  0.60,
   -0.80,  0.36, -0.48,
   -0.60, -0.48,  0.64
  );
  for (int i = 0; i < 4; i++) {
    v += a * noise3D(p);
    p = rot * p * 2.03 + vec3(13.7, 7.3, 5.1);
    a *= 0.5;
  }
  return v;
}

float fbm5(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  mat3 rot = mat3(
    0.00,  0.80,  0.60,
   -0.80,  0.36, -0.48,
   -0.60, -0.48,  0.64
  );
  for (int i = 0; i < 5; i++) {
    v += a * noise3D(p);
    p = rot * p * 2.05 + vec3(17.1, 9.2, 3.7);
    a *= 0.5;
  }
  return v;
}

float ridgedFbm3(vec3 p) {
  float v = 0.0;
  float a = 0.55;
  float weight = 1.0;
  for (int i = 0; i < 3; i++) {
    float n = 1.0 - abs(noise3D(p) * 2.0 - 1.0);
    n = n * n * weight;
    weight = clamp(n * 1.8, 0.0, 1.0);
    v += n * a;
    p = p * 2.12 + vec3(5.3, 11.9, 8.4);
    a *= 0.48;
  }
  return v;
}

float ridgedFbm4(vec3 p) {
  float v = 0.0;
  float a = 0.55;
  float weight = 1.0;
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(noise3D(p) * 2.0 - 1.0);
    n = n * n * weight;
    weight = clamp(n * 1.8, 0.0, 1.0);
    v += n * a;
    p = p * 2.12 + vec3(5.3, 11.9, 8.4);
    a *= 0.48;
  }
  return v;
}

vec3 acesToneMap(vec3 x) {
  x = max(x, vec3(0.0));
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;function Te(z,e){const o=X.clamp(z,2e3,4e4)/100;let a,i,r;return o<=66?(a=255,i=99.4708025861*Math.log(o)-161.1195681661,r=o<=19?0:138.5177312231*Math.log(o-10)-305.0447927307):(a=329.698727446*Math.pow(o-60,-.1332047592),i=288.1221695283*Math.pow(o-60,-.0755148492),r=255),e.setRGB(X.clamp(a/255,0,1),X.clamp(i/255,0,1),X.clamp(r/255,0,1)),e}function Oe(z={}){const{baseSize:e=16,minPixelSize:o=1.8,maxPixelSize:a=44,diffractionStrength:i=.55,opacity:r=1,additive:n=!0}=z;return new Pe({transparent:!0,depthWrite:!1,blending:n?ce:lt,uniforms:{uBaseSize:{value:e},uMinPx:{value:o},uMaxPx:{value:a},uDiffraction:{value:i},uOpacity:{value:r},uTime:{value:0}},vertexShader:`
      attribute vec3 color;
      attribute float aScale;
      attribute float aLuminosity;
      varying vec3 vStarColor;
      varying float vLum;
      varying float vFluxAtten;
      uniform float uBaseSize;
      uniform float uMinPx;
      uniform float uMaxPx;

      void main() {
        vStarColor = color;
        vLum = aLuminosity;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(0.35, -mvPosition.z);
        float rawPx = uBaseSize * aScale * (28.0 / dist);
        // Conserve luminous flux when physical point size falls below uMinPx
        vFluxAtten = clamp(rawPx / uMinPx, 0.18, 1.0);
        gl_PointSize = clamp(rawPx, uMinPx, uMaxPx);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying vec3 vStarColor;
      varying float vLum;
      varying float vFluxAtten;
      uniform float uDiffraction;
      uniform float uOpacity;

      void main() {
        vec2 uv = (gl_PointCoord - 0.5) * 2.0;
        float r = length(uv);
        if (r > 1.0) discard;

        // Sharp Airy core + smooth optical halo falloff (zero square corners)
        float core = exp(-r * r * 22.0);
        float halo = 0.42 * exp(-r * 4.4) * (1.0 - smoothstep(0.68, 1.0, r));

        // Subtle 45-deg rotated HST 4-vane secondary-mirror spider diffraction spikes
        vec2 rotUv = vec2(uv.x * 0.966 - uv.y * 0.259, uv.x * 0.259 + uv.y * 0.966);
        float spikeX = exp(-abs(rotUv.y) * 30.0) * exp(-abs(rotUv.x) * 2.8);
        float spikeY = exp(-abs(rotUv.x) * 30.0) * exp(-abs(rotUv.y) * 2.8);
        float spikes = (spikeX + spikeY) * uDiffraction * smoothstep(0.45, 1.0, vLum) * (1.0 - r);

        float intensity = (core * 1.45 + halo + spikes) * (0.45 + 0.85 * vLum) * vFluxAtten;
        vec3 hdr = mix(vStarColor, vec3(1.0, 0.99, 0.97), clamp(core * 0.78, 0.0, 1.0)) * intensity;
        // Soft highlight compression prevents harsh white square clipping
        vec3 mapped = hdr / (vec3(1.0) + hdr * 0.42);
        float alpha = clamp(intensity * uOpacity, 0.0, 1.0);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(mapped, alpha);
      }
    `})}function wt(z=.92){return new Pe({transparent:!0,depthWrite:!1,blending:ce,uniforms:{uOpacity:{value:z}},vertexShader:`
      attribute vec3 color;
      attribute float aScale;
      attribute float aSeed;
      varying vec3 vColor;
      varying float vSeed;

      void main() {
        vColor = color;
        vSeed = aSeed;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = clamp(aScale * (120.0 / dist), 2.2, 26.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vSeed;
      uniform float uOpacity;

      void main() {
        vec2 p = (gl_PointCoord - 0.5) * 2.0;
        float angle = vSeed * 6.2831853;
        float ca = cos(angle);
        float sa = sin(angle);
        vec2 q = vec2(ca * p.x - sa * p.y, sa * p.x + ca * p.y);
        // Inclination squash simulates edge-on vs face-on deep-field galaxies
        float incl = 0.32 + 0.68 * fract(vSeed * 7.13);
        q.y /= incl;
        float r = length(q);
        if (r > 1.0) discard;

        float isSpiral = step(0.35, fract(vSeed * 13.7));
        float theta = atan(q.y, q.x);
        float armWave = 0.5 + 0.5 * cos(2.0 * theta - 7.5 * log(max(0.06, r)));
        float bulge = exp(-r * r * 18.0);
        float disk = exp(-r * 3.4) * mix(1.0, 0.45 + 0.75 * armWave, isSpiral * smoothstep(0.1, 0.45, r));
        float edgeFade = 1.0 - smoothstep(0.65, 1.0, r);
        float lum = (bulge * 1.3 + disk * 0.75) * edgeFade;

        vec3 coreCol = vec3(1.0, 0.93, 0.78);
        vec3 col = mix(vColor, coreCol, clamp(bulge * 1.2, 0.0, 1.0)) * lum;
        col = col / (vec3(1.0) + col * 0.5);
        gl_FragColor = vec4(col, clamp(lum * uOpacity, 0.0, 0.95));
      }
    `})}function xt(z){const{seedOffset:e=0,hubblePaletteMix:o=.35,opacity:a=.88,isInnerCore:i=!1}=z;return new Pe({transparent:!0,depthWrite:!1,side:De,blending:lt,uniforms:{uTime:{value:0},uSeed:{value:e},uHubbleMix:{value:o},uOpacity:{value:a},uInnerCore:{value:i?1:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vViewDir;
      varying vec3 vNormalView;

      void main() {
        vUv = uv;
        vLocalPos = position;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      ${Ie}
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vViewDir;
      varying vec3 vNormalView;
      uniform float uTime;
      uniform float uSeed;
      uniform float uHubbleMix;
      uniform float uOpacity;
      uniform float uInnerCore;

      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float r2d = length(centered);
        // Smooth radial falloff to strict 0 before quad perimeter -> zero polygon edges!
        float radialMask = pow(clamp(1.0 - r2d, 0.0, 1.0), 1.85);
        if (radialMask <= 0.002) discard;

        vec3 sampleCoord = vLocalPos * 0.14 + vec3(uSeed * 3.7, uSeed * 1.9, uTime * 0.012);
        // Fast streamlined turbulent gas filaments (Orion / Carina H-II shock structure)
        vec3 warp = vec3(
          fbm3(sampleCoord * 1.15 + vec3(1.2, 4.5, 2.1)),
          fbm3(sampleCoord * 1.15 + vec3(6.8, 2.3, 8.4)),
          0.5
        );
        float gas = fbm4(sampleCoord * 1.6 + (warp - 0.5) * 2.2);
        float ridges = ridgedFbm3(sampleCoord * 2.1 + (warp - 0.5) * 1.7);
        float dust = fbm3(sampleCoord * 2.6 - warp * 1.3 + vec3(11.0));

        // Central stellar-wind cavity (Trapezium-like blown bubble) + bright ionization wall
        float cavity = smoothstep(0.06, 0.44, r2d + (gas - 0.5) * 0.26);
        float ionWall = exp(-pow((r2d - 0.34 + (ridges - 0.5) * 0.22) * 3.8, 2.0));

        // Natural Broadband (H-alpha crimson-rose + O-III cyan-teal + reflection blue)
        vec3 hAlphaNat = vec3(0.88, 0.16, 0.30);
        vec3 oIII_Nat  = vec3(0.10, 0.68, 0.86);
        vec3 reflBlue  = vec3(0.22, 0.44, 0.95);

        // Hubble SHO Narrowband (S-II ruby-gold, H-alpha warm gold-emerald, O-III deep sapphire-cyan)
        vec3 sII_Sho   = vec3(0.95, 0.46, 0.14);
        vec3 hAlphaSho = vec3(0.86, 0.66, 0.24);
        vec3 oIII_Sho  = vec3(0.08, 0.62, 0.88);

        vec3 colOuter = mix(hAlphaNat, sII_Sho, uHubbleMix);
        vec3 colMid   = mix(reflBlue, hAlphaSho, uHubbleMix);
        vec3 colInner = mix(oIII_Nat, oIII_Sho, uHubbleMix);

        float o3Weight = clamp(ionWall * 0.9 + (1.0 - r2d) * 0.55 + uInnerCore * 0.35, 0.0, 1.0);
        vec3 emission = mix(colOuter, colMid, clamp(ridges, 0.0, 1.0));
        emission = mix(emission, colInner, o3Weight);

        // Bright ionization shock ridges without whiteout
        float shockGlow = pow(clamp(ridges, 0.0, 1.0), 2.4) * 1.35 + ionWall * 0.75;
        vec3 hdr = emission * (0.42 + gas * 1.15 + shockGlow) * mix(0.62, 1.0, cavity);

        // Dark foreground Bok-globule dust lanes absorbing background emission!
        float dustLane = smoothstep(0.54, 0.82, dust) * smoothstep(0.15, 0.75, r2d);
        vec3 dustTint = vec3(0.035, 0.022, 0.028);
        vec3 toneMapped = acesToneMap(hdr * 1.15);
        vec3 finalRgb = mix(toneMapped, dustTint, dustLane * 0.84);

        float density = clamp((gas * 0.72 + ridges * 0.52 + dustLane * 0.45) * radialMask, 0.0, 1.0);
        float alpha = clamp(density * uOpacity, 0.0, 0.88);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(finalRgb, alpha);
      }
    `})}function ga(z){const{seed:e=1,hubblePaletteMix:o=.45,opacity:a=.96}=z;return new Pe({transparent:!0,depthWrite:!1,side:De,blending:lt,uniforms:{uTime:{value:0},uSeed:{value:e},uHubbleMix:{value:o},uOpacity:{value:a}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vLocalPos;

      void main() {
        vUv = uv;
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec2 vUv;
      varying vec3 vLocalPos;
      uniform float uTime;
      uniform float uSeed;
      uniform float uHubbleMix;
      uniform float uOpacity;

      void main() {
        // vUv.y: 0.0 = wide dusty base, 1.0 = photo-evaporating protostellar tip
        float y = vUv.y;
        float x = (vUv.x - 0.5) * 2.0;

        vec3 p = vec3(x * 2.4, y * 4.6, uSeed * 5.3 + uTime * 0.01);
        float billow = fbm3(p * 1.45);
        float crags  = ridgedFbm3(p * 2.6 + vec3(billow * 1.2));

        // Tapering trunk width with organic FBM billowing fingers near top
        float halfWidth = mix(0.62, 0.20, pow(y, 0.82)) + (billow - 0.5) * 0.38;
        // Rounded protostellar head cap around y ~ 0.84, fading to wispy evaporating streamers above
        float capDist = length(vec2(x / max(0.12, halfWidth), max(0.0, (y - 0.82) / 0.16)));
        float bodyField = 1.0 - smoothstep(0.58, 1.02, max(abs(x) / max(0.12, halfWidth), capDist - 0.12));
        // Soft base fade so bottom never shows a flat horizontal cut
        float baseFade = smoothstep(0.0, 0.22, y);
        float silhouette = clamp(bodyField * baseFade * (0.65 + 0.65 * billow), 0.0, 1.0);

        // Outer UV-ionized photo-evaporative halo & crisp rim lighting from OB stars above (+Y)
        float outerHalo = (1.0 - smoothstep(0.75, 1.42, max(abs(x) / max(0.14, halfWidth), capDist - 0.05))) * baseFade;
        float rimBand = clamp(outerHalo - silhouette * 0.82, 0.0, 1.0);
        float topIllum = smoothstep(0.32, 0.92, y + (crags - 0.5) * 0.25);

        // Cold opaque dark dust core vs warm infrared dust folds vs bright ionized rim
        vec3 darkCore = vec3(0.032, 0.020, 0.024);
        vec3 warmFold = mix(vec3(0.34, 0.13, 0.07), vec3(0.42, 0.20, 0.06), uHubbleMix);
        vec3 rimGold  = mix(vec3(0.95, 0.42, 0.24), vec3(1.0, 0.72, 0.26), uHubbleMix);
        vec3 rimCyan  = vec3(0.14, 0.78, 0.96);

        vec3 interior = mix(darkCore, warmFold, clamp(crags * 0.65 * (0.35 + 0.65 * topIllum), 0.0, 0.85));
        vec3 rimHdr = rimGold * (rimBand * (1.6 + 1.8 * topIllum)) + rimCyan * (outerHalo * 0.45 * topIllum);

        // Embedded nascent protostar IR glint right inside the pillar tip
        float tipDist = length(vec2(x * 2.8, (y - 0.80) * 5.5));
        vec3 irStar = vec3(1.0, 0.82, 0.52) * exp(-tipDist * tipDist * 9.0) * 1.4;

        vec3 rgb = acesToneMap(interior + rimHdr + irStar);
        float edgeFadeX = 1.0 - smoothstep(0.68, 0.98, abs(x));
        float edgeFadeY = 1.0 - smoothstep(0.84, 0.99, y);
        float alpha = clamp((silhouette * 0.94 + outerHalo * 0.36 * topIllum) * edgeFadeX * edgeFadeY * uOpacity, 0.0, 0.96);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(rgb, alpha);
      }
    `})}function mo(z){const{arms:e=2,opacity:o=.94,morphology:a="spiral"}=z,i=a==="barred_spiral"?1:a==="elliptical"?2:a==="irregular"?3:0;return new Pe({transparent:!0,depthWrite:!1,side:De,blending:lt,uniforms:{uArms:{value:e},uOpacity:{value:o},uTime:{value:0},uMorphology:{value:i}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec2 vUv;
      uniform float uArms;
      uniform float uOpacity;
      uniform float uTime;
      uniform float uMorphology;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        float theta = atan(p.y, p.x);
        vec3 nCoord = vec3(p * 4.5, uTime * 0.01);
        vec3 mapped = vec3(0.0);
        float alpha = 0.0;

        if (uMorphology < 0.5) {
          // --- 0. GRAND-DESIGN SPIRAL GALAXY ---
          float logR = log(max(0.035, r));
          float spiralPhase = uArms * theta - 4.8 * logR;
          float arm = pow(0.5 + 0.5 * cos(spiralPhase), 2.2);
          float spur = pow(0.5 + 0.5 * cos(spiralPhase * 2.0 + 1.1), 3.5) * 0.45;
          // Orion-Cygnus Spur bridge around Earth's galactic location (~26,000 ly = 0.495 R_gal, theta ~ 1.22)
          vec2 orionLocal = p - vec2(0.495 * cos(1.22), 0.495 * sin(1.22));
          float orionSpur = exp(-dot(orionLocal, orionLocal) * 32.0) * 0.65;

          float turb = fbm3(nCoord + vec3(cos(spiralPhase) * 0.4, sin(spiralPhase) * 0.4, 0.0));
          float dustNoise = ridgedFbm3(nCoord * 1.9 + vec3(3.1));

          float bulge = exp(-pow(r / 0.19, 1.35)) * 2.4 + exp(-r * r * 140.0) * 2.2;
          float discEnv = exp(-r * 3.1) * (1.0 - smoothstep(0.76, 1.0, r));
          float armDensity = discEnv * (0.28 + 1.25 * (arm + spur + orionSpur) * (0.55 + 0.75 * turb));

          float dustPhase = pow(0.5 + 0.5 * cos(spiralPhase + 0.58), 5.0);
          float dustLane = dustPhase * dustNoise * smoothstep(0.08, 0.24, r) * (1.0 - smoothstep(0.68, 0.95, r));
          float hiiKnots = (pow(arm, 4.0) + orionSpur * 0.55) * smoothstep(0.58, 0.85, turb) * smoothstep(0.14, 0.35, r) * discEnv;

          vec3 bulgeCol = vec3(1.0, 0.86, 0.64);
          vec3 armCol   = vec3(0.48, 0.70, 1.0);
          vec3 hiiCol   = vec3(0.96, 0.24, 0.48);
          vec3 dustCol  = vec3(0.035, 0.022, 0.026);

          vec3 hdr = bulgeCol * bulge + armCol * armDensity * 1.35 + hiiCol * hiiKnots * 2.6;
          mapped = acesToneMap(hdr);
          mapped = mix(mapped, dustCol, clamp(dustLane * 1.35, 0.0, 0.88));
          alpha = clamp((bulge * 0.55 + armDensity * 1.15 + dustLane * 0.55), 0.0, 0.95) * uOpacity;
        } else if (uMorphology < 1.5) {
          // --- 1. BARRED SPIRAL GALAXY (SBb) ---
          float barDist = length(vec2(p.x * 0.9, p.y * 3.2));
          float barBody = exp(-pow(barDist / 0.42, 2.0)) * smoothstep(0.48, 0.04, abs(p.y)) * 2.9;
          float barBulge = exp(-pow(r / 0.16, 1.35)) * 3.1 + exp(-r * r * 160.0) * 2.4;

          float logR = log(max(0.18, r));
          float barSpiralPhase = 2.0 * theta - 4.4 * logR + 0.75;
          float barArm = pow(0.5 + 0.5 * cos(barSpiralPhase), 2.8) * smoothstep(0.24, 0.55, r);
          vec2 orionLocal = p - vec2(0.495 * cos(1.22), 0.495 * sin(1.22));
          float orionSpur = exp(-dot(orionLocal, orionLocal) * 30.0) * 0.6;

          float turb = fbm3(nCoord * 1.1 + vec3(0.4, 0.8, 0.0));
          float dustNoise = ridgedFbm3(nCoord * 2.2 + vec3(1.7));
          float discEnv = exp(-r * 2.9) * (1.0 - smoothstep(0.78, 1.0, r));
          float barArmDensity = discEnv * (0.24 + 1.35 * (barArm + orionSpur) * (0.6 + 0.7 * turb));

          // Leading-edge dust lanes along stellar bar and inner spiral arms
          float barDust = smoothstep(0.03, 0.12, abs(p.y)) * smoothstep(0.45, 0.05, abs(p.y)) * smoothstep(0.05, 0.38, abs(p.x)) * dustNoise * 0.85;
          float armDust = pow(0.5 + 0.5 * cos(barSpiralPhase + 0.62), 4.6) * dustNoise * smoothstep(0.22, 0.75, r);
          float totalDust = clamp(barDust + armDust, 0.0, 1.0);

          float hiiKnots = (pow(barArm, 3.5) + orionSpur * 0.5) * smoothstep(0.55, 0.82, turb) * smoothstep(0.25, 0.45, r) * discEnv;

          vec3 bulgeCol = vec3(1.0, 0.88, 0.66);
          vec3 barCol   = vec3(0.95, 0.82, 0.60);
          vec3 armCol   = vec3(0.44, 0.68, 1.0);
          vec3 hiiCol   = vec3(0.98, 0.22, 0.46);
          vec3 dustCol  = vec3(0.03, 0.018, 0.022);

          vec3 hdr = bulgeCol * barBulge + barCol * barBody * 1.2 + armCol * barArmDensity * 1.4 + hiiCol * hiiKnots * 2.8;
          mapped = acesToneMap(hdr);
          mapped = mix(mapped, dustCol, clamp(totalDust * 1.3, 0.0, 0.88));
          alpha = clamp((barBulge * 0.55 + barBody * 0.65 + barArmDensity * 1.1 + totalDust * 0.5), 0.0, 0.95) * uOpacity;
        } else if (uMorphology < 2.5) {
          // --- 2. GIANT ELLIPTICAL GALAXY (E3) ---
          float ellipR = length(vec2(p.x, p.y * 1.35));
          float deVauc = exp(-7.67 * (pow(max(0.001, ellipR / 0.32), 0.25) - 1.0));
          float ellipCore = exp(-pow(ellipR / 0.13, 1.2)) * 3.4;
          float ellipHalo = exp(-ellipR * 2.3) * (1.0 - smoothstep(0.80, 1.0, ellipR));

          float subtleGranulation = fbm3(vec3(p * 2.5, uTime * 0.005)) * 0.12;

          vec3 ellipCenterCol = vec3(1.0, 0.90, 0.72);
          vec3 ellipMidCol    = vec3(0.96, 0.78, 0.54);
          vec3 ellipOuterCol  = vec3(0.85, 0.62, 0.40);
          vec3 col = mix(ellipCenterCol, ellipMidCol, smoothstep(0.05, 0.45, ellipR));
          col = mix(col, ellipOuterCol, smoothstep(0.45, 0.85, ellipR));

          vec3 hdr = col * (deVauc * 1.85 + ellipCore + ellipHalo * 0.9 + subtleGranulation);
          mapped = acesToneMap(hdr);
          alpha = clamp((deVauc * 1.45 + ellipCore * 0.75 + ellipHalo * 0.85), 0.0, 0.95) * uOpacity;
        } else {
          // --- 3. CLUMPY IRREGULAR / STARBURST GALAXY (Irr / LMC) ---
          vec2 irrP = p - vec2(0.12, -0.09);
          float irrR = length(irrP);
          float irrTurb = fbm3(vec3(p * 3.6, uTime * 0.012));
          float irrTurb2 = fbm3(vec3((p + 1.4) * 5.4, uTime * 0.018));
          float dustNoise = ridgedFbm3(vec3(p * 3.2, 0.5));

          float irrCore = exp(-pow(irrR / 0.24, 1.4)) * 2.4;
          float discEnv = exp(-length(p) * 2.2) * (1.0 - smoothstep(0.74, 1.0, length(p)));
          float irrClumps = pow(irrTurb, 2.2) * discEnv * 3.8;
          float hiiStarburst = pow(irrTurb2, 3.2) * smoothstep(0.42, 0.82, irrTurb) * discEnv * 4.2;

          // Asymmetric chaotic dust ribbons
          float irrDust = dustNoise * smoothstep(0.35, 0.75, irrTurb) * smoothstep(0.1, 0.6, length(p));

          vec3 coreCol = vec3(1.0, 0.85, 0.66);
          vec3 clumpCol = vec3(0.45, 0.74, 1.0);
          vec3 hiiCol = vec3(0.98, 0.20, 0.52);
          vec3 dustCol = vec3(0.03, 0.02, 0.025);

          vec3 hdr = coreCol * irrCore + clumpCol * irrClumps * 1.35 + hiiCol * hiiStarburst * 2.5;
          mapped = acesToneMap(hdr);
          mapped = mix(mapped, dustCol, clamp(irrDust * 1.1, 0.0, 0.84));
          alpha = clamp((irrCore * 0.65 + irrClumps * 1.1 + hiiStarburst * 0.85 + irrDust * 0.4), 0.0, 0.95) * uOpacity;
        }

        alpha *= 1.0 - smoothstep(0.82, 1.0, r);
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(mapped, alpha);
      }
    `})}function jt(z=.55){return new Pe({transparent:!0,depthWrite:!1,side:De,blending:ce,uniforms:{uOpacity:{value:z},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec2 vUv;
      varying vec3 vPos;
      uniform float uOpacity;
      uniform float uTime;

      void main() {
        // Transverse cross-section fade: 0 at ribbon edges, 1 along central gravitational spine
        float crossProfile = pow(sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265), 2.2);
        float endFade = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
        float n = fbm4(vPos * 0.35 + vec3(0.0, 0.0, uTime * 0.02));
        float density = crossProfile * pow(endFade, 0.55) * (0.45 + 0.85 * n);

        // Warm golden cluster nodes at ends -> cool cobalt-violet WHIM baryon bridge in voids
        float nodeProximity = 1.0 - endFade;
        vec3 whimCol = mix(vec3(0.28, 0.46, 0.92), vec3(0.98, 0.78, 0.42), pow(nodeProximity, 1.6));
        vec3 col = acesToneMap(whimCol * density * 1.35);
        float alpha = clamp(density * uOpacity, 0.0, 0.75);
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function ba(z=.82){return new Pe({transparent:!0,depthWrite:!1,side:Ia,uniforms:{uOpacity:{value:z},uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vDir;
      uniform float uOpacity;
      uniform float uTime;

      void main() {
        // Acoustic baryon-photon oscillation peaks (1 deg scale speckles + Sachs-Wolfe quadrupole)
        float largeScale = fbm3(vDir * 2.6);
        float acousticPeak = fbm4(vDir * 14.5 + vec3(largeScale * 0.8));
        float fineScale = noise3D(vDir * 36.0) * 0.22;
        float dt = clamp(0.48 * acousticPeak + 0.34 * largeScale + fineScale, 0.0, 1.0);

        // Authentic Planck Collaboration microkelvin temperature colormap
        vec3 coldDeep = vec3(0.02, 0.08, 0.34);
        vec3 coldCyan = vec3(0.08, 0.48, 0.78);
        vec3 neutral  = vec3(0.88, 0.89, 0.76);
        vec3 warmGold = vec3(0.94, 0.54, 0.14);
        vec3 hotRed   = vec3(0.62, 0.08, 0.05);

        vec3 col;
        if (dt < 0.35) {
          col = mix(coldDeep, coldCyan, dt / 0.35);
        } else if (dt < 0.52) {
          col = mix(coldCyan, neutral, (dt - 0.35) / 0.17);
        } else if (dt < 0.72) {
          col = mix(neutral, warmGold, (dt - 0.52) / 0.20);
        } else {
          col = mix(warmGold, hotRed, (dt - 0.72) / 0.28);
        }

        gl_FragColor = vec4(col * 0.88, uOpacity);
      }
    `})}function fo(){return new Pe({transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uOpacity:{value:1},uAlphaRatio:{value:1}},vertexShader:`
      varying vec3 vNormalObj;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vNormalObj = normalize(position);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vNormalObj;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uAlphaRatio;

      void main() {
        float mu = clamp(dot(vNormalView, vViewDir), 0.0, 1.0);
        // Eddington solar limb darkening law I(mu) = 0.4 + 0.6*mu
        float limb = pow(mu, 0.52);

        vec3 p = vNormalObj * 9.5 + vec3(uTime * 0.08, -uTime * 0.05, uTime * 0.06);
        float gran = fbm5(p * 2.2);
        float superGran = ridgedFbm4(vNormalObj * 5.0 + vec3(uTime * 0.04));
        float spotField = fbm4(vNormalObj * 3.8 + vec3(2.4));
        float sunspot = smoothstep(0.73, 0.81, spotField) * smoothstep(0.55, 0.15, abs(vNormalObj.y));

        vec3 coreWhite = vec3(1.0, 0.97, 0.88);
        vec3 midGold   = vec3(1.0, 0.72, 0.22);
        vec3 limbAmber = vec3(0.88, 0.32, 0.06);
        vec3 umbra     = vec3(0.18, 0.05, 0.01);

        vec3 photo = mix(limbAmber, midGold, smoothstep(0.0, 0.58, limb));
        photo = mix(photo, coreWhite, smoothstep(0.45, 1.0, limb) * (0.55 + 0.45 * gran));
        photo += vec3(0.28, 0.16, 0.04) * superGran * (1.0 - limb * 0.5);
        photo = mix(photo, umbra, sunspot * 0.85);

        float alphaBoost = clamp(uAlphaRatio, 0.55, 2.3);
        vec3 tempTint = mix(vec3(0.86, 0.94, 1.06), vec3(1.10, 0.94, 0.82), smoothstep(0.65, 1.85, alphaBoost));
        photo *= tempTint * (0.78 + 0.22 * alphaBoost);

        gl_FragColor = vec4(acesToneMap(photo * 1.45), uOpacity);
      }
    `})}let qt=null;function vo(){if(!qt){const z=new Uint8Array([128,128,128,255]),e=new ka(z,1,1,Da);e.colorSpace=Fa,e.minFilter=ta,e.magFilter=ta,e.needsUpdate=!0,qt=e}return qt}function Xt(z,e){const o=((e==null?void 0:e.sanctuaryDir)??new E(.6188,.3827,.6867)).clone().normalize(),a=((e==null?void 0:e.forestDir)??new E(-.6188,.3827,-.6867)).clone().normalize(),i=((e==null?void 0:e.anchorEast)??new E(Math.cos(42*Math.PI/180),0,-Math.sin(42*Math.PI/180))).clone().normalize(),r=((e==null?void 0:e.anchorSouth)??new E().crossVectors(i,o)).clone().normalize(),n=vo();return new Pe({transparent:!0,depthWrite:!0,uniforms:{uSunDir:{value:z.clone().normalize()},uTime:{value:0},uOpacity:{value:1},uUseSphereDirAttr:{value:e!=null&&e.useSphereDirAttr?1:0},uDetailScale:{value:0},uSanctuaryDir:{value:o},uForestDir:{value:a},uAnchorEast:{value:i},uAnchorSouth:{value:r},uPlanetTilesPerRad:{value:(e==null?void 0:e.planetTilesPerRad)??11926633e-1},uAnchorTileOffset:{value:new ya(0,0)},uNauvisMap:{value:n},uNauvisBlend:{value:0},uNauvisContinentalMap:{value:n},uNauvisContinentalSpan:{value:0},uNauvisRegionalMap:{value:n},uNauvisRegionalSpan:{value:0},uNauvisDetailMap:{value:n},uNauvisDetailCenter:{value:new ya(0,0)},uNauvisDetailSpan:{value:0},uForestKeepStrength:{value:1},uPolarIceStrength:{value:1},uLavaEmissiveStrength:{value:0},uSurfaceHandoffBlend:{value:0},uHazeStrength:{value:0},uHazeColor:{value:new me(8964594)},uSurfaceDaylightGain:{value:1.08}},toneMapped:!0,vertexShader:`
      ${e!=null&&e.useSphereDirAttr?"attribute vec3 aSphereDir;":""}
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vObjPos = ${e!=null&&e.useSphereDirAttr?"normalize(aSphereDir)":"normalize(position)"};
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uDetailScale;
      uniform vec3 uSanctuaryDir;
      uniform vec3 uForestDir;
      uniform vec3 uAnchorEast;
      uniform vec3 uAnchorSouth;
      uniform float uPlanetTilesPerRad;
      uniform vec2 uAnchorTileOffset;
      uniform sampler2D uNauvisMap;
      uniform float uNauvisBlend;
      uniform sampler2D uNauvisContinentalMap;
      uniform float uNauvisContinentalSpan;
      uniform sampler2D uNauvisRegionalMap;
      uniform float uNauvisRegionalSpan;
      uniform sampler2D uNauvisDetailMap;
      uniform vec2 uNauvisDetailCenter;
      uniform float uNauvisDetailSpan;
      uniform float uForestKeepStrength;
      uniform float uPolarIceStrength;
      uniform float uLavaEmissiveStrength;
      uniform float uSurfaceHandoffBlend;
      uniform float uHazeStrength;
      uniform vec3 uHazeColor;
      uniform float uSurfaceDaylightGain;

      void main() {
        vec3 p = normalize(vObjPos);
        float detailWeight = clamp(uDetailScale, 0.0, 1.0);

        vec3 warp = vec3(
          noise3D(p * 2.2 + vec3(1.7)) - 0.5,
          noise3D(p * 2.2 + vec3(8.3)) - 0.5,
          noise3D(p * 2.2 + vec3(4.9)) - 0.5
        );
        float cont = fbm3(p * 2.75 + warp * 0.95);
        float ridges = ridgedFbm3(p * 10.5 + warp * 1.3);
        float detail = fbm3(p * 24.0);

        // Anchor the primary Sanctuary continent & archipelago smoothly around uSanctuaryDir (22.5N, 42.0E)
        vec3 sDir = normalize(uSanctuaryDir);
        vec3 relP = p - sDir;
        float dSanc = length(relP);
        float continentPedestal = exp(-pow(dSanc / 0.24, 2.0)) * 0.165;
        float islandArchipelago = exp(-pow(dSanc / 0.042, 2.0)) * 0.075;

        // Multi-scale organic FBM terrain & fjord coastlines (zero radial bullseye rings or high-freq hash aliasing!)
        if (detailWeight > 0.01 && uNauvisBlend < 0.99) {
          float regionalMtn = ridgedFbm3(p * 42.0 + warp * 0.55);
          float coastalFbm = fbm3(p * 145.0) - 0.48;
          float valleyDetail = (fbm3(p * 320.0 + vec3(regionalMtn * 0.6)) - 0.50) * 0.09;
          float valleyCalm = smoothstep(0.014, 0.068, dSanc);
          cont += (coastalFbm * 0.11 + valleyDetail + (regionalMtn - 0.34) * 0.075 * valleyCalm) * detailWeight;
          ridges = mix(ridges, clamp(ridges * 0.48 + regionalMtn * 0.62, 0.0, 1.0), detailWeight * 0.72 * valleyCalm);
          detail = mix(detail, clamp(detail * 0.48 + (coastalFbm + 0.5) * 0.60, 0.0, 1.0), detailWeight * 0.78);
        }
        cont += continentPedestal + islandArchipelago;

        float seaLevel = 0.505;
        float coastFeather = mix(0.012, 0.0038, detailWeight);
        float isLand = smoothstep(seaLevel - coastFeather * 0.7, seaLevel + coastFeather, cont);
        float elev = clamp((cont - seaLevel) / (1.0 - seaLevel), 0.0, 1.0);
        float mountain = pow(ridges, 1.85) * smoothstep(0.04, 0.36, elev);

        // Seed-faithful 4-tier Nauvis orbital terrain pyramid (Equirectangular Globe -> Continental 5,243 km
        // -> Regional 1,311 km -> Live Ring 5 Detail 327.68 km) at exact 1:1 physical tiles/radian scale!
        float nauvisWeight = 0.0;
        vec3 nauvisAlbedo = vec3(0.0);
        float nauvisLand = isLand;
        if (uNauvisBlend > 0.001) {
          float lon = atan(p.x, p.z);
          float latRad = asin(clamp(p.y, -1.0, 1.0));
          vec2 nauvisUv = vec2(
            fract(lon / 6.28318530718 + 0.5),
            clamp(latRad / 3.14159265359 + 0.5, 0.001, 0.999)
          );
          vec4 baseTex = texture2D(uNauvisMap, nauvisUv);
          vec3 pyramidCol = pow(max(baseTex.rgb, vec3(0.0)), vec3(2.2));
          float pyramidLand = baseTex.a;

          // Exact azimuthal equidistant physical tile coordinates around uSanctuaryDir aligned to (+X East, +Z South)
          float dotS = clamp(dot(p, sDir), -1.0, 1.0);
          float theta = acos(dotS);
          float tx = dot(p, uAnchorEast);
          float tz = dot(p, uAnchorSouth);
          float sinTheta = length(vec2(tx, tz));
          vec2 arcRad = sinTheta > 1e-6 ? (vec2(tx, tz) / sinTheta) * theta : vec2(0.0);
          vec2 tilePos = arcRad * uPlanetTilesPerRad + uAnchorTileOffset;

          // Tier 3: Continental 5,243 km tangent map (covers entire visible hemisphere ~ +/-0.88 rad)
          if (uNauvisContinentalSpan > 1.0 && theta < 1.05) {
            vec2 cUv = tilePos / uNauvisContinentalSpan + vec2(0.5);
            float cRad = length((cUv - vec2(0.5)) * 2.0);
            float cMask = 1.0 - smoothstep(0.68, 0.96, cRad);
            if (cMask > 0.001) {
              vec4 cTex = texture2D(uNauvisContinentalMap, clamp(cUv, vec2(0.002), vec2(0.998)));
              vec3 cLin = pow(max(cTex.rgb, vec3(0.0)), vec3(2.2));
              pyramidCol = mix(pyramidCol, cLin, cMask);
              pyramidLand = mix(pyramidLand, cTex.a, cMask);
            }
          }

          // Tier 2: Regional 1,311 km tangent map (smoothly bridges Ring 5 to Continental)
          if (uNauvisRegionalSpan > 1.0 && theta < 0.30) {
            vec2 rUv = tilePos / uNauvisRegionalSpan + vec2(0.5);
            float rRad = length((rUv - vec2(0.5)) * 2.0);
            float rMask = 1.0 - smoothstep(0.68, 0.96, rRad);
            if (rMask > 0.001) {
              vec4 rTex = texture2D(uNauvisRegionalMap, clamp(rUv, vec2(0.002), vec2(0.998)));
              vec3 rLin = pow(max(rTex.rgb, vec3(0.0)), vec3(2.2));
              pyramidCol = mix(pyramidCol, rLin, rMask);
              pyramidLand = mix(pyramidLand, rTex.a, rMask);
            }
          }

          // Tier 1: Live Clipmap Ring 5 (327.68 km, exact 1:1 pixels + live factory footprint!)
          if (uNauvisDetailSpan > 1.0 && theta < 0.14) {
            vec2 dUv = (tilePos - uNauvisDetailCenter) / uNauvisDetailSpan + vec2(0.5);
            float dRad = length((dUv - vec2(0.5)) * 2.0);
            float dMask = 1.0 - smoothstep(0.66, 0.96, dRad);
            if (dMask > 0.001) {
              vec4 dTex = texture2D(uNauvisDetailMap, clamp(dUv, vec2(0.002), vec2(0.998)));
              // Ring 5 DataTexture uses SRGBColorSpace (GPU already decodes linear); alpha=0 means unbaked border
              float validDetail = dMask * clamp(dTex.a, 0.0, 1.0);
              if (validDetail > 0.001) {
                float dIsWater = step(dTex.g * 1.12, dTex.b) * step(dTex.r * 1.65, dTex.b);
                pyramidCol = mix(pyramidCol, dTex.rgb, validDetail);
                pyramidLand = mix(pyramidLand, 1.0 - dIsWater, validDetail);
              }
            }
          }

          // Keep pyramid colors 100% faithful across Detail/Regional/Continental tiers; subtle grain only at far limb
          float farOrbitGrain = 1.0 + (0.04 * (detail - 0.5)) * smoothstep(0.35, 0.85, theta) * (1.0 - clamp(uSurfaceHandoffBlend, 0.0, 1.0));
          nauvisAlbedo = pyramidCol * farOrbitGrain;
          nauvisLand = pyramidLand;

          // Preserve Forest World Sanctuary continent on Nauvis's far hemisphere (22.5N, 138W) only
          float dForest = length(p - normalize(uForestDir));
          float forestKeep = (1.0 - smoothstep(0.18, 0.42, dForest)) * clamp(uForestKeepStrength, 0.0, 1.0);
          nauvisWeight = clamp(uNauvisBlend, 0.0, 1.0) * (1.0 - forestKeep);
          isLand = mix(isLand, nauvisLand, nauvisWeight);
        }

        // Single-pass hardware derivatives compute crisp terrain normal shading without screen-space sparkle
        float reliefVal = mix(cont + mountain * 0.28, nauvisLand * 0.36 + detail * 0.06, nauvisWeight);
        vec3 dPosX = dFdx(vWorldPos);
        vec3 dPosY = dFdy(vWorldPos);
        vec3 gradSurf = vec3(dFdx(reliefVal), dFdy(reliefVal), 0.0);
        float handoffBlend = clamp(uSurfaceHandoffBlend, 0.0, 1.0);
        float bumpStrength = mix(10.0, 15.0, detailWeight) * isLand * (1.0 - nauvisWeight * (0.55 + 0.38 * handoffBlend));
        vec3 baseN = normalize(vWorldNormal);
        vec3 tangPerturb = normalize(dPosX + vec3(1e-6)) * (-gradSurf.x * bumpStrength)
                         + normalize(dPosY + vec3(1e-6)) * (-gradSurf.y * bumpStrength);
        vec3 N = normalize(baseN + clamp(tangPerturb, -0.35, 0.35));
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);

        float lat = abs(p.y);
        float polarIce = smoothstep(mix(0.76, 0.90, nauvisWeight) - detail * 0.06, mix(0.86, 0.96, nauvisWeight), lat + mountain * 0.14 * (1.0 - nauvisWeight * 0.6)) * clamp(uPolarIceStrength, 0.0, 1.0) * (1.0 - handoffBlend * 0.85);

        // Bathymetric ocean colors (deep sapphire ocean -> turquoise coral reefs)
        float shelf = smoothstep(seaLevel - 0.085, seaLevel, cont);
        vec3 abyssalOcean = vec3(0.012, 0.055, 0.16);
        vec3 shallowReef  = vec3(0.04, 0.38, 0.52);
        vec3 beachSand    = vec3(0.76, 0.70, 0.54);
        vec3 oceanAlbedo  = mix(abyssalOcean, shallowReef, pow(shelf, 2.0));

        // Lush Sanctuary rainforest + alpine granite peaks + high-elevation snowcaps
        float aridity = smoothstep(0.18, 0.40, lat) * (1.0 - smoothstep(0.40, 0.64, lat)) * smoothstep(0.42, 0.72, detail);
        aridity *= smoothstep(0.03, 0.16, dSanc);

        vec3 lushForest  = vec3(0.068, 0.31, 0.105);
        vec3 brightCanopy = vec3(0.145, 0.44, 0.165);
        vec3 gladeMeadow  = vec3(0.22, 0.54, 0.21);
        vec3 desertSand  = vec3(0.62, 0.50, 0.34);
        vec3 alpineRock  = vec3(0.28, 0.30, 0.33);
        vec3 snowCap     = vec3(0.92, 0.96, 1.0);

        vec3 landAlbedo = mix(lushForest, brightCanopy, smoothstep(0.30, 0.74, detail));
        landAlbedo = mix(landAlbedo, desertSand, aridity * 0.78);
        float rockMask = smoothstep(0.28, 0.58, mountain + elev * 0.36) * smoothstep(0.018, 0.065, dSanc);
        landAlbedo = mix(landAlbedo, alpineRock, rockMask);
        landAlbedo = mix(landAlbedo, snowCap, smoothstep(0.56, 0.80, mountain + elev * 0.30) * smoothstep(0.025, 0.075, dSanc));
        // Coherent sunlit emerald valley & central glade clearing hint around uSanctuaryDir
        float valleyGreen = (1.0 - smoothstep(0.012, 0.055, dSanc)) * detailWeight;
        float centerClearing = (1.0 - smoothstep(0.002, 0.011, dSanc)) * detailWeight;
        landAlbedo = mix(landAlbedo, brightCanopy, valleyGreen * 0.45);
        landAlbedo = mix(landAlbedo, gladeMeadow, centerClearing * 0.65);

        // Slim sandy coral shoreline strictly along coast threshold
        float beachMask = (1.0 - smoothstep(0.0, 0.015, elev)) * isLand * detailWeight;
        landAlbedo = mix(landAlbedo, beachSand, beachMask * 0.65);

        vec3 albedo = mix(oceanAlbedo, landAlbedo, isLand);
        if (nauvisWeight > 0.001) {
          albedo = mix(albedo, nauvisAlbedo, nauvisWeight);
        }
        albedo = mix(albedo, snowCap, polarIce);

        // Solar illumination + warm sunset terminator scattering + Fresnel ocean sun-glint
        float ndl = dot(N, L);
        float dayFactor = smoothstep(-0.08, 0.12, ndl);
        float diffuse = max(0.0, ndl);
        float twilight = exp(-pow((ndl + 0.01) * 9.5, 2.0)) * 0.32;

        vec3 H = normalize(L + V);
        float fresnel = 0.03 + 0.97 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
        float spec = pow(max(0.0, dot(N, H)), 96.0) * (1.0 - isLand) * (1.0 - polarIce) * dayFactor;
        vec3 glint = vec3(1.0, 0.90, 0.72) * spec * (0.55 + 0.75 * fresnel) * (1.0 - handoffBlend * 0.75);

        float nightMask = smoothstep(0.02, -0.18, ndl) * isLand * (1.0 - polarIce);
        float coastal = (1.0 - smoothstep(0.0, 0.16, elev));
        float cityClusters = pow(smoothstep(0.60, 0.82, detail), 2.5) * mix(coastal, 0.65, nauvisWeight);
        vec3 nightLights = vec3(1.0, 0.72, 0.32) * cityClusters * nightMask * 0.48 * clamp(uForestKeepStrength, 0.0, 1.0) * (1.0 - handoffBlend);

        // Volcanic molten lava emissive radiance (Vulcanus glowing calderas visible even on night side)
        float lavaMask = clamp(uLavaEmissiveStrength, 0.0, 1.0) * (1.0 - isLand) * smoothstep(0.22, 0.65, albedo.r);
        vec3 lavaEmissive = albedo * lavaMask * (1.35 + 0.30 * (1.0 - dayFactor));

        // Linear daylight radiance calibrated for Three.js single-pass tonemapping & sRGB encoding
        vec3 ambientNight = albedo * mix(0.03, 0.14, detailWeight);
        vec3 sunsetTint = vec3(0.92, 0.36, 0.14) * twilight * albedo * 1.15 * (1.0 - handoffBlend * 0.8);
        vec3 orbitalLit = albedo * (diffuse * 1.24 + 0.06 * dayFactor) + sunsetTint + glint + nightLights + lavaEmissive + ambientNight;

        // Near-surface daylight calibration matches CapytorioPlanetarySurfaceLayer's MeshStandardMaterial
        // (same linear albedo, daylight exposure, and Rayleigh atmospheric aerial haze) for an invisible seam!
        float surfaceNdl = mix(0.84, 1.04, clamp(dot(baseN, normalize(sDir * 0.75 + L * 0.25)), 0.0, 1.0));
        vec3 surfaceLit = albedo * (uSurfaceDaylightGain * surfaceNdl) + lavaEmissive * 0.45;
        float matchWeight = handoffBlend * nauvisWeight;
        vec3 lit = mix(orbitalLit, surfaceLit, matchWeight);

        // Apply matching Rayleigh daylight aerial haze during atmospheric crossfade (linear-space mix)
        float hazeAmt = clamp(uHazeStrength * matchWeight, 0.0, 0.72);
        lit = mix(lit, uHazeColor, hazeAmt);

        gl_FragColor = vec4(max(lit, vec3(0.0)), uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Ma(z,e){const o=((e==null?void 0:e.sanctuaryDir)??new E(.6188,.3827,.6867)).clone().normalize();return new Pe({transparent:!0,depthWrite:!1,side:e!=null&&e.doubleSide?De:ao,uniforms:{uSunDir:{value:z.clone().normalize()},uTime:{value:0},uOpacity:{value:.88},uUseSphereDirAttr:{value:e!=null&&e.useSphereDirAttr?1:0},uDetailScale:{value:0},uCloudClear:{value:0},uSanctuaryDir:{value:o},uCloudTint:{value:new me(1,.99,.97)}},vertexShader:`
      ${e!=null&&e.useSphereDirAttr?"attribute vec3 aSphereDir;":""}
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;

      void main() {
        vObjPos = ${e!=null&&e.useSphereDirAttr?"normalize(aSphereDir)":"normalize(position)"};
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uDetailScale;
      uniform float uCloudClear;
      uniform vec3 uSanctuaryDir;
      uniform vec3 uCloudTint;

      void main() {
        vec3 dir = normalize(vObjPos);
        vec3 p = dir * 3.4 + vec3(uTime * 0.008, 0.0, -uTime * 0.006);
        // Coriolis zonal trade-wind swirl
        p.x += sin(dir.y * 7.0) * 0.45;
        vec3 warp = vec3(fbm3(p * 1.3), fbm3(p * 1.3 + vec3(5.2)), fbm3(p * 1.3 + vec3(9.1)));
        float n = fbm3(p * 1.85 + (warp - 0.5) * 1.6);

        if (uDetailScale > 0.02) {
          float fineCumulus = noise3D(dir * 48.0 + vec3(uTime * 0.02, 0.0, -uTime * 0.015));
          float billow = noise3D(dir * 16.0 - vec3(uTime * 0.01, 0.0, uTime * 0.012));
          n = mix(
            n,
            clamp(n * 0.45 + billow * 0.35 + fineCumulus * 0.34, 0.0, 1.0),
            clamp(uDetailScale, 0.0, 1.0) * 0.72
          );
        }

        // Smoothly open a sunlit atmospheric descent window over the landing hemisphere
        float dSanc = length(dir - normalize(uSanctuaryDir));
        float approachRing = smoothstep(0.012, 0.048, dSanc) * (1.0 - smoothstep(0.11, 0.24, dSanc));
        n = clamp(n + approachRing * clamp(uDetailScale, 0.0, 1.0) * 0.24, 0.0, 1.0);
        float clearWindow = mix(1.0, smoothstep(0.008, 0.036, dSanc), clamp(uCloudClear, 0.0, 1.0));

        float cloud = smoothstep(0.40, 0.66, n) * clearWindow;
        if (cloud < 0.01) discard;

        float ndl = dot(normalize(vWorldNormal), normalize(uSunDir));
        float day = smoothstep(-0.14, 0.22, ndl);
        float sunset = exp(-pow((ndl + 0.02) * 7.5, 2.0));

        vec3 dayWhite = uCloudTint;
        vec3 duskCoral = mix(vec3(0.98, 0.56, 0.32), uCloudTint, 0.35);
        vec3 nightCloud = uCloudTint * vec3(0.025, 0.04, 0.065);

        vec3 col = mix(nightCloud, dayWhite * (0.48 + 0.62 * max(0.0, ndl)), day);
        col += duskCoral * sunset * 0.35;
        gl_FragColor = vec4(acesToneMap(col), cloud * uOpacity);
      }
    `})}function wa(z){const{sunDir:e,rayleighColor:o=new me(.18,.54,1),intensity:a=1.35}=z;return new Pe({transparent:!0,depthWrite:!1,side:Ia,blending:ce,uniforms:{uSunDir:{value:e.clone().normalize()},uRayleigh:{value:o},uIntensity:{value:a},uOpacity:{value:1}},vertexShader:`
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      uniform vec3 uSunDir;
      uniform vec3 uRayleigh;
      uniform float uIntensity;
      uniform float uOpacity;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);

        // BackSide normal faces outward from sphere center; grazing limb is where dot(N, -V) -> 0
        float viewGrazing = clamp(1.0 - abs(dot(N, V)), 0.0, 1.0);
        float limbOpticalDepth = pow(viewGrazing, 2.8) * smoothstep(0.0, 0.42, viewGrazing);

        float sunAngle = dot(N, L);
        float dayScatter = smoothstep(-0.28, 0.45, sunAngle);
        float terminatorGlow = exp(-pow((sunAngle + 0.06) * 5.2, 2.0));
        // Forward Mie scattering when looking near the Sun behind the planet limb
        float cosTheta = clamp(dot(-V, L), 0.0, 1.0);
        float mieForward = pow(cosTheta, 6.0) * 0.55;

        vec3 sunsetAmber = vec3(1.0, 0.38, 0.12);
        vec3 scatterCol = mix(uRayleigh, sunsetAmber, clamp(terminatorGlow * 0.72, 0.0, 0.85));
        vec3 hdr = scatterCol * limbOpticalDepth * (dayScatter + terminatorGlow * 0.55 + mieForward) * uIntensity;
        vec3 mapped = acesToneMap(hdr);
        float alpha = clamp(length(mapped) * uOpacity, 0.0, 0.95);
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(mapped, alpha);
      }
    `})}function Yt(z){const{sunDir:e,baseColorHex:o=9141876,highlandColorHex:a=13358561}=z;return new Pe({transparent:!0,depthWrite:!0,uniforms:{uSunDir:{value:e.clone().normalize()},uBaseCol:{value:new me(o)},uHighCol:{value:new me(a)},uOpacity:{value:1}},vertexShader:`
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;

      void main() {
        vObjPos = normalize(position);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;
      uniform vec3 uSunDir;
      uniform vec3 uBaseCol;
      uniform vec3 uHighCol;
      uniform float uOpacity;

      float craterHeight(vec3 p) {
        float maria = fbm4(p * 2.2);
        float r1 = ridgedFbm4(p * 7.5);
        float r2 = ridgedFbm4(p * 18.0) * 0.45;
        return maria * 0.55 + r1 * 0.32 + r2 * 0.18;
      }

      void main() {
        vec3 p = vObjPos;
        float h = craterHeight(p);
        float eps = 0.01;
        float dx = craterHeight(p + vec3(eps, 0.0, 0.0)) - h;
        float dy = craterHeight(p + vec3(0.0, eps, 0.0)) - h;
        vec3 N = normalize(vWorldNormal + vec3(dx, dy, 0.0) * 6.5);
        vec3 L = normalize(uSunDir);

        // Lommel-Seeliger lunar regolith reflectance (authentic crisp opposition & terminator!)
        float ndl = max(0.0, dot(N, L));
        vec3 albedo = mix(uBaseCol * 0.52, uHighCol, smoothstep(0.38, 0.72, h));
        // Bright ray-crater ejecta streaks
        float rays = pow(clamp(ridgedFbm4(p * 14.0), 0.0, 1.0), 4.0);
        albedo += vec3(0.18) * rays;

        vec3 lit = albedo * (ndl * 1.42 + 0.012);
        gl_FragColor = vec4(acesToneMap(lit), uOpacity);
      }
    `})}function yo(z){return new Pe({transparent:!0,depthWrite:!0,uniforms:{uSunDir:{value:z.clone().normalize()},uTime:{value:0},uOpacity:{value:1}},vertexShader:`
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;

      void main() {
        vObjPos = normalize(position);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vObjPos;
      varying vec3 vWorldNormal;
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform float uOpacity;

      void main() {
        vec3 p = vObjPos;
        float lat = asin(clamp(p.y, -1.0, 1.0));
        float lon = atan(p.z, p.x);

        // Kelvin-Helmholtz shear eddies along alternating zonal ammonia/hydrosulfide cloud belts
        float eddy = fbm5(vec3(p.x * 5.5 + uTime * 0.03, lat * 12.0, p.z * 5.5));
        float fineCurl = fbm4(vec3(p.x * 14.0 - eddy * 2.2, lat * 26.0, p.z * 14.0));
        float warpedLat = lat + (eddy - 0.5) * 0.16 + (fineCurl - 0.5) * 0.06;

        float band1 = sin(warpedLat * 18.0);
        float band2 = cos(warpedLat * 34.0) * 0.45;
        float beltFactor = clamp(0.5 + 0.36 * band1 + 0.22 * band2, 0.0, 1.0);

        // Great Anticyclonic Vortex at southern tropical belt (lat ~ -0.36)
        float dLon = mod(lon - 1.1 + 3.14159, 6.28318) - 3.14159;
        vec2 stormCoord = vec2(dLon * 2.4, (lat + 0.36) * 6.2);
        float stormR = length(stormCoord);
        float stormMask = 1.0 - smoothstep(0.55, 1.05, stormR);
        float stormSwirl = fbm4(vec3(stormCoord * 3.5, stormR * 4.0 - uTime * 0.12));

        vec3 ammoniaCream = vec3(0.93, 0.86, 0.74);
        vec3 ochreBelt    = vec3(0.76, 0.48, 0.28);
        vec3 deepUmber    = vec3(0.42, 0.24, 0.16);
        vec3 polarHaze    = vec3(0.38, 0.44, 0.54);
        vec3 vortexRust   = vec3(0.84, 0.31, 0.16);

        vec3 col = mix(deepUmber, ochreBelt, smoothstep(0.18, 0.52, beltFactor));
        col = mix(col, ammoniaCream, smoothstep(0.52, 0.86, beltFactor));
        col = mix(col, mix(vortexRust, ammoniaCream, stormSwirl * 0.42), stormMask * 0.92);
        col = mix(col, polarHaze, smoothstep(0.72, 0.96, abs(p.y)));

        float ndl = max(0.0, dot(normalize(vWorldNormal), normalize(uSunDir)));
        // Subtle atmospheric limb softening
        vec3 lit = col * (pow(ndl, 0.85) * 1.32 + 0.015);
        gl_FragColor = vec4(acesToneMap(lit), uOpacity);
      }
    `})}function Zt(z){const{innerRadius:e,outerRadius:o,planetRadius:a,sunDir:i}=z;return new Pe({transparent:!0,depthWrite:!1,side:De,uniforms:{uInner:{value:e},uOuter:{value:o},uPlanetR:{value:a},uSunDir:{value:i.clone().normalize()},uOpacity:{value:.92}},vertexShader:`
      uniform float uPlanetR;
      varying vec3 vLocalPos;
      varying vec3 vRelWorld;
      varying float vScaledPlanetR;

      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec3 planetCenterWorld = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vRelWorld = wp.xyz - planetCenterWorld;
        float worldScale = length(mat3(modelMatrix) * vec3(1.0, 0.0, 0.0));
        vScaledPlanetR = uPlanetR * worldScale;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vLocalPos;
      varying vec3 vRelWorld;
      varying float vScaledPlanetR;
      uniform float uInner;
      uniform float uOuter;
      uniform vec3 uSunDir;
      uniform float uOpacity;

      void main() {
        // RingGeometry lies in XY plane before rotation
        float r = length(vLocalPos.xy);
        float u = clamp((r - uInner) / max(0.001, uOuter - uInner), 0.0, 1.0);
        if (u <= 0.001 || u >= 0.999) discard;

        // Multi-frequency radial ringlets + Cassini Division (u ~ 0.61..0.67) + Encke Gap (u ~ 0.88)
        float ringlets = 0.55 + 0.45 * sin(u * 190.0) * cos(u * 73.0);
        float fineRinglets = 0.75 + 0.25 * sin(u * 520.0);
        float cRing = smoothstep(0.0, 0.16, u) * 0.35 + smoothstep(0.16, 0.22, u) * 0.65;
        float cassini = 1.0 - 0.92 * exp(-pow((u - 0.64) * 34.0, 2.0));
        float encke   = 1.0 - 0.78 * exp(-pow((u - 0.88) * 95.0, 2.0));
        float outerFade = 1.0 - smoothstep(0.94, 1.0, u);

        float opticalDepth = clamp(cRing * ringlets * fineRinglets * cassini * encke * outerFade, 0.0, 1.0);

        // Crisp cylindrical shadow cast by the gas giant body onto the anti-solar side of the rings!
        vec3 L = normalize(uSunDir);
        float alongSun = dot(vRelWorld, L);
        float perpDist = length(vRelWorld - L * alongSun);
        float inShadow = alongSun < 0.0
          ? 1.0 - smoothstep(vScaledPlanetR * 0.96, vScaledPlanetR * 1.04, perpDist)
          : 0.0;

        vec3 iceCream = vec3(0.95, 0.89, 0.78);
        vec3 dustyTan = vec3(0.74, 0.62, 0.48);
        vec3 col = mix(dustyTan, iceCream, smoothstep(0.2, 0.6, u) * ringlets);
        col *= mix(1.15, 0.035, inShadow);

        float alpha = opticalDepth * 0.86 * uOpacity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(acesToneMap(col), alpha);
      }
    `})}function xa(z){const{isHomeUniverse:e=!1,opacity:o=.88}=z;return new Pe({transparent:!0,depthWrite:!1,side:De,blending:lt,uniforms:{uIsHomeUniverse:{value:e?1:0},uOpacity:{value:o},uTime:{value:0}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      ${Ie}
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      uniform float uIsHomeUniverse;
      uniform float uOpacity;
      uniform float uTime;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        float NdotV = abs(dot(N, V));
        float fresnel = pow(1.0 - NdotV, 2.4);

        // Thin-film interference thickness modulated by quantum vacuum ripples
        vec3 p = vWorldPos * 0.12 + vec3(uTime * 0.02, -uTime * 0.015, uTime * 0.01);
        float noise = fbm3(p * 2.2);
        float filmThickness = noise * 1.8 + fresnel * 1.2;

        // Chromatic interference color cycle
        vec3 iridescentCol;
        iridescentCol.r = 0.5 + 0.5 * cos(filmThickness * 6.28318 + 0.0);
        iridescentCol.g = 0.5 + 0.5 * cos(filmThickness * 6.28318 + 2.094);
        iridescentCol.b = 0.5 + 0.5 * cos(filmThickness * 6.28318 + 4.188);

        // Core deep-vacuum interior
        vec3 deepVoid = vec3(0.04, 0.015, 0.08);
        vec3 baseCol = mix(deepVoid, iridescentCol, fresnel * 0.85 + noise * 0.25);

        // Quantum vacuum shimmer glints
        float glint = pow(noise3D(vWorldPos * 1.8 + vec3(uTime * 0.08)), 6.0) * 2.2;
        baseCol += vec3(0.7, 0.85, 1.0) * glint;

        // Home universe entrance corona
        if (uIsHomeUniverse > 0.5) {
          float pulse = 0.85 + 0.15 * sin(uTime * 2.5);
          vec3 coronaCol = vec3(1.0, 0.82, 0.45);
          float rimGlow = pow(1.0 - NdotV, 1.6) * 1.6 * pulse;
          baseCol = mix(baseCol, coronaCol, rimGlow * 0.65) + coronaCol * (rimGlow * 0.5);
        }

        float alpha = clamp((fresnel * 0.82 + noise * 0.18 + (uIsHomeUniverse > 0.5 ? 0.25 : 0.08)), 0.0, 0.95) * uOpacity;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(acesToneMap(baseCol), alpha);
      }
    `})}function go(z){const{opacity:e=.82}=z||{};return new Pe({transparent:!0,depthWrite:!1,side:De,blending:lt,uniforms:{uOpacity:{value:e},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ie}
      varying vec2 vUv;
      varying vec3 vWorldPos;
      uniform float uOpacity;
      uniform float uTime;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        // Metric expansion grid lines (guarded against zero fwidth on grazing angles/software GL)
        vec2 gridFw = max(fwidth(p * 14.0), vec2(0.0001));
        vec2 grid = abs(fract(p * 14.0 - 0.5) - 0.5) / gridFw;
        float line = 1.0 - min(min(grid.x, grid.y), 1.0);

        // Relic Baryon Acoustic Oscillation (BAO) spherical acoustic sound wave ripples
        float baoSpeed = uTime * 0.05;
        float baoWave = sin((r * 22.0 - baoSpeed * 6.28318)) * 0.5 + 0.5;
        float baoShell = pow(baoWave, 3.5) * smoothstep(0.1, 0.8, r);

        // Expanding Hubble horizon glow ring at outer rim
        float horizonRing = smoothstep(0.85, 0.98, r) * (1.0 - smoothstep(0.98, 1.0, r));

        // Central gravitational curvature well
        float centralWell = exp(-r * 4.2) * 2.5;

        vec3 gridCol    = vec3(0.25, 0.50, 0.95);
        vec3 baoCol     = vec3(0.40, 0.85, 1.0);
        vec3 horizonCol = vec3(0.70, 0.40, 1.0);
        vec3 centerCol  = vec3(1.0, 0.90, 0.65);

        vec3 col = gridCol * (line * 0.65)
                 + baoCol * (baoShell * 0.85)
                 + horizonCol * (horizonRing * 2.0)
                 + centerCol * (centralWell * 0.7);

        float alpha = clamp(line * 0.55 + baoShell * 0.45 + horizonRing * 0.85 + centralWell * 0.5, 0.0, 0.95) * uOpacity;
        alpha *= (1.0 - smoothstep(0.92, 1.0, r));
        if (alpha < 0.004) discard;

        gl_FragColor = vec4(acesToneMap(col), alpha);
      }
    `})}const Sa=12,$t=16,Pa=7.1,Kt=9,Ca=9.65,Aa=.04365,Ga=5,Ba=.032,I=new le,S=new me,rt=new me,ee=new E,Je=new E,pe=new E,Ve=new E,oe=new E,mt=new E(0,1,0),xe=new E(.82,.28,.5).normalize(),Qt=La*(Math.PI/180),St=Ra*(Math.PI/180),_e=new E(Math.cos(Qt)*Math.sin(St),Math.sin(Qt),Math.cos(Qt)*Math.cos(St)).normalize(),Jt=Ta*(Math.PI/180),Pt=Oa*(Math.PI/180),et=new E(Math.cos(Jt)*Math.sin(Pt),Math.sin(Jt),Math.cos(Jt)*Math.cos(Pt)).normalize(),aa=new E(Math.cos(St),0,-Math.sin(St)).normalize(),_a=new E().crossVectors(aa,_e).normalize(),Na=new E(Math.cos(Pt),0,-Math.sin(Pt)).normalize(),bo=new E().crossVectors(Na,et).normalize();function Wa(z,e,o){const a=new po().set(z.x,z.y,z.z,0,e.x,e.y,e.z,0,o.x,o.y,o.z,0,0,0,0,1);return new za().setFromRotationMatrix(a)}const Mo=new za,wo=Wa(aa,_e,_a),xo=Wa(Na,et,bo),ea={focusBlend:0,navActiveWeight:0};function m(z){const e=Math.sin(z*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function te(z,e,o){const a=X.clamp((o-z)/(e-z),0,1);return a*a*(3-2*a)}function Bo(z){if(z>=28)return 0;if(z<=23.4)return 13.8;const e=X.clamp((28-z)/(28-23.4),0,1);return+(13.8*Math.pow(e,1.35)).toFixed(2)}class Lo{constructor(e=!1){b(this,"rootGroup",new re);b(this,"forestGroveGroup",new re);b(this,"celestialBackdropGroup",new re);b(this,"isSoftwareGl");b(this,"layers",[]);b(this,"woodlandCapys",[]);b(this,"markerAnchors",[]);b(this,"projectedMarkerPool",[]);b(this,"activeProjectedMarkers",[]);b(this,"projectedSolarPlanetPool",[]);b(this,"activeSolarPlanets",[]);b(this,"projectedSolarOrbitPool",[]);b(this,"activeSolarOrbitLabels",[]);b(this,"solarPlanetHitMeshes",[]);b(this,"solarMapBlend01",0);b(this,"celestialBackdropMats",[]);b(this,"glowWarmTex",null);b(this,"glowCoolTex",null);b(this,"nextWarmLayerIdx",0);b(this,"elapsed",0);b(this,"lastGammaApplied",-1);b(this,"photonElectricPositions",null);b(this,"photonMagneticPositions",null);b(this,"photonElectricLine",null);b(this,"photonMagneticLine",null);b(this,"photonVectorGroup",null);b(this,"solarPlanets",[]);b(this,"solarPlanetsByCapytorioId",new Map);b(this,"solarPlanetMatsByCapytorioId",new Map);b(this,"focusedCapytorioPlanetId","nauvis");b(this,"interplanetaryFromPlanetId","nauvis");b(this,"interplanetaryToPlanetId","nauvis");b(this,"interplanetarySolarFocusT",1);b(this,"interplanetarySolarFocusActive",!1);b(this,"solarFocusContainer",null);b(this,"solarEclipticGroup",null);b(this,"capyEarthPlanet",null);b(this,"solarSunMesh",null);b(this,"solarCoronaSprite",null);b(this,"sunStarBeacon",null);b(this,"solarBeltPoints",null);b(this,"solarBeltBaseAu",null);b(this,"solarOortPoints",null);b(this,"orbitTimeScaleId","1_orbit_min");b(this,"spacePlatformInstanced",null);b(this,"spacePlatformDummyScratch",new le);b(this,"multiverseHomeBubbleMesh",null);b(this,"multiverseHomeBubbleMat",null);b(this,"atomicOrbitalsWaveHalo",null);b(this,"singleElectronHalo",null);b(this,"singlePhotonCore",null);b(this,"spiralGalaxyTiltGroup",null);b(this,"spiralGalaxySpinGroup",null);b(this,"spiralGalaxyDiscMesh",null);b(this,"spiralGalaxyBulgeHalo",null);b(this,"spiralGalaxyArmRibbons",[]);b(this,"lastGalaxyFocusBlend",0);b(this,"planetarySystemGroup",null);b(this,"planetaryMoonMesh",null);b(this,"planetaryMoonPivot",null);b(this,"planetaryMinimoonPivot",null);b(this,"planetaryRingMesh",null);b(this,"planetSurfaceAlignGroup",null);b(this,"planetGlobeContainer",null);b(this,"planetSurfaceAnchorGroup",null);b(this,"planetGlobeMesh",null);b(this,"planetGlobeMat",null);b(this,"planetCloudMesh",null);b(this,"planetCloudSphereMat",null);b(this,"planetRayleighMesh",null);b(this,"planetRayleighMat",null);b(this,"planetOrbitalGlint",null);b(this,"planetLod1Mesh",null);b(this,"planetLod2Mesh",null);b(this,"planetLod3Mesh",null);b(this,"planetLodMats",[]);b(this,"planetCloudPatchMeshes",[]);b(this,"planetCloudPatchMats",[]);b(this,"lastPlanetSurfaceFocusBlend",0);b(this,"backdropScaleApplied",1);b(this,"capytorioPlanetBundles",new Map);b(this,"nauvisPlanetTex",null);b(this,"nauvisRegionalTex",null);b(this,"nauvisRegionalSpanTiles",0);b(this,"nauvisContinentalTex",null);b(this,"nauvisContinentalSpanTiles",0);b(this,"nauvisDetailTexRef",null);b(this,"nauvisDetailCenterX",0);b(this,"nauvisDetailCenterZ",0);b(this,"nauvisDetailSpanTiles",0);b(this,"nauvisAnchorTileOffsetX",0);b(this,"nauvisAnchorTileOffsetZ",0);b(this,"nauvisPlanetAvgColorHex",null);b(this,"hasNauvisPlanetMap",!1);b(this,"atomicNuclearClusterGroup",null);b(this,"nucleonMeshes",[]);b(this,"quarkMeshes",[]);b(this,"electronMarkers",[]);b(this,"planckFoamGridGeo",null);b(this,"planckFoamBaseZ",null);b(this,"layersBuilt",!1);b(this,"groveBuilt",!1);b(this,"bigBangSpeedScale",1);b(this,"fineStructureInverse",137.036);b(this,"fineStructureRatio",1);b(this,"atomicCloudPoints",null);b(this,"singleElectronTorus",null);b(this,"solarSunMat",null);b(this,"capyEarthRingMesh",null);b(this,"capyEarthBodyMat",null);b(this,"atmosphereRayleighMat",null);b(this,"atmosphereCloudMats",[]);b(this,"ecosystemMeadowMat",null);b(this,"ecosystemRiverMat",null);b(this,"cellNucleusMesh",null);b(this,"cellNucleusMat",null);b(this,"chromatinBridgeGroup",null);b(this,"chromatinBridgeMats",[]);b(this,"galaxyMorphology","spiral");b(this,"spiralGalaxyDiscMat",null);b(this,"forestDiorama",null);b(this,"activeForestSpecimenId",ma());b(this,"celestialStarPoints",null);b(this,"celestialStarMat",null);b(this,"quantumFieldPoints",null);b(this,"quantumFieldMat",null);b(this,"pendingProceduralBiome",null);b(this,"woodlandElapsed",0);this.isSoftwareGl=e,this.rootGroup.name="SeamlessUniverseSimulatorRoot",this.rootGroup.visible=!1,this.rootGroup.matrixWorldAutoUpdate=!1,this.rootGroup.userData.ignoreCameraFade=!0,ht(this.rootGroup),this.celestialBackdropGroup.name="DeepSkyCelestialBackdrop",this.celestialBackdropGroup.visible=!1,this.celestialBackdropGroup.matrixWorldAutoUpdate=!1,this.celestialBackdropGroup.userData.ignoreCameraFade=!0,ht(this.celestialBackdropGroup),this.forestGroveGroup.name="WoodlandCapybaraForestGrove",this.forestGroveGroup.visible=!1,this.forestGroveGroup.matrixWorldAutoUpdate=!1,this.forestGroveGroup.userData.ignoreCameraFade=!0,ht(this.forestGroveGroup);for(let o=0;o<Sa;o++)this.projectedMarkerPool.push({id:"",label:"",sublabel:"",screenX:0,screenY:0,colorCss:"#38bdf8",targetLogMeters:0,isSubPixel:!1});for(let o=0;o<$t;o++)this.projectedSolarPlanetPool.push({id:"",label:"",sublabel:"",screenX:0,screenY:0,colorCss:"#38bdf8",targetLogMeters:0,isSubPixel:!1}),this.projectedSolarOrbitPool.push({id:"",label:"",auLabel:"",screenX:0,screenY:0,colorCss:"#94a3b8",isCapytorioPlanet:!1})}getActiveForestSpecimenSpec(){return Ya(this.activeForestSpecimenId)}rerollForestSpecimen(e){return this.activeForestSpecimenId=e??ma(Math.random,this.activeForestSpecimenId),this.forestDiorama&&this.forestDiorama.setActiveSpecimen(this.activeForestSpecimenId),this.getActiveForestSpecimenSpec()}setGalaxyMorphology(e){var o;if(this.galaxyMorphology=e,this.spiralGalaxyDiscMat&&((o=this.spiralGalaxyDiscMat.uniforms)!=null&&o.uMorphology)){const a=e==="barred_spiral"?1:e==="elliptical"?2:e==="irregular"?3:0;this.spiralGalaxyDiscMat.uniforms.uMorphology.value=a}}getGalaxyMorphology(){return this.galaxyMorphology}getSpiralArmNavigationState(e){const o=this.lastGalaxyFocusBlend,a=Math.cos(qe)*pt,i=-Math.sin(qe)*pt,r=this.spiralGalaxySpinGroup?this.spiralGalaxySpinGroup.rotation.y:0,n=Math.cos(r),c=Math.sin(r);return e.set(a*n+i*c,0,-a*c+i*n),this.spiralGalaxyTiltGroup&&e.applyQuaternion(this.spiralGalaxyTiltGroup.quaternion),e.lengthSq()>1e-6?e.normalize():e.set(.35,.25,-.9).normalize(),ea.focusBlend=o,ea.navActiveWeight=Math.sin(Math.PI*X.clamp(o,0,1)),ea}getSharedSunDir(){return xe}ensureWoodlandGroveBuilt(){this.groveBuilt||(this.groveBuilt=!0,this.buildWoodlandCapybaraGrove())}ensureLayersBuilt(){this.layersBuilt||(this.layersBuilt=!0,this.buildCelestialStarBackdrop(),this.buildAllScaleLayers())}warmNextPendingLayer(){for(this.layersBuilt||this.ensureLayersBuilt();this.nextWarmLayerIdx<this.layers.length;){const e=this.layers[this.nextWarmLayerIdx++];if(!e.populated)return this.populateScaleLayer(e),this.nextWarmLayerIdx<this.layers.length}return!1}createSoftRadialTexture(e,o,a="rgba(0,0,0,0)"){const i=this.isSoftwareGl?64:128,r=document.createElement("canvas");r.width=i,r.height=i;const n=r.getContext("2d");if(n){const d=i*.5,h=n.createRadialGradient(d,d,0,d,d,d);h.addColorStop(0,e),h.addColorStop(.28,o),h.addColorStop(1,a),n.fillStyle=h,n.fillRect(0,0,i,i)}const c=new oo(r);return c.colorSpace=so,c}createSinglePointGlint(e,o=9,a=.35){const i=new se,r=new Float32Array([0,0,0]);S.setHex(e);const n=new Float32Array([S.r,S.g,S.b]),c=new Float32Array([1]),d=new Float32Array([.92]);i.setAttribute("position",new L(r,3)),i.setAttribute("color",new L(n,3)),i.setAttribute("aScale",new L(c,1)),i.setAttribute("aLuminosity",new L(d,1));const h=Oe({baseSize:o,minPixelSize:2.6,maxPixelSize:22,diffractionStrength:a,opacity:.95}),s=new be(i,h);return s.frustumCulled=!1,s}createOrbitHairline(e,o,a,i=96){const r=i+1,n=new Float32Array(r*3),c=new Float32Array(r*3),d=Math.sqrt(Math.max(.1,1-o*o));for(let t=0;t<=i;t++){const u=t/i*Math.PI*2,l=Math.cos(u)-o,p=Math.sin(u)*d;n[t*3]=l,n[t*3+1]=0,n[t*3+2]=p,c[t*3]=l*e,c[t*3+1]=0,c[t*3+2]=p*e}const h=new se;h.setAttribute("position",new L(c,3));const s=new Wt(h,new Ht({color:a,transparent:!0,opacity:.34,depthWrite:!1}));return s.visible=!1,{line:s,unitCoords:n}}registerMarkerAnchor(e){this.markerAnchors.push(e)}buildCelestialStarBackdrop(){const e=this.isSoftwareGl?900:2800,o=new Float32Array(e*3),a=new Float32Array(e*3),i=new Float32Array(e),r=new Float32Array(e);for(let v=0;v<e;v++){const y=v%20<11,P=m(v*7+1)*Math.PI*2;let x;if(y){const ae=(m(v*7+2)+m(v*7+3)-1)*.24;x=X.clamp(ae,-.99,.99)}else x=2*m(v*7+2)-1;const M=Math.sqrt(Math.max(0,1-x*x)),B=880+m(v*7+4)*80,R=B*M*Math.cos(P),T=B*x,_=B*M*Math.sin(P),N=1.08;o[v*3]=R,o[v*3+1]=T*Math.cos(N)-_*Math.sin(N),o[v*3+2]=T*Math.sin(N)+_*Math.cos(N);const C=m(v*7+5),A=C<.58?3100+C*3600:C<.88?5400+(C-.58)*12e3:11e3+(C-.88)*14e4;Te(A,S),a[v*3]=S.r,a[v*3+1]=S.g,a[v*3+2]=S.b;const Y=Math.pow(m(v*7+6),3.2);i[v]=.55+Y*2.6,r[v]=.25+Y*.75}const n=new se;n.setAttribute("position",new L(o,3)),n.setAttribute("color",new L(a,3)),n.setAttribute("aScale",new L(i,1)),n.setAttribute("aLuminosity",new L(r,1));const c=Oe({baseSize:66,minPixelSize:1.9,maxPixelSize:18,diffractionStrength:.62,opacity:1}),d=new be(n,c);d.frustumCulled=!1,d.renderOrder=-40,this.celestialStarPoints=d,this.celestialStarMat=c,this.celestialBackdropGroup.add(d);const h=this.isSoftwareGl?90:180,s=new Float32Array(h*3),t=new Float32Array(h*3),u=new Float32Array(h),l=new Float32Array(h);for(let v=0;v<h;v++){const y=460+m(v*5+1)*380,P=Math.acos(2*m(v*5+2)-1),x=m(v*5+3)*Math.PI*2;s[v*3]=y*Math.sin(P)*Math.cos(x),s[v*3+1]=y*Math.cos(P),s[v*3+2]=y*Math.sin(P)*Math.sin(x);const M=m(v*5+4);S.setHSL(M<.45?.54:M<.8?.76:.13,.85,.65),t[v*3]=S.r,t[v*3+1]=S.g,t[v*3+2]=S.b,u[v]=.65+m(v*5+5)*1.45,l[v]=.25+m(v*7+1)*.45}const p=new se;p.setAttribute("position",new L(s,3)),p.setAttribute("color",new L(t,3)),p.setAttribute("aScale",new L(u,1)),p.setAttribute("aLuminosity",new L(l,1));const w=Oe({baseSize:48,minPixelSize:1.5,maxPixelSize:12,diffractionStrength:0,opacity:.45}),f=new be(p,w);f.frustumCulled=!1,f.renderOrder=-40,f.visible=!1,this.quantumFieldPoints=f,this.quantumFieldMat=w,this.celestialBackdropGroup.add(f),this.celestialBackdropMats=this.collectLayerMaterials(this.celestialBackdropGroup)}buildAllScaleLayers(){this.glowWarmTex=this.createSoftRadialTexture("rgba(255,252,235,1)","rgba(251,191,36,0.42)"),this.glowWarmTex.userData.sharedAsset=!0,this.glowCoolTex=this.createSoftRadialTexture("rgba(235,248,255,1)","rgba(56,189,248,0.38)"),this.glowCoolTex.userData.sharedAsset=!0;for(let e=0;e<bt.length;e++){const o=bt[e],a=new re;a.name=`ScaleLayer_${o.id}`,a.visible=!1,a.matrixWorldAutoUpdate=!1,a.userData.ignoreCameraFade=!0,ht(a),this.rootGroup.add(a),this.layers.push({index:e,spec:o,group:a,materials:[],populated:!1})}}populateScaleLayer(e){if(e.populated)return;e.populated=!0,this.glowWarmTex||(this.glowWarmTex=this.createSoftRadialTexture("rgba(255,252,235,1)","rgba(251,191,36,0.42)"),this.glowWarmTex.userData.sharedAsset=!0),this.glowCoolTex||(this.glowCoolTex=this.createSoftRadialTexture("rgba(235,248,255,1)","rgba(56,189,248,0.38)"),this.glowCoolTex.userData.sharedAsset=!0);const o=this.glowWarmTex,a=this.glowCoolTex,{spec:i,group:r}=e;let n;switch(i.id){case"multiverse":n=this.populateMultiverseLayer(r,o);break;case"big_bang":n=this.populateBigBangLayer(r,o);break;case"universe":n=this.populateUniverseManifoldLayer(r);break;case"observable":n=this.populateObservableUniverseLayer(r);break;case"cosmic_web":n=this.populateCosmicWebLayer(r);break;case"filament":n=this.populateFilamentLayer(r);break;case"supercluster":n=this.populateSuperclusterLayer(r,o);break;case"cluster":n=this.populateClusterLayer(r,a);break;case"galaxy":n=this.populateGalaxyLayer(r,o);break;case"spiral_arms":n=this.populateSpiralArmsLayer(r,a);break;case"nebulas":n=this.populateNebulaLayer(r,a);break;case"stellar_systems":n=this.populateSolarSystemLayer(r,o);break;case"planetary_system":n=this.populatePlanetarySystemLayer(r);break;case"planet":n=this.populatePlanetGlobeLayer(r);break;case"atmosphere":n=this.populateAtmosphereLayer(r);break;case"land_masses":n=this.populateLandMassesLayer(r);break;case"ecosystems":n=this.populateEcosystemsLayer(r);break;case"capybara_forest":n=this.populateForestCanopyMotesLayer(r,o);break;case"leaf_fur_micro":n=this.populateLeafAndFurMicroLayer(e,r,o);break;case"biological_cells":n=this.populateBiologicalCellsLayer(r);break;case"dna_molecules":n=this.populateDnaHelixLayer(r,a);break;case"atomic_orbitals":n=this.populateAtomicOrbitalsLayer(r,a);break;case"atomic_nucleus":n=this.populateAtomicNucleusLayer(r,o);break;case"quarks_gluons":n=this.populateQuarksGluonsLayer(r,o);break;case"single_electron":n=this.populateSingleElectronLayer(r,a);break;case"single_photon":n=this.populateSinglePhotonLayer(r,o);break;case"planck_quantum_foam":n=this.populatePlanckQuantumFoamLayer(r,a);break}e.materials=this.collectLayerMaterials(r),e.tickFn=n,this.pendingProceduralBiome&&this.applyProceduralConfig(this.pendingProceduralBiome),i.id==="galaxy"&&this.galaxyMorphology!=="spiral"&&this.setGalaxyMorphology(this.galaxyMorphology),i.id==="leaf_fur_micro"&&this.forestDiorama&&this.forestDiorama.setActiveSpecimen(this.activeForestSpecimenId)}collectLayerMaterials(e){const o=[],a=new Set;return e.traverse(i=>{var c,d,h;i.userData.ignoreCameraFade=!0;const r=i;if(!r.material)return;const n=Array.isArray(r.material)?r.material:[r.material];for(let s=0;s<n.length;s++){const t=n[s];if(!t||a.has(t))continue;a.add(t),t.transparent=!0;const u=t,l=(c=u.uniforms)==null?void 0:c.uOpacity,p=(d=u.uniforms)==null?void 0:d.uTime,w=(h=u.uniforms)==null?void 0:h.uHubbleMix,f=l?Number(l.value):t.opacity!==void 0?t.opacity:1;o.push({mat:t,baseOpacity:f,defaultDepthWrite:t.depthWrite,shaderOpacityUniform:l,shaderTimeUniform:p,shaderHubbleUniform:w})}}),o}populateMultiverseLayer(e,o){const a=new ye(9.8,this.isSoftwareGl?32:56,this.isSoftwareGl?24:40),i=xa({isHomeUniverse:!0,opacity:.94}),r=new H(a,i);this.multiverseHomeBubbleMesh=r,this.multiverseHomeBubbleMat=i,e.add(r);const n=new Le(new Re({map:o,color:12616956,blending:ce,depthWrite:!1,opacity:.78}));n.scale.setScalar(24),e.add(n);const c=this.isSoftwareGl?8:16,d=xa({isHomeUniverse:!1,opacity:.72});for(let f=0;f<c;f++){const v=2.4+m(f*7+1)*4.6,y=18+m(f*7+2)*22,P=Math.acos(2*m(f*7+3)-1),x=m(f*7+4)*Math.PI*2,M=y*Math.sin(P)*Math.cos(x),B=y*Math.cos(P)*.72,R=y*Math.sin(P)*Math.sin(x),T=new H(new ye(v,this.isSoftwareGl?18:28,16),d);T.position.set(M,B,R),e.add(T)}const h=this.isSoftwareGl?400:1200,s=new Float32Array(h*3),t=new Float32Array(h*3),u=new Float32Array(h),l=new Float32Array(h);for(let f=0;f<h;f++){const v=12+Math.pow(m(f*5+1),1.2)*36,y=Math.acos(2*m(f*5+2)-1),P=m(f*5+3)*Math.PI*2;s[f*3]=v*Math.sin(y)*Math.cos(P),s[f*3+1]=v*Math.cos(y)*.65,s[f*3+2]=v*Math.sin(y)*Math.sin(P);const x=m(f*5+4);S.setHSL(.72+x*.35,.85,.65),t[f*3]=S.r,t[f*3+1]=S.g,t[f*3+2]=S.b,u[f]=.6+m(f*5+5)*1.5,l[f]=.4+m(f*7+1)*.6}const p=new se;p.setAttribute("position",new L(s,3)),p.setAttribute("color",new L(t,3)),p.setAttribute("aScale",new L(u,1)),p.setAttribute("aLuminosity",new L(l,1)),e.add(new be(p,Oe({baseSize:11,diffractionStrength:.45,opacity:.82})));const w=new le;return e.add(w),this.registerMarkerAnchor({id:"marker_home_pocket_universe",label:"Home Universe Bubble",sublabel:"Nucleating Inflationary Singularity · 10^+28 m",node:w,layerBandId:"multiverse",minLog:28.5,maxLog:30.5,targetLogMeters:28,colorCss:"#a855f7",physicalRadiusWorldAtOneToOne:9.8}),(f,v)=>{e.rotation.y+=f*.02;const y=23.5+Math.sin(v*1.4)*1.2;n.scale.setScalar(y)}}populateBigBangLayer(e,o){for(let t=0;t<2;t++){const u=new H(new ze(28,28),xt({seedOffset:11.4+t*5.3,hubblePaletteMix:.75,opacity:.68,isInnerCore:t===0}));u.rotation.set(t*.72,t*(Math.PI*.45),t*.35),e.add(u)}const a=new Le(new Re({map:o,color:16775149,blending:ce,depthWrite:!1,opacity:.85}));a.scale.setScalar(18),e.add(a);const i=this.isSoftwareGl?800:2600,r=new Float32Array(i*3),n=new Float32Array(i*3),c=new Float32Array(i),d=new Float32Array(i);for(let t=0;t<i;t++){const u=Math.pow(m(t*5+1),1.6)*20.5,l=Math.acos(2*m(t*5+2)-1),p=m(t*5+3)*Math.PI*2;r[t*3]=u*Math.sin(l)*Math.cos(p),r[t*3+1]=u*Math.cos(l),r[t*3+2]=u*Math.sin(l)*Math.sin(p);const w=X.lerp(28e3,3200,Math.min(1,u/19));Te(w,S),n[t*3]=S.r,n[t*3+1]=S.g,n[t*3+2]=S.b,c[t]=.6+m(t*5+4)*1.8,d[t]=.45+(1-u/21)*.55}const h=new se;h.setAttribute("position",new L(r,3)),h.setAttribute("color",new L(n,3)),h.setAttribute("aScale",new L(c,1)),h.setAttribute("aLuminosity",new L(d,1)),e.add(new be(h,Oe({baseSize:14,diffractionStrength:.35,opacity:.9})));const s=new le;return e.add(s),this.registerMarkerAnchor({id:"marker_inflation_singularity",label:"Cosmic Inflation Envelope",sublabel:"Relativistic Quark-Gluon Plasma · 10^+27.2 m",node:s,layerBandId:"big_bang",minLog:27.2,maxLog:29.5,targetLogMeters:27.2,colorCss:"#fef08a",physicalRadiusWorldAtOneToOne:18}),(t,u)=>{e.rotation.y+=t*.06*this.bigBangSpeedScale;const l=17.2+Math.sin(u*1.8*this.bigBangSpeedScale)*1.1;a.scale.setScalar(l)}}populateUniverseManifoldLayer(e){const o=new H(new ze(52,52,this.isSoftwareGl?32:54,this.isSoftwareGl?32:54),go({opacity:.88}));o.rotation.x=-Math.PI/2.35,e.add(o);const a=new H(new ye(22,this.isSoftwareGl?24:44,this.isSoftwareGl?18:32),ba(.22));e.add(a);const i=this.isSoftwareGl?500:1600,r=new Float32Array(i*3),n=new Float32Array(i*3),c=new Float32Array(i),d=new Float32Array(i);for(let t=0;t<i;t++){const u=Math.pow(m(t*7+1),.75)*20,l=Math.acos(2*m(t*7+2)-1),p=m(t*7+3)*Math.PI*2;r[t*3]=u*Math.sin(l)*Math.cos(p),r[t*3+1]=u*Math.cos(l)*.45,r[t*3+2]=u*Math.sin(l)*Math.sin(p),Te(X.lerp(18e3,3800,u/20),S),n[t*3]=S.r,n[t*3+1]=S.g,n[t*3+2]=S.b,c[t]=.5+m(t*7+4)*1.6,d[t]=.4+m(t*7+5)*.6}const h=new se;h.setAttribute("position",new L(r,3)),h.setAttribute("color",new L(n,3)),h.setAttribute("aScale",new L(c,1)),h.setAttribute("aLuminosity",new L(d,1)),e.add(new be(h,Oe({baseSize:12,diffractionStrength:.28,opacity:.88})));const s=new le;return e.add(s),this.registerMarkerAnchor({id:"marker_observable_horizon",label:"Observable Horizon (CMB)",sublabel:"93.0 Gly Particle Horizon · 10^+26.94 m",node:s,layerBandId:"universe",minLog:26.8,maxLog:27.8,targetLogMeters:26.94,colorCss:"#60a5fa",physicalRadiusWorldAtOneToOne:.15}),t=>{e.rotation.y+=t*.024}}populateObservableUniverseLayer(e){const o=new H(new ye(21.5,this.isSoftwareGl?32:56,this.isSoftwareGl?24:40),ba(.84));e.add(o);const a=this.isSoftwareGl?700:2400,i=new Float32Array(a*3),r=new Float32Array(a*3),n=new Float32Array(a),c=new Float32Array(a);for(let s=0;s<a;s++){const t=19.8*Math.cbrt(m(s*7+1)),u=Math.acos(2*m(s*7+2)-1),l=m(s*7+3)*Math.PI*2;i[s*3]=t*Math.sin(u)*Math.cos(l),i[s*3+1]=t*Math.cos(u),i[s*3+2]=t*Math.sin(u)*Math.sin(l);const p=t/19.8;Te(X.lerp(9500,2900,p),S),r[s*3]=S.r,r[s*3+1]=S.g,r[s*3+2]=S.b,n[s]=.7+m(s*7+4)*1.6,c[s]=m(s*7+5)}const d=new se;d.setAttribute("position",new L(i,3)),d.setAttribute("color",new L(r,3)),d.setAttribute("aScale",new L(n,1)),d.setAttribute("aSeed",new L(c,1)),e.add(new be(d,wt(.92)));const h=new le;return e.add(h),this.registerMarkerAnchor({id:"marker_cosmic_web",label:"Cosmic Web Filaments",sublabel:"Dark Matter Halos & 100 Mly Boötes Voids · 10^+25.2 m",node:h,layerBandId:"observable",minLog:25,maxLog:27.2,targetLogMeters:25.2,colorCss:"#818cf8",physicalRadiusWorldAtOneToOne:.12}),s=>{e.rotation.y+=s*.035}}populateCosmicWebLayer(e){const o=[new E(0,0,0)],a=18;for(let l=1;l<a;l++){const p=Math.acos(2*m(l*13+1)-1),w=m(l*13+2)*Math.PI*2,f=8.5+m(l*13+3)*15;o.push(new E(f*Math.sin(p)*Math.cos(w),f*Math.cos(p)*.65,f*Math.sin(p)*Math.sin(w)))}const i=[],r=jt(.42);for(let l=0;l<o.length;l++)for(let p=l+1;p<o.length;p++){const w=o[l],f=o[p],v=w.distanceTo(f);if(v<14.5||l===0&&v<18){const y=new E().addVectors(w,f).multiplyScalar(.5),P=l*31+p*17;y.x+=(m(P+1)-.5)*v*.32,y.y+=(m(P+2)-.5)*v*.32,y.z+=(m(P+3)-.5)*v*.32;const x=new io(w,y,f);i.push(x);const M=this.isSoftwareGl?8:14;for(let B=0;B<2;B++){const R=new ze(1,1,1,M),T=R.attributes.position,_=l===0?.95:.65;for(let N=0;N<=M;N++){const C=N/M;x.getPoint(C,ee),x.getTangent(C,Je),B===0?(pe.crossVectors(Je,mt),pe.lengthSq()<.001&&pe.set(1,0,0),pe.normalize()):(pe.crossVectors(Je,mt).normalize(),pe.crossVectors(pe,Je).normalize());const A=_*(1.35-.55*Math.sin(C*Math.PI));T.setXYZ(N*2,ee.x-pe.x*A,ee.y-pe.y*A,ee.z-pe.z*A),T.setXYZ(N*2+1,ee.x+pe.x*A,ee.y+pe.y*A,ee.z+pe.z*A)}e.add(new H(R,r))}}}const n=this.isSoftwareGl?1200:3800,c=new Float32Array(n*3),d=new Float32Array(n*3),h=new Float32Array(n),s=new Float32Array(n);for(let l=0;l<n;l++){const p=i[l%Math.max(1,i.length)],w=m(l*5+1),f=w<.5?.5*Math.pow(w*2,1.5):1-.5*Math.pow((1-w)*2,1.5);p.getPoint(f,ee);const v=.32+1.1*Math.sin(f*Math.PI),y=(m(l*5+2)+m(l*5+3)-1)*v*1.8,P=(m(l*5+4)+m(l*7+1)-1)*v*1.8,x=(m(l*7+2)+m(l*7+3)-1)*v*1.8;c[l*3]=ee.x+y,c[l*3+1]=ee.y+P,c[l*3+2]=ee.z+x;const M=1-Math.sin(f*Math.PI);Te(X.lerp(9200,4100,M*.85+m(l*3+4)*.15),S),d[l*3]=S.r,d[l*3+1]=S.g,d[l*3+2]=S.b,h[l]=.55+Math.pow(m(l*9+1),2.4)*2.2,s[l]=m(l*9+2)}const t=new se;t.setAttribute("position",new L(c,3)),t.setAttribute("color",new L(d,3)),t.setAttribute("aScale",new L(h,1)),t.setAttribute("aSeed",new L(s,1)),e.add(new be(t,wt(.95)));const u=new le;return e.add(u),this.registerMarkerAnchor({id:"marker_major_filament",label:"Cosmic Filament Wall",sublabel:"105 Mly · Dark Matter Bridge to Superclusters · 10^+24.0 m",node:u,layerBandId:"cosmic_web",minLog:23.8,maxLog:25.5,targetLogMeters:24,colorCss:"#67e8f9",physicalRadiusWorldAtOneToOne:.14}),l=>{e.rotation.y-=l*.032}}populateFilamentLayer(e){const o=[new E(-18,-4.5,-8),new E(-8,-1.2,-2.5),new E(0,0,0),new E(9.5,2.1,4),new E(20,5.2,9.5)],a=new dt(o),i=jt(.55),r=this.isSoftwareGl?14:28;for(let l=0;l<3;l++){const p=new ze(1,1,1,r),w=p.attributes.position,f=l*Math.PI/3;for(let v=0;v<=r;v++){const y=v/r;a.getPoint(y,ee),a.getTangent(y,Je),pe.crossVectors(Je,mt),pe.lengthSq()<.001&&pe.set(1,0,0),pe.normalize().applyAxisAngle(Je,f);const P=2.4*(1.15-.45*Math.sin(y*Math.PI));w.setXYZ(v*2,ee.x-pe.x*P,ee.y-pe.y*P,ee.z-pe.z*P),w.setXYZ(v*2+1,ee.x+pe.x*P,ee.y+pe.y*P,ee.z+pe.z*P)}e.add(new H(p,i))}const n=this.isSoftwareGl?900:2600,c=new Float32Array(n*3),d=new Float32Array(n*3),h=new Float32Array(n),s=new Float32Array(n);for(let l=0;l<n;l++){const p=m(l*7+1);a.getPoint(p,ee);const w=Math.pow(m(l*7+2),1.6)*3.4,f=m(l*7+3)*Math.PI*2;c[l*3]=ee.x+w*Math.cos(f),c[l*3+1]=ee.y+w*Math.sin(f)*.75,c[l*3+2]=ee.z+(m(l*7+4)-.5)*1.5,Te(X.lerp(8800,4200,m(l*7+5)),S),d[l*3]=S.r,d[l*3+1]=S.g,d[l*3+2]=S.b,h[l]=.6+m(l*7+6)*1.8,s[l]=m(l*7+7)}const t=new se;t.setAttribute("position",new L(c,3)),t.setAttribute("color",new L(d,3)),t.setAttribute("aScale",new L(h,1)),t.setAttribute("aSeed",new L(s,1)),e.add(new be(t,wt(.94)));const u=new le;return e.add(u),this.registerMarkerAnchor({id:"marker_laniakea_supercluster",label:"Laniakea Supercluster",sublabel:"Gravitational Basin · 100,000 Galaxies Flow to Great Attractor · 10^+23.0 m",node:u,layerBandId:"filament",minLog:22.8,maxLog:24.3,targetLogMeters:23,colorCss:"#fbbf24",physicalRadiusWorldAtOneToOne:.16}),l=>{e.rotation.y+=l*.034}}populateSuperclusterLayer(e,o){const a=this.isSoftwareGl?48:110,i=this.isSoftwareGl?24:46,r=a*i,n=new Float32Array(r*3),c=new Float32Array(r*3),d=new Float32Array(r),h=new Float32Array(r);let s=0;for(let p=0;p<a;p++){const w=Math.acos(2*m(p*11+1)-1),f=m(p*11+2)*Math.PI*2,v=14+m(p*11+3)*9,y=(m(p*11+4)-.5)*1.9,P=(m(p*11+5)-.5)*2.4;for(let x=0;x<i;x++){const M=x/(i-1),B=v*Math.pow(1-M*.96,.85),R=f+y*M,T=(.18+(1-M)*.45)*(m(s*3+1)-.5);n[s*3]=B*Math.sin(w)*Math.cos(R)+T,n[s*3+1]=B*Math.cos(w)*.52+Math.sin(M*4.2+P)*1.1+T,n[s*3+2]=B*Math.sin(w)*Math.sin(R)+T,Te(X.lerp(8200,4100,Math.pow(M,.7)),S),c[s*3]=S.r,c[s*3+1]=S.g,c[s*3+2]=S.b,d[s]=.45+Math.pow(M,1.5)*1.65,h[s]=.35+M*.65,s++}}const t=new se;t.setAttribute("position",new L(n,3)),t.setAttribute("color",new L(c,3)),t.setAttribute("aScale",new L(d,1)),t.setAttribute("aLuminosity",new L(h,1)),e.add(new be(t,Oe({baseSize:12.5,diffractionStrength:.22,opacity:.94})));const u=new Le(new Re({map:o,color:16639626,opacity:.55,blending:ce,depthWrite:!1}));u.scale.setScalar(9.5),e.add(u);const l=new le;return l.position.set(4.2,.8,2.6),e.add(l),this.registerMarkerAnchor({id:"marker_virgo_cluster",label:"Virgo Galaxy Cluster",sublabel:"2,000 Bound Galaxies in Hot X-Ray Plasma · 10^+22.2 m",node:l,layerBandId:"supercluster",minLog:21.8,maxLog:23.4,targetLogMeters:22.2,colorCss:"#f472b6",physicalRadiusWorldAtOneToOne:.25}),p=>{e.rotation.y+=p*.04}}populateClusterLayer(e,o){const a=new H(new ze(36,36),xt({seedOffset:7.8,hubblePaletteMix:.35,opacity:.48,isInnerCore:!0}));a.rotation.x=-Math.PI/2.2,e.add(a);const i=this.isSoftwareGl?700:2200,r=new Float32Array(i*3),n=new Float32Array(i*3),c=new Float32Array(i),d=new Float32Array(i);for(let t=0;t<i;t++){const u=m(t*9+1),l=16.5*(u/Math.sqrt(1+u*14*(u*14))*14),p=Math.acos(2*m(t*9+2)-1),w=m(t*9+3)*Math.PI*2;r[t*3]=l*Math.sin(p)*Math.cos(w),r[t*3+1]=l*Math.cos(p)*.58,r[t*3+2]=l*Math.sin(p)*Math.sin(w);const f=X.clamp(1-l/12,0,1);Te(X.lerp(8600,3900,f*.8+m(t*9+4)*.2),S),n[t*3]=S.r,n[t*3+1]=S.g,n[t*3+2]=S.b,c[t]=.65+f*1.5+m(t*9+5)*1.2,d[t]=.4+f*.6}const h=new se;h.setAttribute("position",new L(r,3)),h.setAttribute("color",new L(n,3)),h.setAttribute("aScale",new L(c,1)),h.setAttribute("aLuminosity",new L(d,1)),e.add(new be(h,wt(.95)));const s=new le;return s.position.set(-2.8,-.6,3.4),e.add(s),this.registerMarkerAnchor({id:"marker_milky_way_disc",label:"Milky Way Galaxy Disc",sublabel:"105,700 ly Stellar Disc & Central Sgr A* Core · 10^+21.0 m",node:s,layerBandId:"cluster",minLog:20.8,maxLog:22.6,targetLogMeters:21,colorCss:"#60a5fa",physicalRadiusWorldAtOneToOne:.12}),t=>{e.rotation.y-=t*.045}}populateGalaxyLayer(e,o){const a=new re;a.rotation.x=.58,a.rotation.z=-.22,e.add(a),this.spiralGalaxyTiltGroup=a;const i=new re;a.add(i),this.spiralGalaxySpinGroup=i,this.spiralGalaxyDiscMat=mo({arms:2,opacity:.95,morphology:this.galaxyMorphology});const r=new H(new ze(42,42),this.spiralGalaxyDiscMat);r.rotation.x=-Math.PI/2,i.add(r),this.spiralGalaxyDiscMesh=r;const n=new le;n.position.set(0,0,0),i.add(n);const c=this.createSinglePointGlint(16772565,18,.95);i.add(c),this.registerMarkerAnchor({id:"marker_smbh_sagittarius_a",label:"Sagittarius A* SMBH",sublabel:"4.15M Solar Masses · Galactic Core · 10^+21.0 m",node:n,layerBandId:"galaxy",minLog:19.6,maxLog:22.2,targetLogMeters:21,colorCss:"#fde68a",physicalRadiusWorldAtOneToOne:.002});const d=Math.cos(qe)*pt,h=-Math.sin(qe)*pt,s=this.isSoftwareGl?1400:4400,t=new Float32Array(s*3),u=new Float32Array(s*3),l=new Float32Array(s),p=new Float32Array(s);for(let g=0;g<s;g++){const G=g%16===0,W=!G&&g%11===0;if(G){const O=3+Math.pow(m(g*7+1),1.4)*18.5,F=Math.acos(2*m(g*7+2)-1),D=m(g*7+3)*Math.PI*2;t[g*3]=O*Math.sin(F)*Math.cos(D),t[g*3+1]=O*Math.cos(F)*.65,t[g*3+2]=O*Math.sin(F)*Math.sin(D),Te(4300,S),l[g]=.85,p[g]=.6}else if(W){const O=m(g*7+1)-.5,F=pt+O*4.4,D=qe+O*.62+(m(g*7+2)-.5)*.16,j=(m(g*7+4)-.5)*.45;t[g*3]=Math.cos(D)*F,t[g*3+1]=j,t[g*3+2]=-Math.sin(D)*F,Te(11500+m(g*3+1)*14500,S),l[g]=.65+m(g*3+2)*1.05,p[g]=.6+m(g*3+3)*.35}else{const O=Math.max(.02,Math.pow(m(g*7+1),.78)),F=O*19.5,j=g%2*Math.PI+2.4*Math.log(Math.max(.035,O)),q=(.22+O*.52)*(m(g*7+2)+m(g*7+3)-1),U=j+q,we=(m(g*7+4)-.5)*(1.5/(1+F*.25));t[g*3]=Math.cos(U)*F,t[g*3+1]=we,t[g*3+2]=-Math.sin(U)*F,F<3.4?(Te(4400+m(g*3+1)*1200,S),l[g]=.8+m(g*3+2)*1.1,p[g]=.85):g%9===0?(S.setRGB(.98,.24,.46),l[g]=1.25+m(g*3+2)*1.2,p[g]=.92):(Te(10500+m(g*3+1)*14e3,S),l[g]=.5+m(g*3+2)*1.15,p[g]=.5+m(g*3+3)*.45)}u[g*3]=S.r,u[g*3+1]=S.g,u[g*3+2]=S.b}const w=new se;w.setAttribute("position",new L(t,3)),w.setAttribute("color",new L(u,3)),w.setAttribute("aScale",new L(l,1)),w.setAttribute("aLuminosity",new L(p,1)),i.add(new be(w,Oe({baseSize:11.5,diffractionStrength:.38,opacity:.95})));const f=qe+Math.PI*.5-.26,v=Math.cos(f),y=-Math.sin(f),P=Math.cos(qe),x=-Math.sin(qe),M=this.isSoftwareGl?750:2600,B=new Float32Array(M*3),R=new Float32Array(M*3),T=new Float32Array(M),_=new Float32Array(M);for(let g=0;g<M;g++){const G=g%3===0,W=G?(m(g*11+1)-.5)*1.15:(m(g*11+1)-.5)*6.4,O=G?(m(g*11+2)+m(g*11+3)-1)*.42:(m(g*11+2)+m(g*11+3)-1)*1.05,F=G?(m(g*11+4)-.5)*.22:(m(g*11+4)-.5)*.46,D=W*W*.055;if(B[g*3]=d+v*W+P*(O-D),B[g*3+1]=F,B[g*3+2]=h+y*W+x*(O-D),g%7===0)S.setRGB(.96,.22,.44),T[g]=G?.95+m(g*7+5)*.95:1.15+m(g*7+5)*1.05,_[g]=.88;else{const j=g%4===0?4800+m(g*7+5)*3200:12e3+m(g*7+5)*18e3;Te(j,S),T[g]=(G?.55:.45)+m(g*7+6)*1.15,_[g]=.48+m(g*7+7)*.52}R[g*3]=S.r,R[g*3+1]=S.g,R[g*3+2]=S.b}const N=new se;N.setAttribute("position",new L(B,3)),N.setAttribute("color",new L(R,3)),N.setAttribute("aScale",new L(T,1)),N.setAttribute("aLuminosity",new L(_,1)),i.add(new be(N,Oe({baseSize:10.5,minPixelSize:1.4,maxPixelSize:22,diffractionStrength:.44,opacity:.94}))),this.spiralGalaxyArmRibbons=[];const C=this.isSoftwareGl?3:6;for(let g=0;g<C;g++){const W=(C>1?g/(C-1)-.5:0)*.85,O=(m(g*13+3)-.5)*.24,F=(g-C/2)*.032,D=new H(new ze(.95,.34),xt({seedOffset:12.4+g*3.1,hubblePaletteMix:.22,opacity:.62,isInnerCore:g%2===0}));D.position.set(d+v*W+P*O,F,h+y*W+x*O),D.rotation.y=f+(g%2===0?.25:-.25),D.rotation.x=(g-C/2)*.14,i.add(D),this.spiralGalaxyArmRibbons.push(D)}const A=new Le(new Re({map:o,color:16772565,opacity:.36,blending:ce,depthWrite:!1}));A.scale.set(9.5,6.2,1),i.add(A),this.spiralGalaxyBulgeHalo=A;const Y=new le;Y.position.set(d,0,h),i.add(Y);const ae=this.createSinglePointGlint(3718648,19,.88);ae.position.set(d,0,h),i.add(ae),this.registerMarkerAnchor({id:"marker_orion_capy_spur",label:"CapySol System · Orion Spur",sublabel:"CapyWay Galaxy · 26,000 ly from Core · 10^+19.4 m",node:Y,layerBandId:"galaxy",minLog:18.6,maxLog:23,targetLogMeters:19.4,colorCss:"#60a5fa",physicalRadiusWorldAtOneToOne:.008});const k=new le;k.position.set(d+v*.035,.004,h+y*.035),i.add(k);const V=this.createSinglePointGlint(16007006,15,.5);return V.position.copy(k.position),i.add(V),this.registerMarkerAnchor({id:"marker_h2_nebula_core",label:"H-II Star-Forming Nebula",sublabel:"Giant Molecular Cloud & Pillars · 10^+17.2 m",node:k,layerBandId:"galaxy",minLog:16.8,maxLog:20,targetLogMeters:17.2,colorCss:"#f43f5e",physicalRadiusWorldAtOneToOne:.024}),g=>{const G=.045*(1-.84*this.lastGalaxyFocusBlend);i.rotation.y+=g*G}}populateSpiralArmsLayer(e,o){return()=>{}}populateNebulaLayer(e,o){const a=[[0,0,0,1.1,!1],[.42,.78,.18,2.7,!1],[-.52,-.68,.35,4.3,!1],[.88,.15,-.44,6.1,!0],[-.22,1.32,.52,8.4,!0]],i=this.isSoftwareGl?3:a.length;for(let y=0;y<i;y++){const[P,x,M,B,R]=a[y],T=R?28:42,_=new H(new ze(T,T),xt({seedOffset:B,hubblePaletteMix:.35,opacity:R?.68:.76,isInnerCore:R}));_.rotation.set(P,x,M),_.renderOrder=y,e.add(_)}const r=[{x:-5.4,y:-1.2,z:-1.4,w:11.5,h:25.5,tiltZ:-.2,seed:1.3},{x:.2,y:.4,z:0,w:12.8,h:28.5,tiltZ:-.1,seed:3.7},{x:5.8,y:-2.8,z:1.5,w:9.8,h:20.5,tiltZ:-.24,seed:6.1}];for(let y=0;y<r.length;y++){const P=r[y],x=new re;x.position.set(P.x,P.y,P.z),x.rotation.z=P.tiltZ;const M=ga({seed:P.seed,hubblePaletteMix:.5,opacity:.78}),B=new H(new ze(P.w,P.h),M);if(B.renderOrder=2+y*2,x.add(B),!this.isSoftwareGl){const R=ga({seed:P.seed+.85,hubblePaletteMix:.5,opacity:.56}),T=new H(new ze(P.w*.92,P.h),R);T.rotation.y=Math.PI*.38,T.renderOrder=3+y*2,x.add(T)}e.add(x)}const n=this.isSoftwareGl?180:520,c=new Float32Array(n*3),d=new Float32Array(n*3),h=new Float32Array(n),s=new Float32Array(n);for(let y=0;y<n;y++){const P=y<7,x=P?Math.pow(m(y*5+1),1.2)*2.6:2.2+Math.pow(m(y*5+1),.9)*18,M=Math.acos(2*m(y*5+2)-1),B=m(y*5+3)*Math.PI*2;c[y*3]=x*Math.sin(M)*Math.cos(B),c[y*3+1]=x*Math.cos(M),c[y*3+2]=x*Math.sin(M)*Math.sin(B);const R=P?28e3:4200+m(y*5+4)*2e4;Te(R,S),d[y*3]=S.r,d[y*3+1]=S.g,d[y*3+2]=S.b,h[y]=P?2.4+(y===0?1.1:0):.55+m(y*5+5)*1.4,s[y]=P?1:.35+m(y*7+1)*.6}const t=new se;t.setAttribute("position",new L(c,3)),t.setAttribute("color",new L(d,3)),t.setAttribute("aScale",new L(h,1)),t.setAttribute("aLuminosity",new L(s,1));const u=new be(t,Oe({baseSize:16,maxPixelSize:42,diffractionStrength:.72,opacity:.98}));u.renderOrder=10,e.add(u);const l=new re;l.rotation.z=.26;const p=new Le(new Re({map:o,color:3718648,opacity:.65,blending:ce,depthWrite:!1}));p.position.set(0,3.2,.5),p.scale.set(1.2,6.8,1);const w=p.clone();w.position.set(0,-3.2,.5),l.add(p,w);const f=this.createSinglePointGlint(16776171,15,.85);l.add(f),e.add(l);const v=new le;return e.add(v),this.registerMarkerAnchor({id:"marker_nascent_solar_system",label:"G2V Solar System",sublabel:"Protostellar Disk & Heliopause · 10^+12.95 m",node:v,layerBandId:"nebulas",minLog:12.5,maxLog:17.5,targetLogMeters:12.95,colorCss:"#facc15",physicalRadiusWorldAtOneToOne:.005}),y=>{e.rotation.y+=y*.022}}populateSolarSystemLayer(e,o){const a=new re;a.rotation.x=.34,e.add(a),this.solarFocusContainer=a;const i=new re;a.add(i),this.solarEclipticGroup=i,this.capyEarthPlanet=null;const r=new ye(1,this.isSoftwareGl?24:40,24),n=fo();n.uniforms.uAlphaRatio.value=this.fineStructureRatio,this.solarSunMat=n,this.solarSunMesh=new H(r,n),i.add(this.solarSunMesh);const c=this.createSinglePointGlint(16775149,22,.85);this.sunStarBeacon=c,i.add(c),this.solarCoronaSprite=new Le(new Re({map:o,color:16639626,opacity:.85,blending:ce,depthWrite:!1})),i.add(this.solarCoronaSprite);const d=new le;i.add(d),this.registerMarkerAnchor({id:"marker_sun_g2v",label:"CapySol Star (G2V)",sublabel:"1.39M km · Heart of CapySol System",node:d,layerBandId:"stellar_systems",minLog:10.2,maxLog:15.2,targetLogMeters:9.14,colorCss:"#facc15",physicalRadiusWorldAtOneToOne:.0034});const h=[{id:"mercury",name:"Mercury",sub:"0.39 AU · 4,879 km",aAu:.387,rAu:2439.7/1495978707e-1,ecc:.205,incDeg:7,speed:1.65,colorHex:11051678,colorCss:"#d6d3d1",ringed:!1,targetLog:7.85},{id:"vulcanus",capytorioPlanetId:"vulcanus",name:"Vulcanus",sub:$.vulcanus.subtitle,aAu:$.vulcanus.semiMajorAu,rAu:$.vulcanus.radiusKm/1495978707e-1,ecc:$.vulcanus.eccentricity,incDeg:$.vulcanus.inclinationDeg,speed:$.vulcanus.orbitSpeed,initialPhaseRad:$.vulcanus.initialOrbitPhaseRad,colorHex:$.vulcanus.colorHex,colorCss:$.vulcanus.colorCss,ringed:!1,targetLog:7.11},{id:"venus",name:"Venus",sub:"0.72 AU · 12,104 km",aAu:.723,rAu:6051.8/1495978707e-1,ecc:.007,incDeg:3.4,speed:1.15,colorHex:16639626,colorCss:"#fde68a",ringed:!1,targetLog:7.85},{id:"capy_earth",capytorioPlanetId:"nauvis",name:"CapyWorld Planet (Nauvis)",sub:"1.00 AU · 12,742 km · Habitable",aAu:1,rAu:6371/1495978707e-1,ecc:.017,incDeg:0,speed:.85,initialPhaseRad:$.nauvis.initialOrbitPhaseRad,colorHex:3718648,colorCss:"#34d399",ringed:!1,targetLog:7.11},{id:"mars",name:"Mars",sub:"1.52 AU · 6,779 km",aAu:1.524,rAu:3389.5/1495978707e-1,ecc:.093,incDeg:1.85,speed:.58,colorHex:16347926,colorCss:"#fb923c",ringed:!1,targetLog:7.85},{id:"gleba",capytorioPlanetId:"gleba",name:"Gleba",sub:$.gleba.subtitle,aAu:$.gleba.semiMajorAu,rAu:$.gleba.radiusKm/1495978707e-1,ecc:$.gleba.eccentricity,incDeg:$.gleba.inclinationDeg,speed:$.gleba.orbitSpeed,initialPhaseRad:$.gleba.initialOrbitPhaseRad,colorHex:$.gleba.colorHex,colorCss:$.gleba.colorCss,ringed:!1,targetLog:7.11},{id:"fulgora",capytorioPlanetId:"fulgora",name:"Fulgora",sub:$.fulgora.subtitle,aAu:$.fulgora.semiMajorAu,rAu:$.fulgora.radiusKm/1495978707e-1,ecc:$.fulgora.eccentricity,incDeg:$.fulgora.inclinationDeg,speed:$.fulgora.orbitSpeed,initialPhaseRad:$.fulgora.initialOrbitPhaseRad,colorHex:$.fulgora.colorHex,colorCss:$.fulgora.colorCss,ringed:!1,targetLog:7.11},{id:"jupiter",name:"Jovian Giant",sub:"5.20 AU · 142,984 km",aAu:5.203,rAu:71492/1495978707e-1,ecc:.049,incDeg:1.3,speed:.28,colorHex:16096779,colorCss:"#fbbf24",ringed:!1,targetLog:8.93},{id:"aquilo",capytorioPlanetId:"aquilo",name:"Aquilo",sub:$.aquilo.subtitle,aAu:$.aquilo.semiMajorAu,rAu:$.aquilo.radiusKm/1495978707e-1,ecc:$.aquilo.eccentricity,incDeg:$.aquilo.inclinationDeg,speed:$.aquilo.orbitSpeed,initialPhaseRad:$.aquilo.initialOrbitPhaseRad,colorHex:$.aquilo.colorHex,colorCss:$.aquilo.colorCss,ringed:!1,targetLog:7.11},{id:"saturn",name:"Ringed Kronos",sub:"9.54 AU · 120,536 km",aAu:9.537,rAu:60268/1495978707e-1,ecc:.056,incDeg:2.49,speed:.17,colorHex:16707722,colorCss:"#fde047",ringed:!0,targetLog:8.93},{id:"uranus",name:"Uranus (Ice Giant)",sub:"19.2 AU · 51,118 km",aAu:19.19,rAu:25559/1495978707e-1,ecc:.046,incDeg:.77,speed:.095,colorHex:6809849,colorCss:"#67e8f9",ringed:!1,targetLog:8.93},{id:"neptune",name:"Neptune",sub:"30.1 AU · 49,528 km",aAu:30.07,rAu:24764/1495978707e-1,ecc:.009,incDeg:1.77,speed:.062,colorHex:3900150,colorCss:"#60a5fa",ringed:!1,targetLog:8.93}];this.solarPlanets=[],this.solarPlanetHitMeshes.length=0,this.solarPlanetsByCapytorioId.clear(),this.solarPlanetMatsByCapytorioId.clear();const s=new ye(1,10,8),t=new $e({visible:!1});for(let C=0;C<h.length;C++){const A=h[C],Y=new re;Y.rotation.z=X.degToRad(A.incDeg),i.add(Y);const ae=A.capytorioPlanetId?A.colorHex:6583435,k=22*(A.aAu/30.07),{line:V,unitCoords:g}=this.createOrbitHairline(k,A.ecc,ae);Y.add(V);const G=new re;G.rotation.y=A.initialPhaseRad??C*.94+.45,Y.add(G);const W=A.capytorioPlanetId?Xt(xe,{sanctuaryDir:_e,forestDir:et}):A.id==="jupiter"||A.id==="saturn"?yo(xe):Yt({sunDir:xe,baseColorHex:A.colorHex,highlandColorHex:14870768}),O=new H(new ye(1,this.isSoftwareGl?18:28,20),W);if(A.capytorioPlanetId){const U=W,we=$[A.capytorioPlanetId];this.applyPlanetUniformStyleToMaterial(U,we),this.solarPlanetMatsByCapytorioId.set(A.capytorioPlanetId,U);const Ce=this.capytorioPlanetBundles.get(A.capytorioPlanetId);Ce!=null&&Ce.equirectTex&&(U.uniforms.uNauvisMap.value=Ce.equirectTex,U.uniforms.uNauvisBlend.value=1)}if(A.id==="capy_earth"){this.capyEarthBodyMat=W,this.nauvisPlanetTex&&(this.capyEarthBodyMat.uniforms.uNauvisMap.value=this.nauvisPlanetTex,this.capyEarthBodyMat.uniforms.uNauvisBlend.value=1);const U=new H(new Mt(1.38,2.25,48),Zt({innerRadius:1.38,outerRadius:2.25,planetRadius:1,sunDir:xe}));U.rotation.x=Math.PI*.43,U.visible=!1,O.add(U),this.capyEarthRingMesh=U}else if(A.ringed){const U=new H(new Mt(1.35,2.32,48),Zt({innerRadius:1.35,outerRadius:2.32,planetRadius:1,sunDir:xe}));U.rotation.x=Math.PI*.43,O.add(U)}const F=this.createSinglePointGlint(A.colorHex,A.capytorioPlanetId?8.2:A.aAu>=5?8.5:6.8,A.capytorioPlanetId?.24:.18);O.add(F),G.add(O);const D=new H(s,t);D.userData.solarPlanetId=A.id,D.userData.capytorioPlanetId=A.capytorioPlanetId,D.userData.targetLogMeters=A.targetLog,G.add(D),this.solarPlanetHitMeshes.push(D);const j=A.id==="capy_earth"?"Nauvis":A.id==="uranus"?"Uranus":A.id==="saturn"?"Kronos":A.name,q={id:A.id,capytorioPlanetId:A.capytorioPlanetId,name:A.name,shortName:j,semiMajorAu:A.aAu,radiusAu:A.rAu,eccentricity:A.ecc,inclinationRad:X.degToRad(A.incDeg),angularSpeed:A.speed,orbitPlane:Y,pivot:G,bodyMesh:O,hitProxyMesh:D,glintPoint:F,orbitLine:V,baseOrbitPoints:g,currentOrbitWorldR:k,targetLogMeters:A.targetLog,colorCss:A.colorCss};this.solarPlanets.push(q),A.capytorioPlanetId&&this.solarPlanetsByCapytorioId.set(A.capytorioPlanetId,q),A.id==="capy_earth"&&(this.capyEarthPlanet=q),this.registerMarkerAnchor({id:`marker_planet_${A.id}`,label:A.name,sublabel:A.sub,node:O,layerBandId:"stellar_systems",minLog:10.6,maxLog:14.5,targetLogMeters:A.targetLog,colorCss:A.colorCss,physicalRadiusWorldAtOneToOne:22*(A.rAu/30.07)})}const u=this.isSoftwareGl?360:1200;this.solarBeltBaseAu=new Float32Array(u*3);const l=new Float32Array(u*3),p=new Float32Array(u*3),w=new Float32Array(u),f=new Float32Array(u);for(let C=0;C<u;C++){const A=C%5<3,Y=A?30.5+Math.pow(m(C*5+1),1.3)*19.5:2.15+m(C*5+1)*1.1,ae=m(C*5+2)*Math.PI*2,k=(m(C*5+3)-.5)*(A?.16:.09);this.solarBeltBaseAu[C*3]=Y,this.solarBeltBaseAu[C*3+1]=ae,this.solarBeltBaseAu[C*3+2]=k,S.setHex(A?12248829:14078929),p[C*3]=S.r,p[C*3+1]=S.g,p[C*3+2]=S.b,w[C]=.45+m(C*5+4)*.65,f[C]=A?.32:.42}const v=new se;v.setAttribute("position",new L(l,3)),v.setAttribute("color",new L(p,3)),v.setAttribute("aScale",new L(w,1)),v.setAttribute("aLuminosity",new L(f,1)),this.solarBeltPoints=new be(v,Oe({baseSize:6.5,minPixelSize:1.4,maxPixelSize:5.5,diffractionStrength:0,opacity:.55})),i.add(this.solarBeltPoints);const y=new le;y.position.set(2.8*(22/30.07),0,0),i.add(y),this.registerMarkerAnchor({id:"marker_asteroid_belt",label:"Main Asteroid Belt",sublabel:"2.2–3.2 AU · Ceres & Silicates",node:y,layerBandId:"stellar_systems",minLog:10.4,maxLog:14.2,targetLogMeters:11.65,colorCss:"#d6d3d1",physicalRadiusWorldAtOneToOne:2.8*(22/30.07)});const P=new le;P.position.set(38*(22/30.07),0,0),i.add(P),this.registerMarkerAnchor({id:"marker_kuiper_belt",label:"Kuiper Belt & Scattered Disk",sublabel:"30–50 AU · Pluto & Icy Bodies",node:P,layerBandId:"stellar_systems",minLog:10.8,maxLog:14.8,targetLogMeters:12.95,colorCss:"#7dd3fc",physicalRadiusWorldAtOneToOne:38*(22/30.07)});const x=this.isSoftwareGl?450:1600,M=new Float32Array(x*3),B=new Float32Array(x*3),R=new Float32Array(x),T=new Float32Array(x);for(let C=0;C<x;C++){const A=60+Math.pow(m(C*7+1),.85)*80,Y=Math.acos(2*m(C*7+2)-1),ae=m(C*7+3)*Math.PI*2;M[C*3]=A*Math.sin(Y)*Math.cos(ae),M[C*3+1]=A*Math.cos(Y),M[C*3+2]=A*Math.sin(Y)*Math.sin(ae);const k=A<90;S.setHex(k?13630206:14742270),B[C*3]=S.r,B[C*3+1]=S.g,B[C*3+2]=S.b,R[C]=.5+m(C*7+4)*.9,T[C]=.35+m(C*7+5)*.45}const _=new se;_.setAttribute("position",new L(M,3)),_.setAttribute("color",new L(B,3)),_.setAttribute("aScale",new L(R,1)),_.setAttribute("aLuminosity",new L(T,1)),this.solarOortPoints=new be(_,Oe({baseSize:6.8,minPixelSize:1.2,maxPixelSize:4.8,diffractionStrength:0,opacity:.65})),e.add(this.solarOortPoints);const N=new le;return N.position.set(0,0,85),e.add(N),this.registerMarkerAnchor({id:"marker_oort_cloud",label:"Oort Cometary Cloud",sublabel:"2,000–100,000 AU · Spherical Reservoir",node:N,layerBandId:"stellar_systems",minLog:11.2,maxLog:15.2,targetLogMeters:12.95,colorCss:"#38bdf8",physicalRadiusWorldAtOneToOne:85}),this.applySolarSystemRescaler(1),(C,A,Y,ae)=>{Math.abs(Y-this.lastGammaApplied)>.002&&this.applySolarSystemRescaler(Y);const k=fa.find(g=>g.id===this.orbitTimeScaleId)||fa[4];let V=0;this.orbitTimeScaleId!=="paused"&&Number.isFinite(k.earthOrbitDurationSec)&&k.earthOrbitDurationSec>0&&(V=Math.PI*2/k.earthOrbitDurationSec);for(let g=0;g<this.solarPlanets.length;g++){const G=this.solarPlanets[g],W=Math.max(.2,G.semiMajorAu||1),O=V*Math.pow(W,-1.5);G.pivot.rotation.y+=O*C;const F=this.solarMapBlend01>.04;G.orbitLine.visible=ae||Y<.92||F;const D=G.orbitLine.material;if(D&&F){const j=G.capytorioPlanetId===this.focusedCapytorioPlanetId,q=G.capytorioPlanetId?j?.85:.56:.3;D.opacity=Math.max(D.opacity,q*this.solarMapBlend01)}}if(this.solarBeltPoints){const G=V*Math.pow(2.8,-1.5);this.solarBeltPoints.rotation.y+=G*C}if(this.solarOortPoints&&(this.solarOortPoints.rotation.y+=C*.003,this.solarOortPoints.rotation.x+=C*.0015),this.solarCoronaSprite){const g=this.solarCoronaSprite.material;g.opacity=X.clamp(.72+.14*X.clamp(this.fineStructureRatio,.55,2.2),.45,.98)}}}applySolarSystemRescaler(e){this.lastGammaApplied=e;const o=22,a=30.07,i=.00465047/a,r=e>=.995?o*i:o*Math.pow(i,e)*.58;this.solarSunMesh&&this.solarSunMesh.scale.setScalar(Math.max(.0034,r)),this.solarCoronaSprite&&this.solarCoronaSprite.scale.setScalar(Math.max(2.6,r*5.2));for(let n=0;n<this.solarPlanets.length;n++){const c=this.solarPlanets[n],d=o*Math.pow(c.semiMajorAu/a,e),h=c.radiusAu/a,s=e>=.995?o*h:o*Math.pow(h,e)*.44;c.currentOrbitWorldR=d,c.bodyMesh.position.set(d*(1-c.eccentricity),0,0),c.bodyMesh.scale.setScalar(Math.max(1e-5,s)),c.hitProxyMesh.position.copy(c.bodyMesh.position);const t=c.orbitLine.geometry.attributes.position,u=t.array,l=c.baseOrbitPoints;for(let p=0;p<u.length;p+=3)u[p]=l[p]*d,u[p+1]=0,u[p+2]=l[p+2]*d;t.needsUpdate=!0}if(this.solarBeltPoints&&this.solarBeltBaseAu){const n=this.solarBeltPoints.geometry.attributes.position,c=n.array,d=this.solarBeltBaseAu.length/3;for(let h=0;h<d;h++){const s=this.solarBeltBaseAu[h*3],t=this.solarBeltBaseAu[h*3+1],u=this.solarBeltBaseAu[h*3+2],l=o*Math.pow(s/a,e);c[h*3]=Math.cos(t)*l,c[h*3+1]=l*u,c[h*3+2]=Math.sin(t)*l}n.needsUpdate=!0}this.solarOortPoints&&this.solarOortPoints.scale.setScalar(Math.pow(1,e))}populatePlanetarySystemLayer(e){const o=new re;o.rotation.x=.41,e.add(o),this.planetarySystemGroup=o;const a=new re;a.rotation.z=X.degToRad(5.14),o.add(a);const{line:i}=this.createOrbitHairline(Ca,.055,9741240);a.add(i);const r=new re;a.add(r),this.planetaryMoonPivot=r;const n=Yt({sunDir:xe,baseColorHex:9741240,highlandColorHex:15857145}),c=new H(new ye(Aa,this.isSoftwareGl?14:22,14),n);c.position.set(Ca*(1-.055),0,0),r.add(c),this.planetaryMoonMesh=c;const d=this.createSinglePointGlint(15857145,13.5,.46);c.add(d);const h=new re;h.rotation.y=1.85,o.add(h),this.planetaryMinimoonPivot=h;const{line:s}=this.createOrbitHairline(Ga,.02,16436245);o.add(s);const t=new H(new ye(Ba,this.isSoftwareGl?10:16,10),Yt({sunDir:xe,baseColorHex:16436245,highlandColorHex:16707722}));t.position.set(Ga,0,0),h.add(t);const u=this.createSinglePointGlint(16436245,10.5,.36);t.add(u);const{line:l}=this.createOrbitHairline(21,0,3718648);o.add(l);const p=i.material,w=s.material,f=l.material,v=new le;return o.add(v),this.registerMarkerAnchor({id:"marker_capy_earth_globe",label:"Capy-Earth (Habitable)",sublabel:"12,742 km · Primary World",node:v,layerBandId:"planetary_system",minLog:6.8,maxLog:10.5,targetLogMeters:Pa,colorCss:"#34d399",physicalRadiusWorldAtOneToOne:Kt*Math.pow(10,Pa-8.85)}),this.registerMarkerAnchor({id:"marker_capy_moon",label:"Capy-Moon",sublabel:"3,474 km · 384,400 km Orbit",node:c,layerBandId:"planetary_system",minLog:7.2,maxLog:10.5,targetLogMeters:7.85,colorCss:"#94a3b8",physicalRadiusWorldAtOneToOne:Aa}),this.registerMarkerAnchor({id:"marker_planetary_ring_plane",label:"Ring Plane & Minimoon Yuzu-1",sublabel:"Ice & Silicate Ring System",node:t,layerBandId:"planetary_system",minLog:7.4,maxLog:10.2,targetLogMeters:8.85,colorCss:"#facc15",physicalRadiusWorldAtOneToOne:Ba}),(y,P,x,M)=>{r.rotation.y+=y*.018,h.rotation.y+=y*.045,i.visible=!0,s.visible=!0,l.visible=M,p&&(p.opacity=M?.56:.28),w&&(w.opacity=M?.52:.24),f&&(f.opacity=.34)}}createCurvedSurfacePatchGeometry(e,o,a,i){const r=i+1,n=r*r,c=new Float32Array(n*3),d=new Float32Array(n*3),h=new Float32Array(n*3),s=new Float32Array(n*2),t=new E(0,1,0).cross(e);t.lengthSq()<1e-6&&t.set(1,0,0).cross(e),t.normalize();const u=new E().crossVectors(e,t).normalize(),l=Math.tan(a),p=new E;let w=0,f=0;for(let P=0;P<r;P++){const x=P/i,M=(x*2-1)*l;for(let B=0;B<r;B++){const R=B/i,T=(R*2-1)*l;p.set(e.x,e.y,e.z).addScaledVector(t,T).addScaledVector(u,M).normalize(),c[w]=(p.x-e.x)*o,c[w+1]=(p.y-e.y)*o,c[w+2]=(p.z-e.z)*o,d[w]=p.x,d[w+1]=p.y,d[w+2]=p.z,h[w]=p.x,h[w+1]=p.y,h[w+2]=p.z,s[f]=R,s[f+1]=x,w+=3,f+=2}}const v=[];for(let P=0;P<i;P++)for(let x=0;x<i;x++){const M=P*r+x,B=M+1,R=M+r,T=R+1;v.push(M,B,R,B,T,R)}const y=new se;return y.setAttribute("position",new L(c,3)),y.setAttribute("normal",new L(d,3)),y.setAttribute("aSphereDir",new L(h,3)),y.setAttribute("uv",new L(s,2)),y.setIndex(v),y.computeBoundingSphere(),y}populatePlanetGlobeLayer(e){var B;const o=new re;e.add(o),this.planetSurfaceAlignGroup=o;const a=new re;o.add(a),this.planetGlobeContainer=a;const i=Kt,r=Xt(xe,{sanctuaryDir:_e,forestDir:et,anchorEast:aa,anchorSouth:_a});this.nauvisPlanetTex&&this.syncNauvisPyramidUniformsOnMaterial(r,1),this.planetGlobeMat=r;const n=new H(new ye(i,this.isSoftwareGl?32:96,this.isSoftwareGl?22:64),r);a.add(n),this.planetGlobeMesh=n;const c=Ma(xe,{sanctuaryDir:_e});this.planetCloudSphereMat=c;const d=new H(new ye(i*1.005,this.isSoftwareGl?28:52,this.isSoftwareGl?18:34),c);a.add(d),this.planetCloudMesh=d;const h=wa({sunDir:xe,rayleighColor:new me(.2,.6,1),intensity:1.85});this.planetRayleighMat=h,this.atmosphereRayleighMat=h;const s=new H(new ye(i*1.018,this.isSoftwareGl?28:52,this.isSoftwareGl?18:34),h);a.add(s),this.planetRayleighMesh=s;const t=Zt({innerRadius:i*1.65,outerRadius:i*2.85,planetRadius:i,sunDir:xe}),u=new H(new Mt(i*1.65,i*2.85,this.isSoftwareGl?36:64),t);u.rotation.x=Math.PI*.5,u.visible=((B=this.pendingProceduralBiome)==null?void 0:B.ringSystemEnabled)??!1,a.add(u),this.planetaryRingMesh=u;const l=this.createSinglePointGlint(this.nauvisPlanetAvgColorHex??3718648,17.5,.72);l.visible=!1,a.add(l),this.planetOrbitalGlint=l;const p=new le;p.position.copy(_e).multiplyScalar(i),a.add(p);const w=this.createSinglePointGlint(16096779,13.5,.42);w.position.copy(_e).multiplyScalar(i*1.002),a.add(w),this.registerMarkerAnchor({id:"marker_capytorio_continent",label:"Capytorio Industrial Continent",sublabel:"Near Hemisphere · 22.5°N 42.0°E",node:p,layerBandId:"planet",minLog:4.8,maxLog:8.2,targetLogMeters:4.9,colorCss:"#f59e0b",physicalRadiusWorldAtOneToOne:.15});const f=new le;f.position.copy(et).multiplyScalar(i),a.add(f);const v=this.createSinglePointGlint(3462041,13.5,.42);v.position.copy(et).multiplyScalar(i*1.002),a.add(v),this.registerMarkerAnchor({id:"marker_sanctuary_landmass",label:"Forest World · Capybara Sanctuary",sublabel:"Far Hemisphere · 22.5°N 138.0°W (Orbit Access)",node:f,layerBandId:"planet",minLog:4.8,maxLog:8.2,targetLogMeters:4.9,colorCss:"#34d399",physicalRadiusWorldAtOneToOne:.15});const y=new re;y.position.copy(_e).multiplyScalar(i),o.add(y),this.planetSurfaceAnchorGroup=y,this.planetLodMats=[];const P=this.isSoftwareGl?36:68,x=(R,T,_,N)=>{const C=Xt(xe,{useSphereDirAttr:!0,sanctuaryDir:_e,forestDir:et});this.nauvisPlanetTex&&(C.uniforms.uNauvisMap.value=this.nauvisPlanetTex,C.uniforms.uNauvisBlend.value=1),C.polygonOffset=!0,C.polygonOffsetFactor=N,C.polygonOffsetUnits=N;const A=this.createCurvedSurfacePatchGeometry(_e,R,T,_),Y=new H(A,C);return Y.visible=!1,y.add(Y),this.planetLodMats.push(C),Y};this.planetLod1Mesh=x(i,.4,P,-1),this.planetLod2Mesh=x(i,.075,P,-2),this.planetLod3Mesh=x(i,.014,this.isSoftwareGl?32:64,-3),this.planetCloudPatchMeshes=[],this.planetCloudPatchMats=[],this.atmosphereCloudMats=[];const M=[1.005,1.01];for(let R=0;R<M.length;R++){const T=Ma(xe,{useSphereDirAttr:!0,sanctuaryDir:_e,doubleSide:!0}),_=this.createCurvedSurfacePatchGeometry(_e,i*M[R],.42,this.isSoftwareGl?24:44),N=new H(_,T);N.visible=!1,N.renderOrder=3+R,y.add(N),this.planetCloudPatchMeshes.push(N),this.planetCloudPatchMats.push(T),this.atmosphereCloudMats.push(T)}return R=>{u.visible&&(u.rotation.z+=R*.003)}}populateAtmosphereLayer(e){const o=new le;o.position.set(0,0,0),e.add(o),this.registerMarkerAnchor({id:"marker_sanctuary_archipelago",label:"Capybara Forest Archipelago",sublabel:"Atmospheric Entry · 6.3 m",node:o,layerBandId:"atmosphere",minLog:3.5,maxLog:6.5,targetLogMeters:.8,colorCss:"#34d399",physicalRadiusWorldAtOneToOne:.001});const a=this.isSoftwareGl?14:22,i=4,r=new ye(2.4,12,8),n=new ne({color:16777215,emissive:14870768,emissiveIntensity:.28,roughness:.95,transparent:!0,opacity:.58,depthWrite:!1}),c=new Be(r,n,a*i);let d=0;for(let h=0;h<a;h++){const s=h/a*Math.PI*2+m(h*11+3)*.22,t=22+m(h*17+5)*28,u=Math.cos(s)*t,l=Math.sin(s)*t,w=l>12&&Math.abs(u)<16?u>=0?u+16:u-16:u,f=1.8+m(h*13+7)*5.2;for(let v=0;v<i;v++){const y=(v-1.5)*3.2+(m(d*5+1)-.5)*1.8,P=(m(d*9+2)-.5)*3,x=(v===1||v===2?.75:0)+(m(d*3+4)-.5)*.6,M=(v===1||v===2?1.95:1.35)+m(d*7+3)*.65,B=.44+m(d*13+6)*.22;I.position.set(w+y,f+x,l+P),I.scale.set(M,B,M*.85),I.rotation.set(0,s,0),I.updateMatrix(),c.setMatrixAt(d++,I.matrix)}}return c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),e.add(c),h=>{c.rotation.y+=h*.004}}populateLandMassesLayer(e){const o=this.isSoftwareGl?32:48,a=[0,2.8,6.2,10.5,16,22.5,30,39,50,64],i=[],r=[],n=[],c=new me(4694856),d=new me(2651190),h=new me(2054445),s=new me(5397608),t=new me(14412542),u=new me;for(let k=0;k<a.length;k++){const V=a[k];for(let g=0;g<o;g++){const G=g/o*Math.PI*2,W=Math.cos(G)*V,O=Math.sin(G)*V,F=Math.sin(G*5+.6)*.45+Math.cos(G*9-1.2)*.32+Math.sin(G*3+V*.09)*.23,D=Math.exp(-Math.pow((G-.68)*2.4,2));let j=-.8;if(V>9){const q=Math.min(1,(V-9)/38);j+=q*q*11.5*(.55+.55*Math.max(0,F))*(1-D*.72)}if(i.push(W,j,O),V<5.5?u.copy(c).lerp(d,V/5.5):j<3.6?u.copy(d).lerp(h,Math.min(1,(V-5.5)/22)):j<7.2?u.copy(h).lerp(s,Math.min(1,(j-3.6)/3.6)):u.copy(s).lerp(t,Math.min(1,(j-7.2)/3.2)),r.push(u.r,u.g,u.b),k<a.length-1){const q=(g+1)%o,U=k*o+g,we=k*o+q,Ce=(k+1)*o+g,Xe=(k+1)*o+q;n.push(U,we,Ce,we,Xe,Ce)}}}const l=new se;l.setAttribute("position",new Ke(i,3)),l.setAttribute("color",new Ke(r,3)),l.setIndex(n),l.computeVertexNormals();const p=new H(l,new ne({vertexColors:!0,roughness:.9,metalness:0,side:De}));e.add(p);const w=this.isSoftwareGl?64:120,f=new Ut(1.15,1),v=new ne({color:2520372,roughness:.88}),y=new Be(f,v,w);for(let k=0;k<w;k++){const V=m(k*19+3)*Math.PI*2,g=5.2+Math.pow(m(k*23+7),.82)*20,G=Math.cos(V)*g,W=Math.sin(V)*g,O=g>9?Math.min(1,(g-9)/38):0,F=Math.sin(V*5+.6)*.45+Math.cos(V*9-1.2)*.32+Math.sin(V*3+g*.09)*.23,D=Math.exp(-Math.pow((V-.68)*2.4,2)),j=-.75+O*O*11.5*(.55+.55*Math.max(0,F))*(1-D*.72),q=.85+m(k*7+2)*1.15;I.position.set(G,j+.32*q,W),I.scale.set(q*1.2,q*.52,q*1.2),I.rotation.set(0,V,0),I.updateMatrix(),y.setMatrixAt(k,I.matrix),S.setHex(k%3===0?2984508:k%2===0?2256434:1725994),y.setColorAt(k,S)}y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),y.computeBoundingSphere(),e.add(y);const P=[new E(38,-.58,30),new E(21,-.58,16.5),new E(9.5,-.58,6.8),new E(6.8,-.58,-1.8),new E(12.5,-.58,-14),new E(26,-.58,-32)],x=new dt(P),M=28,B=[],R=[];for(let k=0;k<=M;k++){const V=k/M,g=x.getPoint(V),G=x.getTangent(V),W=-G.z,O=G.x,F=1.65+Math.sin(V*Math.PI)*.85;if(B.push(g.x-W*F,g.y,g.z-O*F),B.push(g.x+W*F,g.y,g.z+O*F),k<M){const D=k*2;R.push(D,D+1,D+2,D+1,D+3,D+2)}}const T=new se;T.setAttribute("position",new Ke(B,3)),T.setIndex(R),T.computeVertexNormals();const _=new H(T,new ne({color:3718648,emissive:223649,emissiveIntensity:.14,roughness:.2,metalness:.15,side:De}));e.add(_);const N=this.isSoftwareGl?10:16,C=3,A=new ye(1.85,12,8),Y=new ne({color:16777215,emissive:14870768,emissiveIntensity:.2,roughness:.95,transparent:!0,opacity:.48,depthWrite:!1}),ae=new Be(A,Y,N*C);for(let k=0;k<N;k++){const V=k/N*Math.PI*2+m(k*7+3)*.24,g=38+m(k*11+5)*18,G=12.5+m(k*13+7)*4.5,W=Math.cos(V)*g,O=Math.sin(V)*g;for(let F=0;F<C;F++){const D=k*C+F,j=(F-1)*3.1+(m(D*5+1)-.5)*1.4,q=(m(D*9+2)-.5)*2.2,U=(F===1?.65:0)+(m(D*3+4)-.5)*.5,we=(F===1?1.85:1.35)+m(D*17+3)*.55,Ce=.52+m(D*13+6)*.22;I.position.set(W+j,G+U,O+q),I.scale.set(we,Ce,we*.85),I.rotation.set(0,V,0),I.updateMatrix(),ae.setMatrixAt(D,I.matrix)}}return ae.instanceMatrix.needsUpdate=!0,ae.computeBoundingSphere(),e.add(ae),k=>{ae.rotation.y+=k*.006}}populateEcosystemsLayer(e){this.ecosystemMeadowMat=new ne({color:2522425,roughness:.86}),this.ecosystemRiverMat=new ne({color:3718648,emissive:223649,emissiveIntensity:.14,roughness:.2,metalness:.16,side:De});const o=this.isSoftwareGl?28:44,a=[0,3.5,7.5,13,21,32,46,62],i=[],r=[],n=[],c=new me(5023300),d=new me(2452530),h=new me(1789479),s=new me;for(let G=0;G<a.length;G++){const W=a[G];for(let O=0;O<o;O++){const F=O/o*Math.PI*2,D=Math.cos(F)*W,j=Math.sin(F)*W,q=W>18?(Math.sin(F*4+W*.08)*.5+.5)*Math.min(4.8,(W-18)*.11):0;if(i.push(D,q-.55,j),W<7.5?s.copy(c).lerp(d,W/7.5):s.copy(d).lerp(h,Math.min(1,(W-7.5)/36)),r.push(s.r,s.g,s.b),G<a.length-1){const U=(O+1)%o,we=G*o+O,Ce=G*o+U,Xe=(G+1)*o+O,ft=(G+1)*o+U;n.push(we,Ce,Xe,Ce,ft,Xe)}}}const t=new se;t.setAttribute("position",new Ke(i,3)),t.setAttribute("color",new Ke(r,3)),t.setIndex(n),t.computeVertexNormals();const u=new H(t,new ne({vertexColors:!0,roughness:.9,side:De}));e.add(u);const l=[new E(24,-.45,22),new E(12.5,-.45,10.2),new E(6.2,-.45,3.8),new E(8.5,-.45,-5.5),new E(18,-.45,-20)],p=new dt(l),w=22,f=[],v=[];for(let G=0;G<=w;G++){const W=G/w,O=p.getPoint(W),F=p.getTangent(W),D=-F.z,j=F.x,q=1.45;if(f.push(O.x-D*q,O.y,O.z-j*q),f.push(O.x+D*q,O.y,O.z+j*q),G<w){const U=G*2;v.push(U,U+1,U+2,U+1,U+3,U+2)}}const y=new se;y.setAttribute("position",new Ke(f,3)),y.setIndex(v),y.computeVertexNormals(),e.add(new H(y,this.ecosystemRiverMat));const P=[new E(-14,-.46,20),new E(-4.5,-.46,8.2),new E(0,-.45,0),new E(-1.2,-.46,-12),new E(2.5,-.46,-24)],x=new dt(P),M=[],B=[];for(let G=0;G<=20;G++){const W=G/20,O=x.getPoint(W),F=x.getTangent(W),D=-F.z,j=F.x,q=.65;if(M.push(O.x-D*q,O.y,O.z-j*q),M.push(O.x+D*q,O.y,O.z+j*q),G<20){const U=G*2;B.push(U,U+1,U+2,U+1,U+3,U+2)}}const R=new se;R.setAttribute("position",new Ke(M,3)),R.setIndex(B),R.computeVertexNormals(),e.add(new H(R,new ne({color:14071932,roughness:.92,side:De})));const T=new Qe(.18,.3,1.5,6),_=new ne({color:7029286,roughness:.92}),N=new Ut(1.35,1),C=new Et(1.1,2.6,7),A=this.isSoftwareGl?68:140,Y=this.isSoftwareGl?56:110,ae=new Be(T,_,A),k=new Be(N,this.ecosystemMeadowMat,A),V=new Be(T,_,Y),g=new Be(C,this.ecosystemMeadowMat,Y);for(let G=0;G<A;G++){const W=m(G*17+1)*Math.PI*2,O=5.2+Math.pow(m(G*19+3),.85)*32,F=Math.cos(W)*O,D=Math.sin(W)*O,j=F>4.5&&F<16&&D>-4&&D<14?2.8:0,q=F+j,U=.72+m(G*7+5)*.72,we=-.5+(O>18?Math.min(3,(O-18)*.06):0);I.position.set(q,we+.7*U,D),I.scale.set(U,U,U),I.rotation.set(0,W,0),I.updateMatrix(),ae.setMatrixAt(G,I.matrix),I.position.set(q,we+2*U,D),I.scale.set(U*1.15,U*.86,U*1.15),I.updateMatrix(),k.setMatrixAt(G,I.matrix),S.setHex(G%4===0?5023300:G%3===0?3050300:2322226),k.setColorAt(G,S)}for(let G=0;G<Y;G++){const W=m(G*23+11)*Math.PI*2,O=8.5+m(G*29+7)*36,F=Math.cos(W)*O,D=Math.sin(W)*O,j=.8+m(G*13+4)*.75,q=-.5+(O>18?Math.min(3.5,(O-18)*.08):0);I.position.set(F,q+.65*j,D),I.scale.set(j*.9,j,j*.9),I.rotation.set(0,W,0),I.updateMatrix(),V.setMatrixAt(G,I.matrix),I.position.set(F,q+2.2*j,D),I.scale.set(j,j*1.15,j),I.updateMatrix(),g.setMatrixAt(G,I.matrix),S.setHex(G%3===0?1467700:1988145),g.setColorAt(G,S)}return ae.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),g.instanceColor&&(g.instanceColor.needsUpdate=!0),ae.computeBoundingSphere(),k.computeBoundingSphere(),V.computeBoundingSphere(),g.computeBoundingSphere(),e.add(ae,k,V,g),()=>{}}populateForestCanopyMotesLayer(e,o){const a=new re;a.position.y=-.82,e.add(a);const i=new H(new no(21.5,36),new ne({color:3897922,roughness:.92,metalness:0}));i.rotation.x=-Math.PI/2,i.position.y=-.02,a.add(i);const r=new H(new Mt(18.5,46,40),new ne({color:2383154,roughness:.95,metalness:0}));r.rotation.x=-Math.PI/2,r.position.y=-.05,a.add(r);const n=new Qe(.42,.72,1,7),c=new ne({color:7029286,roughness:.94}),d=new Ut(2.35,1),h=new Et(1.9,4.4,7),s=new ne({color:2785079,roughness:.84}),t=this.isSoftwareGl?24:44,u=this.isSoftwareGl?18:34,l=new Be(n,c,t),p=new Be(d,s,t),w=new Be(n,c,u),f=new Be(h,s,u);for(let M=0;M<t;M++){const B=M/t*Math.PI*2+m(M*11+3)*.25,R=16.5+m(M*17+5)*24,T=Math.cos(B)*R,_=Math.sin(B)*R,N=_>2.5&&Math.abs(T)<14.5?T>=0?T+14.5:T-14.5:T,C=.85+m(M*7+2)*.55,A=6.2*C;I.position.set(N,A*.5,_),I.scale.set(C,A,C),I.rotation.set(0,B,0),I.updateMatrix(),l.setMatrixAt(M,I.matrix),I.position.set(N,A+.65*C,_),I.scale.set(C*1.15,C*.78,C*1.15),I.updateMatrix(),p.setMatrixAt(M,I.matrix),S.setHex(M%3===0?3905090:M%2===0?2520372:1924651),p.setColorAt(M,S)}for(let M=0;M<u;M++){const B=M/u*Math.PI*2+m(M*23+7)*.3,R=19+m(M*29+11)*26,T=Math.cos(B)*R,_=Math.sin(B)*R,N=_>2.5&&Math.abs(T)<15.5?T>=0?T+15.5:T-15.5:T,C=.9+m(M*13+4)*.65,A=5.4*C;I.position.set(N,A*.5,_),I.scale.set(C*.85,A,C*.85),I.rotation.set(0,B,0),I.updateMatrix(),w.setMatrixAt(M,I.matrix),I.position.set(N,A+1.4*C,_),I.scale.set(C,C*1.15,C),I.updateMatrix(),f.setMatrixAt(M,I.matrix),S.setHex(M%2===0?1467700:1988145),f.setColorAt(M,S)}l.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),f.instanceColor&&(f.instanceColor.needsUpdate=!0),l.computeBoundingSphere(),p.computeBoundingSphere(),w.computeBoundingSphere(),f.computeBoundingSphere(),a.add(l,p,w,f);const v=this.isSoftwareGl?28:64,y=new Float32Array(v*3);for(let M=0;M<v;M++)y[M*3]=(m(M*3+1)-.5)*18,y[M*3+1]=m(M*3+2)*6.5,y[M*3+2]=(m(M*3+3)-.5)*18;const P=new se;P.setAttribute("position",new L(y,3));const x=new be(P,new ro({map:o,color:16707722,size:.32,opacity:.55,blending:ce,depthWrite:!1}));return a.add(x),M=>{x.rotation.y+=M*.06}}populateLeafAndFurMicroLayer(e,o,a){let i=!1;return Xa(async()=>{const{buildForestMicroDiorama:r}=await import("./ForestMicroDioramaBuilder-CKkXpOM-.js");return{buildForestMicroDiorama:r}},__vite__mapDeps([0,1,2]),import.meta.url).then(({buildForestMicroDiorama:r})=>{if(i||!o.parent)return;i=!0;const n=r(o,a,this.isSoftwareGl,this.activeForestSpecimenId);this.forestDiorama=n,e.materials=this.collectLayerMaterials(o),n.setActiveSpecimen(this.activeForestSpecimenId)}),(r,n)=>{var c;(c=this.forestDiorama)==null||c.tick(r,n)}}populateBiologicalCellsLayer(e){const o=new ne({color:1096065,emissive:413243,emissiveIntensity:.42,roughness:.32,opacity:.55}),a=5.6,i=[[0,0],[9.9,0],[-9.9,0],[4.95,8.55],[-4.95,8.55],[4.95,-8.55],[-4.95,-8.55]];for(let h=0;h<i.length;h++){const[s,t]=i[h],u=new H(new Qe(a,a,3.8,6,1,!0),o);u.position.set(s,0,t),e.add(u)}const r=new ne({color:8490232,emissive:4405450,emissiveIntensity:.55,roughness:.28,transparent:!0}),n=new H(new ye(2.2,24,24),r);this.cellNucleusMesh=n,this.cellNucleusMat=r,e.add(n);const c=new re,d=new ne({color:2278750,emissive:1332013,emissiveIntensity:.48,roughness:.28});for(let h=0;h<16;h++){const s=h/16*Math.PI*2,t=new H(new ye(.56,14,14),d);t.scale.set(1.55,.58,.95),t.position.set(Math.cos(s)*3.9,Math.sin(s*2)*.45,Math.sin(s)*3.9),t.rotation.y=-s,c.add(t)}return e.add(c),e.rotation.x=.58,this.registerMarkerAnchor({id:"marker_cell_dna_chromatin",label:"Chromatin DNA Helix",sublabel:"3.4 nm Pitch · Inside Nucleus",node:n,layerBandId:"biological_cells",minLog:-8,maxLog:-3.6,targetLogMeters:-8.47,colorCss:"#2dd4bf",physicalRadiusWorldAtOneToOne:.002}),h=>{c.rotation.y+=h*.3}}ensureChromatinBridgeBuilt(){if(this.chromatinBridgeGroup)return;const e=new re;e.name="scale_bridge_chromatin_nucleosome",e.visible=!1,e.matrixWorldAutoUpdate=!1,e.rotation.z=.24,ht(e),this.rootGroup.add(e),this.chromatinBridgeGroup=e,this.chromatinBridgeMats.length=0,this.glowCoolTex||(this.glowCoolTex=this.createSoftRadialTexture("rgba(235,248,255,1)","rgba(56,189,248,0.38)"),this.glowCoolTex.userData.sharedAsset=!0);const o=this.glowCoolTex,a=new Re({map:o,color:3718648,opacity:.42,transparent:!0,blending:ce,depthWrite:!1}),i=new Le(a);i.scale.setScalar(24),e.add(i),this.chromatinBridgeMats.push({mat:a,baseOpacity:.42,defaultDepthWrite:!1});const r=this.isSoftwareGl?28:44,n=26,c=5.4,d=4.5,h=new Qe(.72,.72,.48,12),s=new ne({color:6514417,emissive:3616931,emissiveIntensity:.52,roughness:.28,transparent:!0,opacity:.96}),t=new Be(h,s,r),u=[];for(let v=0;v<r;v++){const y=v/(r-1),P=y*Math.PI*2*d,x=(y-.5)*n,M=c*(.88+.14*Math.sin(y*Math.PI*3)),B=Math.cos(P)*M,R=Math.sin(P)*M;u.push(new E(B,x,R)),I.position.set(B,x,R),I.rotation.set(.35,-P,Math.PI*.5+.22),I.scale.setScalar(.92+.16*Math.sin(v*1.7)),I.updateMatrix(),t.setMatrixAt(v,I.matrix),S.setHex(v%3===0?8490232:v%2===0?3718648:3003583),t.setColorAt(v,S)}t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.computeBoundingSphere(),e.add(t),this.chromatinBridgeMats.push({mat:s,baseOpacity:.96,defaultDepthWrite:!0});const l=new dt(u),p=new lo(l,this.isSoftwareGl?64:112,.2,8,!1),w=new ne({color:3003583,emissive:889992,emissiveIntensity:.62,roughness:.24,transparent:!0,opacity:.92}),f=new H(p,w);e.add(f),this.chromatinBridgeMats.push({mat:w,baseOpacity:.92,defaultDepthWrite:!0})}populateDnaHelixLayer(e,o){const a=new re;a.rotation.z=.28,e.add(a);const i=new Le(new Re({map:o,color:3003583,opacity:.44,blending:ce,depthWrite:!1}));i.scale.setScalar(26),e.add(i);const r=this.isSoftwareGl?28:44,n=38,c=5.4,d=new ne({color:3718648,emissive:223649,emissiveIntensity:.45,roughness:.24,transparent:!0}),h=new ne({color:16020150,emissive:10295117,emissiveIntensity:.45,roughness:.24,transparent:!0}),t=[3462041,16498468,6333946,16007006].map(p=>new ne({color:p,emissive:p,emissiveIntensity:.34,roughness:.32,transparent:!0})),u=new ye(.72,12,12),l=new Qe(.22,.22,c*.92,8);for(let p=0;p<r;p++){const f=(p/(r-1)-.5)*n,v=p*(Math.PI*2/10.5),y=v+2.42,P=Math.cos(v)*c,x=Math.sin(v)*c,M=Math.cos(y)*c,B=Math.sin(y)*c,R=new H(u,d);R.position.set(P,f,x);const T=new H(u,h);T.position.set(M,f,B),a.add(R,T),ee.set(M-P,0,B-x);const _=ee.length();ee.normalize();const N=new H(l,t[p%4]);N.position.set(P+ee.x*_*.25,f,x+ee.z*_*.25),N.quaternion.setFromUnitVectors(mt,ee),N.scale.set(1,_*.48/(c*.92),1);const C=new H(l,t[(p+2)%4]);C.position.set(P+ee.x*_*.75,f,x+ee.z*_*.75),C.quaternion.copy(N.quaternion),C.scale.copy(N.scale),a.add(N,C)}return p=>{a.rotation.y+=p*.42}}populateAtomicOrbitalsLayer(e,o){this.atomicNuclearClusterGroup=new re;const a=new H(new ye(1,16,16),new $e({color:16478597}));this.atomicNuclearClusterGroup.add(a),e.add(this.atomicNuclearClusterGroup);const i=this.createSinglePointGlint(16007006,11,.45);e.add(i);const r=new le;e.add(r),this.registerMarkerAnchor({id:"marker_c12_nucleus",label:"Carbon-12 Nucleus",sublabel:"5.4 fm · 1/63,000 of Atom",node:r,layerBandId:"atomic_orbitals",minLog:-13.8,maxLog:-9,targetLogMeters:-14.27,colorCss:"#f43f5e",physicalRadiusWorldAtOneToOne:3e-4});const n=this.isSoftwareGl?1100:3800,c=new Float32Array(n*3),d=new Float32Array(n*3),h=new Float32Array(n),s=new Float32Array(n);for(let l=0;l<n;l++){const p=l%6;let w=0,f=0,v=0;if(p<2){const y=Math.pow(m(l*5+1),.65)*3.8,P=Math.acos(2*m(l*5+2)-1),x=m(l*5+3)*Math.PI*2;w=y*Math.sin(P)*Math.cos(x),f=y*Math.cos(P),v=y*Math.sin(P)*Math.sin(x),S.setRGB(.95,.88,.55)}else{const y=l%3,P=m(l*5+4)<.5?-1:1,x=4.2+Math.pow(m(l*5+1),.75)*14.2,M=(1.2+x*.28)*(m(l*5+2)+m(l*5+3)-1),B=(1.2+x*.28)*(m(l*7+1)+m(l*7+2)-1);y===0?(w=P*x,f=M,v=B,S.setRGB(.22,.74,.98)):y===1?(w=M,f=P*x,v=B,S.setRGB(.5,.55,.98)):(w=M,f=B,v=P*x,S.setRGB(.18,.84,.75))}c[l*3]=w,c[l*3+1]=f,c[l*3+2]=v,d[l*3]=S.r,d[l*3+1]=S.g,d[l*3+2]=S.b,h[l]=.85+m(l*3+3)*1.1,s[l]=.35+m(l*3+4)*.45}const t=new se;t.setAttribute("position",new L(c,3)),t.setAttribute("color",new L(d,3)),t.setAttribute("aScale",new L(h,1)),t.setAttribute("aLuminosity",new L(s,1)),this.atomicCloudPoints=new be(t,Oe({baseSize:22,maxPixelSize:28,diffractionStrength:0,opacity:.9})),e.add(this.atomicCloudPoints);const u=new Le(new Re({map:o,color:3718648,opacity:.52,blending:ce,depthWrite:!1}));return u.scale.setScalar(30),this.atomicOrbitalsWaveHalo=u,e.add(u),this.electronMarkers=[],(l,p,w)=>{const f=X.clamp(this.fineStructureRatio,.55,2.3),v=X.clamp(1/f,.45,2.2);if(e.rotation.y+=l*.14*f,this.atomicCloudPoints&&this.atomicCloudPoints.scale.setScalar(v),u.scale.setScalar(26*v),this.atomicNuclearClusterGroup){const y=19*Math.pow(15882343598621413e-21,w);this.atomicNuclearClusterGroup.scale.setScalar(Math.max(3e-4,y))}}}populateAtomicNucleusLayer(e,o){const a=new ne({color:16007006,emissive:10424889,emissiveIntensity:.62,roughness:.18,metalness:.12}),i=new ne({color:3718648,emissive:481669,emissiveIntensity:.62,roughness:.18,metalness:.12}),r=new ye(2.65,this.isSoftwareGl?18:28,20),n=(1+Math.sqrt(5))/2,c=[[0,1,n],[0,-1,n],[0,1,-n],[0,-1,-n],[1,n,0],[-1,n,0],[1,-n,0],[-1,-n,0],[n,0,1],[-n,0,1],[n,0,-1],[-n,0,-1]];this.nucleonMeshes=[];for(let s=0;s<c.length;s++){const t=new E(c[s][0],c[s][1],c[s][2]).multiplyScalar(2.52),u=new H(r,s%2===0?a:i);u.position.copy(t),e.add(u),this.nucleonMeshes.push({mesh:u,basePos:t,phase:s*.85})}const d=new Le(new Re({map:o,color:16478597,opacity:.45,blending:ce,depthWrite:!1}));d.scale.setScalar(20),e.add(d);const h=new le;return e.add(h),this.registerMarkerAnchor({id:"marker_valence_quarks",label:"u-u-d Valence Quarks",sublabel:"10^-18 m · QCD Confinement",node:h,layerBandId:"atomic_nucleus",minLog:-17.5,maxLog:-13.8,targetLogMeters:-18,colorCss:"#c084fc",physicalRadiusWorldAtOneToOne:.004}),(s,t)=>{e.rotation.y+=s*.32;for(let u=0;u<this.nucleonMeshes.length;u++){const l=this.nucleonMeshes[u],p=1+Math.sin(t*9+l.phase)*.06;l.mesh.position.copy(l.basePos).multiplyScalar(p)}}}populateQuarksGluonsLayer(e,o){const a=this.createSinglePointGlint(12616956,16,.55);e.add(a);const i=new H(new ye(14,32,24),wa({sunDir:xe,rayleighColor:new me(.55,.36,.96),intensity:.95}));e.add(i);const r=[{angle:0,hex:16007006},{angle:Math.PI*2/3,hex:2278750},{angle:Math.PI*4/3,hex:3718648}],n=jt(.85);this.quarkMeshes=[];for(let c=0;c<r.length;c++){const d=r[c],h=new E(Math.cos(d.angle)*7.8,Math.sin(d.angle)*7.8,0),s=new H(new ye(1.15,20,20),new $e({color:16777215}));s.position.copy(h);const t=new Le(new Re({map:o,color:d.hex,opacity:.92,blending:ce,depthWrite:!1}));t.scale.setScalar(8.2),s.add(t),e.add(s);const u=new H(new ze(1.6,1,1,10),n);e.add(u),this.quarkMeshes.push({mesh:s,basePos:h,tube:u,phase:c*2.1})}return(c,d)=>{e.rotation.z+=c*.25,e.rotation.y+=c*.2;for(let h=0;h<this.quarkMeshes.length;h++){const s=this.quarkMeshes[h];s.mesh.position.set(s.basePos.x+Math.sin(d*6+s.phase)*1.1,s.basePos.y+Math.cos(d*5.4+s.phase)*1.1,Math.sin(d*6.8+s.phase)*1.2);const t=s.mesh.position.length();s.tube.position.copy(s.mesh.position).multiplyScalar(.5),ee.copy(s.mesh.position).normalize(),s.tube.quaternion.setFromUnitVectors(mt,ee),s.tube.scale.set(1+Math.sin(d*12+s.phase)*.2,t,1)}}}populateSingleElectronLayer(e,o){const a=this.createSinglePointGlint(14742270,28,.92);e.add(a);const i=new Le(new Re({map:o,color:2282478,opacity:.52,blending:ce,depthWrite:!1}));i.scale.setScalar(13),this.singleElectronHalo=i,e.add(i);const r=this.isSoftwareGl?600:2200,n=new Float32Array(r*3),c=new Float32Array(r*3),d=new Float32Array(r),h=new Float32Array(r);for(let u=0;u<r;u++){const l=u/r*Math.PI*2,p=m(u*5+1)*Math.PI*2,w=2.4*Math.pow(m(u*5+2),.6),f=7.2;n[u*3]=(f+w*Math.cos(p))*Math.cos(l),n[u*3+1]=w*Math.sin(p)*1.4,n[u*3+2]=(f+w*Math.cos(p))*Math.sin(l),S.setHSL(.52+.08*Math.sin(l*2),.92,.68),c[u*3]=S.r,c[u*3+1]=S.g,c[u*3+2]=S.b,d[u]=.75+m(u*5+3)*1.1,h[u]=.55}const s=new se;s.setAttribute("position",new L(n,3)),s.setAttribute("color",new L(c,3)),s.setAttribute("aScale",new L(d,1)),s.setAttribute("aLuminosity",new L(h,1));const t=new be(s,Oe({baseSize:16,maxPixelSize:24,diffractionStrength:0,opacity:.92}));return t.rotation.x=.35,this.singleElectronTorus=t,e.add(t),(u,l)=>{const p=X.clamp(this.fineStructureRatio,.55,2.3),w=X.clamp(1/Math.sqrt(p),.72,1.35);t.scale.setScalar(w),t.rotation.y+=u*1.4*p,i.scale.setScalar((10.5+Math.sin(l*5*p)*.8)*w)}}populateSinglePhotonLayer(e,o){const a=this.isSoftwareGl?64:128;this.photonElectricPositions=new Float32Array(a*3),this.photonMagneticPositions=new Float32Array(a*3);const i=new se;i.setAttribute("position",new L(this.photonElectricPositions,3));const r=new se;r.setAttribute("position",new L(this.photonMagneticPositions,3)),this.photonElectricLine=new Wt(i,new Ht({color:16638023,transparent:!0,opacity:.95,blending:ce})),this.photonMagneticLine=new Wt(r,new Ht({color:3718648,transparent:!0,opacity:.95,blending:ce})),e.add(this.photonElectricLine,this.photonMagneticLine),this.photonVectorGroup=new re;const n=28,c=new Qe(.08,.08,1,6),d=new $e({color:16707722,transparent:!0,opacity:.88,blending:ce,depthWrite:!1}),h=new $e({color:3718648,transparent:!0,opacity:.88,blending:ce,depthWrite:!1});for(let u=0;u<n;u++){const l=u/(n-1)-.5,p=l*28,w=new H(c,d);w.position.set(p,0,0),w.userData.barNormX=l,w.userData.isElectric=!0;const f=new H(c,h);f.position.set(p,0,0),f.rotation.x=Math.PI/2,f.userData.barNormX=l,f.userData.isElectric=!1,this.photonVectorGroup.add(w,f)}e.add(this.photonVectorGroup);const s=this.createSinglePointGlint(16707722,24,.65);e.add(s);const t=new Le(new Re({map:o,color:16710083,transparent:!0,opacity:.92,blending:ce,depthWrite:!1}));return t.scale.setScalar(12),this.singlePhotonCore=t,e.add(t),e.rotation.y=-.35,e.rotation.x=.22,this.updatePhotonWavePacket(0),(u,l)=>{this.updatePhotonWavePacket(l)}}updatePhotonWavePacket(e){if(!this.photonElectricPositions||!this.photonMagneticPositions||!this.photonElectricLine||!this.photonMagneticLine)return;const o=this.photonElectricPositions.length/3,a=X.clamp(this.fineStructureRatio,.55,2.3),i=26*X.clamp(.75+.25*a,.65,1.65),r=X.clamp(.82+.18*a,.7,1.35),n=-e*(8.5*(.8+.2*a));for(let c=0;c<o;c++){const d=c/(o-1)-.5,h=d*30,s=Math.exp(-d*d*14)*7.8*r,t=Math.sin(d*i+n)*s;this.photonElectricPositions[c*3]=h,this.photonElectricPositions[c*3+1]=t,this.photonElectricPositions[c*3+2]=0,this.photonMagneticPositions[c*3]=h,this.photonMagneticPositions[c*3+1]=0,this.photonMagneticPositions[c*3+2]=t}if(this.photonElectricLine.geometry.attributes.position.needsUpdate=!0,this.photonMagneticLine.geometry.attributes.position.needsUpdate=!0,this.photonVectorGroup){const c=this.photonVectorGroup.children;for(let d=0;d<c.length;d++){const h=c[d],s=h.userData.barNormX,t=Math.exp(-s*s*14)*7.8*r,u=Math.sin(s*i+n)*t,l=Math.max(.05,Math.abs(u));h.userData.isElectric?(h.position.y=u*.5,h.scale.set(1,l,1)):(h.position.z=u*.5,h.scale.set(1,l,1))}}}populatePlanckQuantumFoamLayer(e,o){const a=this.isSoftwareGl?20:36,i=new ze(36,36,a,a);i.rotateX(-Math.PI/2),this.planckFoamGridGeo=i;const r=i.attributes.position.count;this.planckFoamBaseZ=new Float32Array(r*2);const n=new Float32Array(r*3);for(let s=0;s<r;s++){const t=i.attributes.position.getX(s),u=i.attributes.position.getZ(s);this.planckFoamBaseZ[s*2]=t,this.planckFoamBaseZ[s*2+1]=u;const l=Math.hypot(t,u),p=1-te(7,17.5,l);n[s*3]=.52*p,n[s*3+1]=.56*p,n[s*3+2]=1*p}i.setAttribute("color",new L(n,3));const c=new H(i,new $e({vertexColors:!0,wireframe:!0,transparent:!0,opacity:.52,blending:ce,depthWrite:!1}));c.position.y=-2.2,e.add(c);const d=this.createSinglePointGlint(15235577,20,.55);e.add(d);const h=new Le(new Re({map:o,color:14742270,transparent:!0,opacity:.88,blending:ce,depthWrite:!1}));return h.scale.setScalar(9.5),e.add(h),(s,t)=>{if(!this.planckFoamGridGeo||!this.planckFoamBaseZ)return;const u=this.planckFoamGridGeo.attributes.position;for(let l=0;l<u.count;l++){const p=this.planckFoamBaseZ[l*2],w=this.planckFoamBaseZ[l*2+1],f=Math.sin(p*.55+t*4.2)*Math.cos(w*.55-t*3.7)*2.4+Math.sin((p+w)*.9+t*6.5)*.95;u.setY(l,f)}u.needsUpdate=!0}}buildWoodlandCapybaraGrove(){const e=new ne({color:6044193,roughness:.9}),o=new ne({color:1467700,roughness:.8}),a=[],i=18;for(let h=0;h<i;h++){const s=h/i*Math.PI*2+.19;if(Math.abs(Math.sin(s*2))>.84)continue;const t=27.5+h%3*1.9;a.push({x:Math.cos(s)*t,z:Math.sin(s)*t,s:.85+h%3*.22})}const r=new Be(new Qe(.28,.42,2.6,7),e,a.length);r.userData.ignoreCameraFade=!0;const n=new Be(new Et(1.65,2.4,8),o,a.length*3);n.userData.ignoreCameraFade=!0;for(let h=0;h<a.length;h++){const s=a[h];I.position.set(s.x,1.3*s.s,s.z),I.rotation.set(0,h*.7,0),I.scale.setScalar(s.s),I.updateMatrix(),r.setMatrixAt(h,I.matrix);for(let t=0;t<3;t++){const u=s.s*(1-t*.22);I.position.set(s.x,(2.3+t*1.35)*s.s,s.z),I.scale.set(u,s.s,u),I.updateMatrix(),n.setMatrixAt(h*3+t,I.matrix)}}r.instanceMatrix.needsUpdate=!0,n.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),n.computeBoundingSphere(),this.forestGroveGroup.add(r,n);const c=[{x:4.8,z:4.6,scale:.92,hat:"flower",skin:"classic",radius:1.1,speed:.55},{x:6.1,z:5.5,scale:.58,hat:"yuzu",skin:"golden",radius:.85,speed:.82},{x:-4.6,z:5.8,scale:.88,hat:"yuzu",skin:"cocoa",radius:1,speed:.48},{x:10.2,z:-6.2,scale:.95,hat:"none",skin:"classic",radius:1.25,speed:.52},{x:-6.2,z:-5.4,scale:.64,hat:"flower",skin:"sakura",radius:.9,speed:.74}],d=2;for(let h=0;h<c.length;h++){const s=c[h],t=Ja.createCapybara(s.hat,s.scale,s.skin,[],d);t.traverse(u=>{u.userData.ignoreCameraFade=!0}),t.position.set(s.x,0,s.z),this.forestGroveGroup.add(t),this.woodlandCapys.push({capy:t,anchorX:s.x,anchorZ:s.z,orbitRadius:s.radius,speed:s.speed,phase:h*1.35})}}tickWoodlandCapys(e){if(!(!Number.isFinite(e)||e<=0)){this.woodlandElapsed+=e;for(let o=0;o<this.woodlandCapys.length;o++){const a=this.woodlandCapys[o],i=this.woodlandElapsed*a.speed+a.phase,r=a.anchorX+Math.cos(i)*a.orbitRadius,n=a.anchorZ+Math.sin(i)*a.orbitRadius,c=r-a.capy.position.x,d=n-a.capy.position.z;a.capy.position.x=r,a.capy.position.z=n,Math.abs(c)+Math.abs(d)>1e-4&&(a.capy.rotation.y=Math.atan2(c,d)),a.capy.position.y=Math.abs(Math.sin(i*3.2))*.04}}}updateForLogScale(e,o,a,i,r,n=1,c=!1,d="natural",h=!1,s=!1,t="capytorio",u=!1){var R,T,_,N,C,A,Y,ae,k,V,g,G,W,O,F,D,j,q,U,we,Ce,Xe,ft,oa;this.ensureLayersBuilt(),this.elapsed+=o;const l=typeof u=="number"?X.clamp(u,0,1):u?1:0,p=X.clamp(n,.28,1),w=d==="hubble"?.92:.18;this.rootGroup.visible=!0,this.rootGroup.matrixWorldAutoUpdate=!0,this.rootGroup.position.copy(i);const f=te(3.8,5.8,e)*(1-te(27.2,29,e)),v=.46*te(-15.2,-18.2,e);f>.01||v>.01?(this.celestialBackdropGroup.visible=!0,this.celestialBackdropGroup.matrixWorldAutoUpdate=!0,this.celestialBackdropGroup.position.copy(i),l<=.001&&this.backdropScaleApplied!==1&&this.resetCelestialBackdropScale(),this.celestialStarPoints&&this.celestialStarMat&&(this.celestialStarPoints.visible=f>.01,this.celestialStarMat.opacity=f),this.quantumFieldPoints&&this.quantumFieldMat&&(this.quantumFieldPoints.visible=v>.01,this.quantumFieldMat.opacity=v,this.quantumFieldPoints.rotation.y+=o*.035)):(this.celestialBackdropGroup.visible=!1,this.celestialBackdropGroup.matrixWorldAutoUpdate=!1);let y=0,P=this.layers.length-1;for(let Se=0;Se<this.layers.length-1;Se++){const K=this.layers[Se].spec.logMeters,Ne=this.layers[Se+1].spec.logMeters;if(e<=K&&e>=Ne){y=Se,P=Se+1;break}}if(e>this.layers[0].spec.logMeters)r.setHex(this.layers[0].spec.skyHex);else if(e<this.layers[this.layers.length-1].spec.logMeters)r.setHex(this.layers[this.layers.length-1].spec.skyHex);else{const Se=this.layers[y].spec,K=this.layers[P].spec,Ne=Math.max(.001,Se.logMeters-K.logMeters),tt=X.clamp((Se.logMeters-e)/Ne,0,1),Ye=tt*tt*(3-2*tt);S.setHex(Se.skyHex),rt.setHex(K.skyHex),r.copy(S).lerp(rt,Ye)}let x=this.layers[0],M=1/0;for(let Se=0;Se<this.layers.length;Se++){const K=this.layers[Se],Ne=K.spec.logMeters,tt=Math.abs(Ne-e);tt<M&&(M=tt,x=K);let Ye=Ne-e,sa=1;e<=-20&&a!=="auto"&&(a==="electron"&&K.spec.id==="single_electron"?Ye=X.clamp(Ye,-.35,.35):a==="photon"&&K.spec.id==="single_photon"?Ye=X.clamp(Ye,-.35,.35):(a==="electron"&&K.spec.id==="single_photon"||a==="photon"&&K.spec.id==="single_electron")&&(sa=.14));const ue=K.spec.id,ia=ue==="multiverse",na=ue==="big_bang",ra=ue==="universe",la=ue==="observable",Ct=ue==="galaxy",ca=ue==="stellar_systems",Ha=ue==="nebulas",ua=ue==="planetary_system",At=ue==="planet",Gt=ue==="atmosphere",Bt=ue==="land_masses",Lt=ue==="ecosystems",Rt=ue==="capybara_forest",vt=ue==="leaf_fur_micro",Tt=ue==="biological_cells",ha=ue==="dna_molecules",pa=ue==="atomic_orbitals",Ot=ue==="atomic_nucleus",It=ue==="quarks_gluons",kt=ue==="single_electron",Dt=ue==="single_photon",Ua=ue==="planck_quantum_foam";if(s&&(Gt||Bt||Lt||Rt||vt)){K.group.visible&&(K.group.visible=!1),K.group.matrixWorldAutoUpdate=!1;continue}let Fe=Ye*p;if(vt&&e>-2)if(e<=.8){const J=(.8-e)/2.8;Fe=X.lerp(-.18,0,J)}else Fe=-.18-(e-.8)*p;let ie=1.65;ia?ie=2.6:na?ie=2.2:ra?ie=2.6:la?ie=2.8:Ct?ie=3.55:ca?ie=4.45:Ha?ie=2.05:ua?ie=1.65:At?ie=s?6.5:3.35:Gt?ie=s?1.45:.65:Bt?ie=1.15:Lt?ie=1.25:Rt||vt||Tt?ie=2:ha?ie=1.6:pa?ie=3.8:Ot?ie=1.65:It||kt?ie=1.45:Dt&&(ie=1.25);let fe=-2.45;if(na?fe=-3:ra||la?fe=-2.6:ca?fe=-4.6:ua?fe=-2.6:At?fe=-3.45:Gt?fe=s?-1.25:-.75:Bt?fe=-.95:Lt?fe=-1.05:Rt?fe=-1:vt?fe=-2.85:Tt?fe=-1.65:ha?fe=-1.75:pa?fe=-2.8:Ot||It?fe=-4.8:(kt||Dt||Ua)&&(fe=-5.8),Fe>ie||Fe<fe){K.group.visible&&(K.group.visible=!1),K.group.matrixWorldAutoUpdate=!1;continue}let he=1;const da=Qa(ue,e,p,s,h);if(da>=0)he=da;else if(Ct)Fe<0?he=te(fe,-.32,Fe):he=1-te(3.15,ie,Fe);else if(Fe<0)he=te(fe,-.32,Fe);else{const Q=Ot||It||kt||Dt?.22:ie>2.2?ie*.48:.35;he=1-te(Q,ie,Fe)}if(he*=sa,he<=.008){K.group.visible=!1,K.group.matrixWorldAutoUpdate=!1;continue}K.populated||this.populateScaleLayer(K);const Ea=Math.pow(10,Fe);K.group.visible=!0,K.group.matrixWorldAutoUpdate=!0,K.group.scale.setScalar(Ea);const Va=((R=this.pendingProceduralBiome)==null?void 0:R.cloudDensity)!==void 0?this.pendingProceduralBiome.cloudDensity:1;for(let J=0;J<K.materials.length;J++){const Q=K.materials[J];if(At){Q.shaderTimeUniform&&(Q.shaderTimeUniform.value=this.elapsed),Q.shaderHubbleUniform&&(Q.shaderHubbleUniform.value=w);continue}const Ae=this.atmosphereCloudMats.includes(Q.mat),ke=Math.min(1,Q.baseOpacity*he*(Ae?Va:1));Q.shaderOpacityUniform?Q.shaderOpacityUniform.value=ke:Q.mat.opacity=ke,Q.shaderTimeUniform&&(Q.shaderTimeUniform.value=this.elapsed),Q.shaderHubbleUniform&&(Q.shaderHubbleUniform.value=w),Q.mat.depthWrite=he>.14?Q.defaultDepthWrite:!1}if(Tt&&this.cellNucleusMesh&&this.cellNucleusMat){const J=he*Za(e);this.cellNucleusMesh.visible=J>.01,this.cellNucleusMat.opacity=J,this.cellNucleusMat.depthWrite=J>.14}if(ia&&this.multiverseHomeBubbleMesh&&this.multiverseHomeBubbleMat){const J=he*te(29.15,29.75,e);this.multiverseHomeBubbleMesh.visible=J>.01,(T=this.multiverseHomeBubbleMat.uniforms)!=null&&T.uOpacity?this.multiverseHomeBubbleMat.uniforms.uOpacity.value=.94*J:this.multiverseHomeBubbleMat.opacity=.94*J}if(K.tickFn&&K.tickFn(o,this.elapsed,p,c),Ct&&this.spiralGalaxySpinGroup){const J=eo(e);this.lastGalaxyFocusBlend=J.galaxyFocusBlend;const Q=this.spiralGalaxySpinGroup.rotation.y,Ae=Math.cos(Q),ke=Math.sin(Q),de=J.armOffsetX*Ae+J.armOffsetZ*ke,Me=-J.armOffsetX*ke+J.armOffsetZ*Ae;this.spiralGalaxySpinGroup.position.set(de,J.armOffsetY,Me);const ve=he*te(17.95,19.45,e);if(this.spiralGalaxyDiscMesh&&this.spiralGalaxyDiscMat&&(this.spiralGalaxyDiscMesh.visible=ve>.01,(_=this.spiralGalaxyDiscMat.uniforms)!=null&&_.uOpacity&&(this.spiralGalaxyDiscMat.uniforms.uOpacity.value=.95*ve)),this.spiralGalaxyBulgeHalo){const Ge=this.spiralGalaxyBulgeHalo.material,We=ve*te(18.6,20.2,e);Ge.opacity=.36*We,this.spiralGalaxyBulgeHalo.visible=We>.01}const ct=X.lerp(.34,1,te(20.85,19.55,e)),at=te(17.7,18.85,e);for(let Ge=0;Ge<this.spiralGalaxyArmRibbons.length;Ge++){const We=this.spiralGalaxyArmRibbons[Ge],Ze=.62*he*ct*at;We.visible=Ze>.008;const He=We.material;(N=He.uniforms)!=null&&N.uOpacity&&(He.uniforms.uOpacity.value=Ze)}}if(K.spec.id==="stellar_systems"&&this.solarEclipticGroup&&this.capyEarthPlanet){this.solarMapBlend01=va(e),this.solarFocusContainer&&(this.solarFocusContainer.rotation.x=.34*(1-this.solarMapBlend01));let J=0;const Q=this.solarPlanetsByCapytorioId.get(this.focusedCapytorioPlanetId)??this.capyEarthPlanet;if(e>=3.2&&e<=14.5){const de=((C=this.solarFocusContainer)==null?void 0:C.rotation.x)??.34;if(this.interplanetarySolarFocusActive){const Me=this.solarPlanetsByCapytorioId.get(this.interplanetaryFromPlanetId)??Q,ve=this.solarPlanetsByCapytorioId.get(this.interplanetaryToPlanetId)??Q,ct=Math.hypot(Me.bodyMesh.position.x,Me.bodyMesh.position.z),at=Math.hypot(ve.bodyMesh.position.x,ve.bodyMesh.position.z),Ge=_t(e,ct,Me.pivot.rotation.y,de),We=Ge.eclipticOffsetX,Ze=Ge.eclipticOffsetY,He=Ge.eclipticOffsetZ,yt=Ge.sunDirX,gt=Ge.sunDirY,ot=Ge.sunDirZ,ut=Ge.focusBlend,Ue=_t(e,at,ve.pivot.rotation.y,de),Ee=X.clamp(this.interplanetarySolarFocusT,0,1);J=ut+(Ue.focusBlend-ut)*Ee,this.solarEclipticGroup.position.set(We+(Ue.eclipticOffsetX-We)*Ee,Ze+(Ue.eclipticOffsetY-Ze)*Ee,He+(Ue.eclipticOffsetZ-He)*Ee),J>.05&&xe.set(yt+(Ue.sunDirX-yt)*Ee,gt+(Ue.sunDirY-gt)*Ee,ot+(Ue.sunDirZ-ot)*Ee).normalize()}else{const Me=Math.hypot(Q.bodyMesh.position.x,Q.bodyMesh.position.z),ve=_t(e,Me,Q.pivot.rotation.y,de);J=ve.focusBlend,this.solarEclipticGroup.position.set(ve.eclipticOffsetX,ve.eclipticOffsetY,ve.eclipticOffsetZ),ve.focusBlend>.05&&xe.set(ve.sunDirX,ve.sunDirY,ve.sunDirZ).normalize()}}else this.solarEclipticGroup.position.set(0,0,0);const Ae=J<.25&&e>=11.2||this.solarMapBlend01>.15;for(let de=0;de<this.solarPlanets.length;de++){const Me=this.solarPlanets[de];Me.glintPoint.visible=Ae;const ve=Math.max(Me.bodyMesh.scale.x*1.8,Me.currentOrbitWorldR*.095,.22);Me.hitProxyMesh.scale.setScalar(ve)}const ke=(1-te(1.4,3.6,Fe))*(1-J*.9);if(this.solarCoronaSprite){const de=X.clamp(.72+.14*X.clamp(this.fineStructureRatio,.55,2.2),.45,.98)*X.clamp(ke,0,1)*he;this.solarCoronaSprite.visible=de>.015;const Me=this.solarCoronaSprite.material;Me.opacity=de}this.sunStarBeacon&&(this.sunStarBeacon.visible=ke>.02)}if(K.spec.id==="planet"&&this.planetGlobeContainer&&this.planetSurfaceAlignGroup){const J=this.focusedCapytorioPlanetId==="nauvis"&&t==="forest",Q=to(e,Kt,J?Ta:La,J?Oa:Ra),Ae=Math.max(Q.surfaceFocusBlend,l);this.lastPlanetSurfaceFocusBlend=Ae,this.planetGlobeContainer.position.set(-Q.surfaceTargetX*Ae||0,-Q.surfaceTargetY*Ae||0,-Q.surfaceTargetZ*Ae||0),this.planetSurfaceAnchorGroup&&(this.planetSurfaceAnchorGroup.rotation.y=J?Math.PI:0,this.planetSurfaceAnchorGroup.position.set(Q.surfaceTargetX*(1-Ae),Q.surfaceTargetY*(1-Ae),Q.surfaceTargetZ*(1-Ae))),this.planetSurfaceAlignGroup.quaternion.slerpQuaternions(Mo,J?xo:wo,Ae);const ke=te(6.8,3,e),de=l>.5&&e<=5.52||l<=.5&&s&&e<=5.45,Me=this.hasNauvisPlanetMap&&!J?1:0,ve=s?te(5.78,4.92,e):0,ct=te(2.62,4.18,e),at=1-te(4.68,5.36,e),Ge=1-te(5.45,6.25,e),We=s?ct*(.18*at+.06*(1-at))*Ge:0,Ze=zt(this.focusedCapytorioPlanetId);S.setHex(Ze.skyHorizonHex),(Y=(A=this.capyEarthBodyMat)==null?void 0:A.uniforms)!=null&&Y.uNauvisBlend&&(this.capyEarthBodyMat.uniforms.uNauvisBlend.value=this.capytorioPlanetBundles.has("nauvis")?1:0);for(let Z=0;Z<this.planetLodMats.length;Z++){const ge=(ae=this.planetLodMats[Z])==null?void 0:ae.uniforms;ge&&(ge.uNauvisBlend&&(ge.uNauvisBlend.value=Me),ge.uSurfaceHandoffBlend&&(ge.uSurfaceHandoffBlend.value=ve),ge.uHazeStrength&&(ge.uHazeStrength.value=We),(V=(k=ge.uHazeColor)==null?void 0:k.value)!=null&&V.copy&&ge.uHazeColor.value.copy(S))}const He=this.hasNauvisPlanetMap&&Me>.5&&s,yt=He?4.46:this.isSoftwareGl?3.65:4.7,gt=He?4.74:this.isSoftwareGl?4.3:5.2,ot=he*te(yt,gt,e);if(this.planetGlobeMesh&&this.planetGlobeMat){this.planetGlobeMesh.visible=ot>.01,this.planetGlobeMesh.renderOrder=de?-25:-10;const Z=this.planetGlobeMat.uniforms;Z!=null&&Z.uOpacity&&(Z.uOpacity.value=ot),Z!=null&&Z.uDetailScale&&(Z.uDetailScale.value=this.isSoftwareGl?0:ke),Z!=null&&Z.uNauvisBlend&&(Z.uNauvisBlend.value=Me),Z!=null&&Z.uSurfaceHandoffBlend&&(Z.uSurfaceHandoffBlend.value=ve),Z!=null&&Z.uHazeStrength&&(Z.uHazeStrength.value=We),(G=(g=Z==null?void 0:Z.uHazeColor)==null?void 0:g.value)!=null&&G.copy&&Z.uHazeColor.value.copy(S),this.planetGlobeMat.depthWrite=de?!1:ot>.18&&e>1.85}this.planetCloudMesh&&this.planetCloudSphereMat&&(this.planetCloudMesh.visible=!1,(W=this.planetCloudSphereMat.uniforms)!=null&&W.uOpacity&&(this.planetCloudSphereMat.uniforms.uOpacity.value=0));const ut=l>.05||s?he*te(5.8,6.45,e):he*te(4.65,5.45,e);if(this.planetRayleighMesh&&this.planetRayleighMat&&(this.planetRayleighMesh.visible=ut>.01,this.planetRayleighMesh.renderOrder=de?-18:-9,(O=this.planetRayleighMat.uniforms)!=null&&O.uOpacity&&(this.planetRayleighMat.uniforms.uOpacity.value=ut)),this.planetaryRingMesh){const Z=((F=this.pendingProceduralBiome)==null?void 0:F.ringSystemEnabled)??!1,ge=te(5.4,6.4,e);this.planetaryRingMesh.visible=Z&&ge>.01;const je=this.planetaryRingMesh.material;(D=je==null?void 0:je.uniforms)!=null&&D.uOpacity&&(je.uniforms.uOpacity.value=he*ge)}if(this.planetOrbitalGlint){const Z=he*te(7.95,8.65,e);this.planetOrbitalGlint.visible=Z>.01;const ge=this.planetOrbitalGlint.material;(j=ge==null?void 0:ge.uniforms)!=null&&j.uOpacity&&(ge.uniforms.uOpacity.value=.95*Z)}const Ue=this.isSoftwareGl||He?0:s?he*te(5.25,4.75,e)*te(3.85,4.25,e):he*te(5.2,4.65,e)*te(3.85,4.4,e),Ee=this.isSoftwareGl||!s||He?0:he*te(4.25,3.85,e)*te(3.05,3.4,e),Ft=this.isSoftwareGl||!s||He?0:he*te(3.5,3.05,e)*te(2.15,2.75,e),st=this.planetLodMats[0];this.planetLod1Mesh&&st&&(this.planetLod1Mesh.visible=Ue>.01,this.planetLod1Mesh.renderOrder=de?-24:0,(q=st.uniforms)!=null&&q.uOpacity&&(st.uniforms.uOpacity.value=Ue),(U=st.uniforms)!=null&&U.uDetailScale&&(st.uniforms.uDetailScale.value=ke),st.depthWrite=de?!1:Ue>.18&&e>2.85);const it=this.planetLodMats[1];this.planetLod2Mesh&&it&&(this.planetLod2Mesh.visible=Ee>.01,this.planetLod2Mesh.renderOrder=de?-23:0,(we=it.uniforms)!=null&&we.uOpacity&&(it.uniforms.uOpacity.value=Ee),(Ce=it.uniforms)!=null&&Ce.uDetailScale&&(it.uniforms.uDetailScale.value=ke),it.depthWrite=de?!1:Ee>.18&&e>2.85);const nt=this.planetLodMats[2];this.planetLod3Mesh&&nt&&(this.planetLod3Mesh.visible=Ft>.01,this.planetLod3Mesh.renderOrder=de?-22:0,(Xe=nt.uniforms)!=null&&Xe.uOpacity&&(nt.uniforms.uOpacity.value=Ft),(ft=nt.uniforms)!=null&&ft.uDetailScale&&(nt.uniforms.uDetailScale.value=ke),nt.depthWrite=de?!1:Ft>.18&&e>2.85);for(let Z=0;Z<this.planetCloudPatchMeshes.length;Z++){const ge=this.planetCloudPatchMeshes[Z],je=this.planetCloudPatchMats[Z];ge.visible=!1,(oa=je==null?void 0:je.uniforms)!=null&&oa.uOpacity&&(je.uniforms.uOpacity.value=0)}}}const B=$a(e,p);if(B>.008){if(this.ensureChromatinBridgeBuilt(),this.chromatinBridgeGroup){const Se=(Ka-e)*p;this.chromatinBridgeGroup.visible=!0,this.chromatinBridgeGroup.matrixWorldAutoUpdate=!0,this.chromatinBridgeGroup.scale.setScalar(Math.pow(10,Se)),this.chromatinBridgeGroup.rotation.y+=o*.24;for(let K=0;K<this.chromatinBridgeMats.length;K++){const Ne=this.chromatinBridgeMats[K];Ne.mat.opacity=Math.min(1,Ne.baseOpacity*B),Ne.mat.depthWrite=B>.14?Ne.defaultDepthWrite:!1}}}else this.chromatinBridgeGroup&&this.chromatinBridgeGroup.visible&&(this.chromatinBridgeGroup.visible=!1,this.chromatinBridgeGroup.matrixWorldAutoUpdate=!1);return x.spec}projectVisibleMarkers(e,o,a,i,r){if(this.activeProjectedMarkers.length=0,!r||!this.rootGroup.visible||o<=0||a<=0)return this.activeProjectedMarkers;this.rootGroup.updateMatrixWorld(!0),e.updateMatrixWorld();let n=0;for(let c=0;c<this.markerAnchors.length&&n<Sa;c++){const d=this.markerAnchors[c];if(i<d.minLog||i>d.maxLog)continue;let h=!0,s=d.node;for(;s;){if(!s.visible){h=!1;break}s=s.parent}if(!h||(d.node.getWorldPosition(Ve),oe.copy(Ve).project(e),oe.z<-1||oe.z>1||oe.x<-.96||oe.x>.96||oe.y<-.92||oe.y>.86))continue;const t=(oe.x*.5+.5)*o,u=(-oe.y*.5+.5)*a;let l=!1;for(let v=0;v<n;v++){const y=this.projectedMarkerPool[v];if(Math.hypot(y.screenX-t,y.screenY-u)<34){l=!0;break}}if(l)continue;const p=Math.max(.1,e.position.distanceTo(Ve)),w=d.physicalRadiusWorldAtOneToOne/p*a,f=this.projectedMarkerPool[n];f.id=d.id,f.label=d.label,f.sublabel=d.sublabel,f.screenX=Math.round(t),f.screenY=Math.round(u),f.colorCss=d.colorCss,f.targetLogMeters=d.targetLogMeters,f.isSubPixel=w<4,this.activeProjectedMarkers.push(f),n++}return this.activeProjectedMarkers}projectSolarSystemMap(e,o,a,i,r){if(this.activeSolarPlanets.length=0,this.activeSolarOrbitLabels.length=0,va(i)<=.12||!this.rootGroup.visible||!this.solarEclipticGroup||o<=0||a<=0)return{planets:this.activeSolarPlanets,orbits:this.activeSolarOrbitLabels};this.rootGroup.updateMatrixWorld(!0),e.updateMatrixWorld();let c=0;for(let t=0;t<2;t++){const u=t===0;for(let l=0;l<this.solarPlanets.length&&c<$t;l++){const p=this.solarPlanets[l],w=!!p.capytorioPlanetId;if(w!==u||(p.bodyMesh.getWorldPosition(Ve),oe.copy(Ve).project(e),oe.z<-1||oe.z>1||oe.x<-.94||oe.x>.94||oe.y<-.88||oe.y>.84))continue;const f=(oe.x*.5+.5)*o;let v=(-oe.y*.5+.5)*a,y=!1;for(let M=0;M<c;M++){const B=this.projectedSolarPlanetPool[M];if(Math.abs(B.screenX-f)<92&&Math.abs(B.screenY-v)<28)if(w)v=v<=B.screenY?B.screenY-30:B.screenY+30;else{y=!0;break}}if(y)continue;v=X.clamp(v,56,a-96);const P=p.semiMajorAu>=10?`${p.semiMajorAu.toFixed(1)} AU`:`${p.semiMajorAu.toFixed(2)} AU`,x=this.projectedSolarPlanetPool[c];x.id=p.id,x.label=p.shortName,x.sublabel=P,x.screenX=Math.round(f),x.screenY=Math.round(v),x.colorCss=p.colorCss,x.targetLogMeters=p.targetLogMeters,x.isSubPixel=!1,x.capytorioPlanetId=p.capytorioPlanetId,x.isCurrentPlanet=!!(p.capytorioPlanetId&&p.capytorioPlanetId===r),this.activeSolarPlanets.push(x),c++}}this.solarEclipticGroup.getWorldPosition(Ve),oe.copy(Ve).project(e);const d=(oe.x*.5+.5)*o,h=(-oe.y*.5+.5)*a;let s=0;for(let t=0;t<this.solarPlanets.length&&s<$t;t++){const u=this.solarPlanets[t],l=u.currentOrbitWorldR;if(l<=0)continue;const p=u.pivot.rotation.y+Math.PI*.65+t%3*.28,w=Math.cos(p),f=Math.sin(p),v=Math.sqrt(Math.max(.05,1-u.eccentricity*u.eccentricity));if(Ve.set((w-u.eccentricity)*l,0,f*v*l),u.orbitPlane.localToWorld(Ve),oe.copy(Ve).project(e),oe.z<-1||oe.z>1||oe.x<-.92||oe.x>.92||oe.y<-.86||oe.y>.82)continue;const y=(oe.x*.5+.5)*o,P=(-oe.y*.5+.5)*a;if(Math.hypot(y-d,P-h)<36)continue;let M=!1;for(let T=0;T<c;T++){const _=this.projectedSolarPlanetPool[T];if(Math.abs(_.screenX-y)<88&&Math.abs(_.screenY-P)<28){M=!0;break}}if(!M)for(let T=0;T<s;T++){const _=this.projectedSolarOrbitPool[T];if(Math.abs(_.screenX-y)<92&&Math.abs(_.screenY-P)<24){M=!0;break}}if(M)continue;const B=u.semiMajorAu>=10?`${u.semiMajorAu.toFixed(1)} AU`:`${u.semiMajorAu.toFixed(2)} AU`,R=this.projectedSolarOrbitPool[s];R.id=`orbit_${u.id}`,R.label=`${u.shortName} Orbit`,R.auLabel=B,R.screenX=Math.round(y),R.screenY=Math.round(P),R.colorCss=u.colorCss,R.isCapytorioPlanet=!!u.capytorioPlanetId,this.activeSolarOrbitLabels.push(R),s++}return{planets:this.activeSolarPlanets,orbits:this.activeSolarOrbitLabels}}raycastSolarSystemPlanet(e){if(!this.rootGroup.visible||this.solarMapBlend01<=.1||this.solarPlanetHitMeshes.length===0)return null;this.rootGroup.updateMatrixWorld(!0);const o=e.intersectObjects(this.solarPlanetHitMeshes,!1);if(o.length===0)return null;const a=o[0].object.userData;return a!=null&&a.solarPlanetId?{id:String(a.solarPlanetId),capytorioPlanetId:a.capytorioPlanetId,targetLogMeters:typeof a.targetLogMeters=="number"?a.targetLogMeters:7.11}:null}resetCelestialBackdropScale(){var e,o;this.backdropScaleApplied=1,this.celestialBackdropGroup.scale.setScalar(1),(o=(e=this.celestialStarMat)==null?void 0:e.uniforms)!=null&&o.uBaseSize&&(this.celestialStarMat.uniforms.uBaseSize.value=66)}setCelestialBackdropTransform(e,o){var i,r;const a=Number.isFinite(e)&&e>0?e:1;this.backdropScaleApplied=a,this.celestialBackdropGroup.position.copy(o),this.celestialBackdropGroup.scale.setScalar(a),(r=(i=this.celestialStarMat)==null?void 0:i.uniforms)!=null&&r.uBaseSize&&(this.celestialStarMat.uniforms.uBaseSize.value=66*a)}hide(){this.rootGroup.visible=!1,this.rootGroup.matrixWorldAutoUpdate=!1,this.celestialBackdropGroup.visible=!1,this.celestialBackdropGroup.matrixWorldAutoUpdate=!1,this.backdropScaleApplied!==1&&this.resetCelestialBackdropScale()}setOrbitTimeScale(e){this.orbitTimeScaleId=e}getOrbitTimeScale(){return this.orbitTimeScaleId}getBandById(e){return bt.find(o=>o.id===e)||bt[0]}applyProceduralConfig(e){var o,a,i,r,n;if(this.pendingProceduralBiome={...this.pendingProceduralBiome,...e},typeof e.bigBangSpeed=="number"&&(this.bigBangSpeedScale=Math.max(.2,Math.min(4,e.bigBangSpeed))),typeof e.fineStructureInverse=="number"&&Number.isFinite(e.fineStructureInverse)&&(this.fineStructureInverse=Math.max(60,Math.min(220,e.fineStructureInverse)),this.fineStructureRatio=137.036/this.fineStructureInverse,(a=(o=this.solarSunMat)==null?void 0:o.uniforms)!=null&&a.uAlphaRatio&&(this.solarSunMat.uniforms.uAlphaRatio.value=this.fineStructureRatio)),this.capyEarthRingMesh&&typeof e.ringSystemEnabled=="boolean"&&(this.capyEarthRingMesh.visible=e.ringSystemEnabled),this.planetaryRingMesh&&typeof e.ringSystemEnabled=="boolean"&&(this.planetaryRingMesh.visible=e.ringSystemEnabled),this.atmosphereRayleighMat&&typeof e.atmosphereColorHex=="number"){const c=(i=this.atmosphereRayleighMat.uniforms)==null?void 0:i.uRayleighColor;c&&c.value instanceof me&&c.value.setHex(e.atmosphereColorHex)}for(const c of[this.capyEarthBodyMat,this.planetGlobeMat,...this.planetLodMats])c!=null&&c.uniforms&&(typeof e.oceanColorHex=="number"&&((r=c.uniforms.uOceanColor)==null?void 0:r.value)instanceof me&&c.uniforms.uOceanColor.value.setHex(e.oceanColorHex),typeof e.landColorHex=="number"&&((n=c.uniforms.uLandColor)==null?void 0:n.value)instanceof me&&c.uniforms.uLandColor.value.setHex(e.landColorHex));this.ecosystemMeadowMat&&typeof e.grassPrimaryHex=="number"&&this.ecosystemMeadowMat.color.setHex(e.grassPrimaryHex),this.ecosystemRiverMat&&typeof e.waterColorHex=="number"&&this.ecosystemRiverMat.color.setHex(e.waterColorHex)}uploadOrUpdateRgbaDataTexture(e,o,a,i,r){const n=Math.max(1,Math.round(a)),c=Math.max(1,Math.round(i)),d=n*c*4;if(o.byteLength<d)return e;if(!e||e.image.width!==n||e.image.height!==c){e&&e.dispose();const t=new Uint8Array(d);t.set(o.subarray(0,d));const u=new ka(t,n,c,Da);return u.colorSpace=Fa,u.flipY=!1,u.wrapS=r,u.wrapT=Vt,u.minFilter=co,u.magFilter=ta,u.generateMipmaps=!0,u.needsUpdate=!0,u}return e.image.data.set(o.subarray(0,d)),e.needsUpdate=!0,e}applyPlanetUniformStyleToMaterial(e,o){e!=null&&e.uniforms&&(e.uniforms.uForestKeepStrength&&(e.uniforms.uForestKeepStrength.value=o.hasForestHemisphere?1:0),e.uniforms.uPolarIceStrength&&(e.uniforms.uPolarIceStrength.value=o.polarIceStrength),e.uniforms.uLavaEmissiveStrength&&(e.uniforms.uLavaEmissiveStrength.value=o.lavaEmissiveStrength))}applyFocusedPlanetAtmosphereAndGlobeStyle(e){var i,r,n,c,d;const o=zt(e),a=this.capytorioPlanetBundles.get(e)??null;this.nauvisPlanetTex=(a==null?void 0:a.equirectTex)??null,this.nauvisRegionalTex=(a==null?void 0:a.regionalTex)??null,this.nauvisRegionalSpanTiles=(a==null?void 0:a.regionalSpanTiles)??0,this.nauvisContinentalTex=(a==null?void 0:a.continentalTex)??null,this.nauvisContinentalSpanTiles=(a==null?void 0:a.continentalSpanTiles)??0,this.nauvisPlanetAvgColorHex=(a==null?void 0:a.avgColorHex)??o.colorHex,this.hasNauvisPlanetMap=(a==null?void 0:a.equirectTex)!==null&&(a==null?void 0:a.equirectTex)!==void 0;for(const h of[this.planetGlobeMat,...this.planetLodMats])this.applyPlanetUniformStyleToMaterial(h,o),this.syncNauvisPyramidUniformsOnMaterial(h,this.hasNauvisPlanetMap?1:0);(r=(i=this.planetRayleighMat)==null?void 0:i.uniforms)!=null&&r.uRayleigh&&this.planetRayleighMat.uniforms.uRayleigh.value.setRGB(o.atmoRayleighRgb[0],o.atmoRayleighRgb[1],o.atmoRayleighRgb[2]),(c=(n=this.planetCloudSphereMat)==null?void 0:n.uniforms)!=null&&c.uCloudTint&&this.planetCloudSphereMat.uniforms.uCloudTint.value.setRGB(o.cloudSunRgb[0],o.cloudSunRgb[1],o.cloudSunRgb[2]);for(let h=0;h<this.planetCloudPatchMats.length;h++){const s=this.planetCloudPatchMats[h];(d=s==null?void 0:s.uniforms)!=null&&d.uCloudTint&&s.uniforms.uCloudTint.value.setRGB(o.cloudSunRgb[0],o.cloudSunRgb[1],o.cloudSunRgb[2])}if(this.planetOrbitalGlint){S.setHex(this.nauvisPlanetAvgColorHex??o.colorHex),rt.setRGB(o.atmoRayleighRgb[0],o.atmoRayleighRgb[1],o.atmoRayleighRgb[2]),S.lerp(rt,.32);const h=this.planetOrbitalGlint.geometry.getAttribute("color");h&&h.count>0&&(h.setXYZ(0,S.r,S.g,S.b),h.needsUpdate=!0)}}getFocusedCapytorioPlanet(){return this.focusedCapytorioPlanetId}setFocusedCapytorioPlanet(e){this.focusedCapytorioPlanetId=e,this.applyFocusedPlanetAtmosphereAndGlobeStyle(e)}setInterplanetarySolarFocus(e,o,a,i){this.interplanetaryFromPlanetId=e,this.interplanetaryToPlanetId=o,this.interplanetarySolarFocusT=X.clamp(a,0,1),this.interplanetarySolarFocusActive=i}syncNauvisPyramidUniformsOnMaterial(e,o){e!=null&&e.uniforms&&(this.nauvisPlanetTex&&e.uniforms.uNauvisMap&&(e.uniforms.uNauvisMap.value=this.nauvisPlanetTex),typeof o=="number"&&e.uniforms.uNauvisBlend&&(e.uniforms.uNauvisBlend.value=o),e.uniforms.uNauvisContinentalSpan&&(e.uniforms.uNauvisContinentalSpan.value=this.nauvisContinentalTex?this.nauvisContinentalSpanTiles:0),this.nauvisContinentalTex&&e.uniforms.uNauvisContinentalMap&&(e.uniforms.uNauvisContinentalMap.value=this.nauvisContinentalTex),e.uniforms.uNauvisRegionalSpan&&(e.uniforms.uNauvisRegionalSpan.value=this.nauvisRegionalTex?this.nauvisRegionalSpanTiles:0),this.nauvisRegionalTex&&e.uniforms.uNauvisRegionalMap&&(e.uniforms.uNauvisRegionalMap.value=this.nauvisRegionalTex),this.nauvisDetailTexRef&&e.uniforms.uNauvisDetailMap&&(e.uniforms.uNauvisDetailMap.value=this.nauvisDetailTexRef,e.uniforms.uNauvisDetailCenter&&e.uniforms.uNauvisDetailCenter.value.set(this.nauvisDetailCenterX,this.nauvisDetailCenterZ),e.uniforms.uNauvisDetailSpan&&(e.uniforms.uNauvisDetailSpan.value=this.nauvisDetailSpanTiles)),e.uniforms.uAnchorTileOffset&&e.uniforms.uAnchorTileOffset.value.set(this.nauvisAnchorTileOffsetX,this.nauvisAnchorTileOffsetZ))}setCapytorioPlanetSurfaceMap(e,o,a,i,r,n){const c=Math.max(1,Math.round(o)),d=Math.max(1,Math.round(a)),h=c*d*4;if(e.byteLength<h)return;const s=n??(r==null?void 0:r.planetId)??"nauvis";let t=this.capytorioPlanetBundles.get(s);t||(t={equirectTex:null,regionalTex:null,regionalSpanTiles:0,continentalTex:null,continentalSpanTiles:0,avgColorHex:i},this.capytorioPlanetBundles.set(s,t)),t.equirectTex=this.uploadOrUpdateRgbaDataTexture(t.equirectTex,e,c,d,uo),t.avgColorHex=i,r!=null&&r.regionalRgba&&r.regionalSize&&r.regionalSpanTiles&&(t.regionalTex=this.uploadOrUpdateRgbaDataTexture(t.regionalTex,r.regionalRgba,r.regionalSize,r.regionalSize,Vt),t.regionalSpanTiles=r.regionalSpanTiles),r!=null&&r.continentalRgba&&r.continentalSize&&r.continentalSpanTiles&&(t.continentalTex=this.uploadOrUpdateRgbaDataTexture(t.continentalTex,r.continentalRgba,r.continentalSize,r.continentalSize,Vt),t.continentalSpanTiles=r.continentalSpanTiles);const u=this.solarPlanetMatsByCapytorioId.get(s)??(s==="nauvis"?this.capyEarthBodyMat:null);u!=null&&u.uniforms&&(u.uniforms.uNauvisMap&&t.equirectTex&&(u.uniforms.uNauvisMap.value=t.equirectTex),u.uniforms.uNauvisBlend&&(u.uniforms.uNauvisBlend.value=1));const l=zt(s);S.setHex(i),rt.setRGB(l.atmoRayleighRgb[0],l.atmoRayleighRgb[1],l.atmoRayleighRgb[2]),S.lerp(rt,.35);const p=this.solarPlanetsByCapytorioId.get(s)??(s==="nauvis"?this.capyEarthPlanet:null),w=(p==null?void 0:p.glintPoint)??null;if(w){const f=w.geometry.getAttribute("color");f&&f.count>0&&(f.setXYZ(0,S.r,S.g,S.b),f.needsUpdate=!0)}s===this.focusedCapytorioPlanetId&&this.applyFocusedPlanetAtmosphereAndGlobeStyle(s)}setCapytorioDetailSurfaceTexture(e,o,a,i,r=0,n=0){this.nauvisDetailTexRef=e,this.nauvisDetailCenterX=o,this.nauvisDetailCenterZ=a,this.nauvisDetailSpanTiles=e?Math.max(0,i):0,this.nauvisAnchorTileOffsetX=r,this.nauvisAnchorTileOffsetZ=n,this.planetGlobeMat&&this.syncNauvisPyramidUniformsOnMaterial(this.planetGlobeMat);for(let c=0;c<this.planetLodMats.length;c++)this.syncNauvisPyramidUniformsOnMaterial(this.planetLodMats[c])}getNauvisPlanetSurfaceDebugState(){var o,a,i,r,n,c,d,h,s,t;let e=!!((o=this.planetCloudMesh)!=null&&o.visible);for(let u=0;u<this.planetCloudPatchMeshes.length;u++)(a=this.planetCloudPatchMeshes[u])!=null&&a.visible&&(e=!0);return{focusedPlanetId:this.focusedCapytorioPlanetId,bakedPlanetCount:this.capytorioPlanetBundles.size,hasMap:this.hasNauvisPlanetMap,width:((r=(i=this.nauvisPlanetTex)==null?void 0:i.image)==null?void 0:r.width)??0,height:((c=(n=this.nauvisPlanetTex)==null?void 0:n.image)==null?void 0:c.height)??0,avgColorHex:this.nauvisPlanetAvgColorHex,globeBlend:((s=(h=(d=this.planetGlobeMat)==null?void 0:d.uniforms)==null?void 0:h.uNauvisBlend)==null?void 0:s.value)??0,hasRegionalPyramid:this.nauvisRegionalTex!==null&&this.nauvisRegionalSpanTiles>0,hasContinentalPyramid:this.nauvisContinentalTex!==null&&this.nauvisContinentalSpanTiles>0,detailSpanTiles:this.nauvisDetailSpanTiles,planetSurfaceFocusBlend:this.lastPlanetSurfaceFocusBlend,planetCloudsVisible:e,planetRayleighVisible:!!((t=this.planetRayleighMesh)!=null&&t.visible)}}syncSpacePlatformMarkers(e,o){if(!this.solarEclipticGroup)return;if(e.length===0){this.spacePlatformInstanced&&(this.spacePlatformInstanced.count=0,this.spacePlatformInstanced.visible=!1);return}if(!this.spacePlatformInstanced){const n=new ho(1,0);n.scale(1.6,.42,1);const c=new $e({color:3718648});this.spacePlatformInstanced=new Be(n,c,16),this.spacePlatformInstanced.name="CapytorioSpacePlatformMarkers",this.spacePlatformInstanced.frustumCulled=!1,this.spacePlatformInstanced.count=0,this.solarEclipticGroup.add(this.spacePlatformInstanced)}const a=Math.min(16,e.length),i=this.spacePlatformDummyScratch;let r=0;for(let n=0;n<a;n++){const c=e[n],d=this.solarPlanetsByCapytorioId.get(c.locationPlanetId)??this.capyEarthPlanet;if(!d)continue;const h=d.pivot.rotation.y,s=Math.cos(h),t=Math.sin(h),u=d.bodyMesh.position.x*s+d.bodyMesh.position.z*t,l=d.bodyMesh.position.y,p=-d.bodyMesh.position.x*t+d.bodyMesh.position.z*s;let w=u,f=l+.018,v=p,y=o*1.1+n*.9;if(c.inTransit&&c.destinationPlanetId){const x=this.solarPlanetsByCapytorioId.get(c.destinationPlanetId)??d,M=x.pivot.rotation.y,B=Math.cos(M),R=Math.sin(M),T=x.bodyMesh.position.x*B+x.bodyMesh.position.z*R,_=x.bodyMesh.position.y,N=-x.bodyMesh.position.x*R+x.bodyMesh.position.z*B,C=Math.max(0,Math.min(1,c.transitProgress01)),A=T-u,Y=N-p,ae=Math.hypot(A,Y)||1,k=Math.sin(C*Math.PI)*.12*ae,V=-Y/ae,g=A/ae;w=u+A*C+V*k,f=l+(_-l)*C+.03,v=p+Y*C+g*k,y=Math.atan2(A,Y)}else{const x=Math.max(.055,d.bodyMesh.scale.x*2.15+n%4*.014),M=o*.85+(c.orbitPhaseRad??n*1.37);w=u+Math.cos(M)*x,v=p+Math.sin(M)*x,y=-M}const P=Math.max(.025,d.bodyMesh.scale.x*.45);i.position.set(w,f,v),i.rotation.set(0,y,0),i.scale.set(P,P,P),i.updateMatrix(),this.spacePlatformInstanced.setMatrixAt(r++,i.matrix)}this.spacePlatformInstanced.count=r,this.spacePlatformInstanced.visible=r>0,r>0&&(this.spacePlatformInstanced.instanceMatrix.needsUpdate=!0)}dispose(){var e,o,a;this.markerAnchors.length=0,this.activeProjectedMarkers.length=0,this.activeSolarPlanets.length=0,this.activeSolarOrbitLabels.length=0,this.solarPlanetHitMeshes.length=0,this.woodlandCapys.length=0,this.solarPlanets.length=0,this.solarPlanetsByCapytorioId.clear(),this.solarPlanetMatsByCapytorioId.clear(),this.spacePlatformInstanced=null,this.planetLodMats.length=0,this.planetCloudPatchMeshes.length=0,this.planetCloudPatchMats.length=0,this.celestialBackdropMats.length=0,this.chromatinBridgeMats.length=0,this.chromatinBridgeGroup=null,this.cellNucleusMesh=null,this.cellNucleusMat=null,this.layers.length=0,Nt(this.forestGroveGroup),Nt(this.celestialBackdropGroup),Nt(this.rootGroup);for(const i of this.capytorioPlanetBundles.values())(e=i.equirectTex)==null||e.dispose(),(o=i.regionalTex)==null||o.dispose(),(a=i.continentalTex)==null||a.dispose();this.capytorioPlanetBundles.clear(),this.nauvisPlanetTex=null,this.nauvisRegionalTex=null,this.nauvisContinentalTex=null,this.nauvisDetailTexRef=null,this.nauvisRegionalSpanTiles=0,this.nauvisContinentalSpanTiles=0,this.nauvisDetailSpanTiles=0,this.hasNauvisPlanetMap=!1,this.nauvisPlanetAvgColorHex=null,this.glowWarmTex&&(this.glowWarmTex.userData.sharedAsset=!1,this.glowWarmTex.dispose(),this.glowWarmTex=null),this.glowCoolTex&&(this.glowCoolTex.userData.sharedAsset=!1,this.glowCoolTex.dispose(),this.glowCoolTex=null),this.layersBuilt=!1,this.groveBuilt=!1}}export{Lo as S,Bo as c};
