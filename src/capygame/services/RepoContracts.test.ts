/**
 * Static Repository, Security Headers, Manifest, Chunk-Split, CI Workflow & Clean-Room Mirror Contracts.
 *
 * Zero Three.js or WebGL runtime imports so CI/workflow/build/manifest edits verify in < 100 ms.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

test('Phase 5 Build, Security Headers, Manifest & CI Invariants', () => {
  const root = process.cwd();

  // 1. Security & cache headers in public/_headers
  const headers = fs.readFileSync(path.resolve(root, 'public/_headers'), 'utf8');
  assert.ok(headers.includes('Cross-Origin-Opener-Policy: same-origin-allow-popups'));
  assert.ok(!headers.includes('Cross-Origin-Embedder-Policy: require-corp'));
  assert.ok(headers.includes('X-Content-Type-Options: nosniff'));
  assert.ok(headers.includes('Referrer-Policy: strict-origin-when-cross-origin'));
  assert.ok(headers.includes('/sw.js'));
  assert.ok(headers.includes('/manifest.webmanifest'));
  assert.ok(headers.includes('/data/*'));
  assert.ok(headers.includes('/assets/*.js'));
  assert.ok(headers.includes('/assets/*.css'));
  assert.ok(headers.includes('/assets/*.wasm'));
  assert.ok(
    !headers.includes('/assets/*\n  Cache-Control: public, max-age=31536000, immutable'),
    'unhashed /assets/* images/icons must not be marked immutable'
  );

  // 2. Golden Invariant #2: relative base './' in vite.config.ts
  const viteCfg = fs.readFileSync(path.resolve(root, 'vite.config.ts'), 'utf8');
  assert.ok(viteCfg.includes("base: './'"), "vite.config.ts must preserve base: './'");

  // 3. Manifest JSON validity and every icon/screenshot exists under public/
  const manifestRaw = fs.readFileSync(path.resolve(root, 'public/manifest.webmanifest'), 'utf8');
  const manifest = JSON.parse(manifestRaw) as {
    start_url: string;
    scope: string;
    icons: Array<{ src: string }>;
    screenshots: Array<{ src: string }>;
  };
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  for (const icon of manifest.icons) {
    assert.ok(!icon.src.startsWith('/'), `Manifest icon must be relative: ${icon.src}`);
    assert.ok(
      fs.existsSync(path.resolve(root, 'public', icon.src)),
      `Manifest icon missing on disk: public/${icon.src}`
    );
  }
  for (const shot of manifest.screenshots) {
    assert.ok(!shot.src.startsWith('/'), `Manifest screenshot must be relative: ${shot.src}`);
    assert.ok(
      fs.existsSync(path.resolve(root, 'public', shot.src)),
      `Manifest screenshot missing on disk: public/${shot.src}`
    );
  }

  // 4. GitHub Pages cleanup script protects 'data' directory (present on dev repo; excluded from public mirror)
  const cleanupScriptPath = path.resolve(root, '.github/scripts/cleanup-gh-pages-previews.mjs');
  if (fs.existsSync(cleanupScriptPath)) {
    const cleanupScript = fs.readFileSync(cleanupScriptPath, 'utf8');
    assert.ok(
      cleanupScript.includes("'data'"),
      "cleanup-gh-pages-previews.mjs must protect 'data' directory"
    );
  }

  // 5. tsx is installed in devDependencies, test:unit uses unified scripts/run-unit-tests.mjs, and bun.lock is absent
  const pkg = JSON.parse(fs.readFileSync(path.resolve(root, 'package.json'), 'utf8')) as {
    scripts?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };
  assert.ok(pkg.devDependencies?.tsx, 'tsx must be present in devDependencies');
  assert.ok(
    pkg.scripts?.['test:unit']?.includes('scripts/run-unit-tests.mjs'),
    'test:unit must invoke unified scripts/run-unit-tests.mjs runner'
  );
  assert.equal(fs.existsSync(path.resolve(root, 'bun.lock')), false, 'bun.lock must not exist');

  // 6. Privacy policy & Terms of Service invariants, cross-links, SW precache, and headers
  const privacyHtml = fs.readFileSync(path.resolve(root, 'public/privacy.html'), 'utf8');
  assert.ok(privacyHtml.includes('capy_game_yuzu_ghost_v1'));
  assert.ok(privacyHtml.includes('https://github.com/capyboop/capygame/issues/new/choose'));
  assert.equal(
    privacyHtml.includes('href="https://github.com/capyboop/capygame/issues"'),
    false,
    'privacy.html must use /issues/new/choose rather than bare /issues'
  );
  assert.ok(privacyHtml.includes('./terms.html'), 'privacy.html must link to ./terms.html');
  assert.ok(
    privacyHtml.includes('href="./" target="_top"'),
    'privacy.html return link must use target="_top" so it never nests CapyGame inside a modal iframe'
  );

  const termsHtml = fs.readFileSync(path.resolve(root, 'public/terms.html'), 'utf8');
  assert.ok(termsHtml.includes('zero developer-hosted servers'));
  assert.ok(termsHtml.includes('drive.file'));
  assert.ok(termsHtml.includes('CapyGame-Cloud-Save.json'));
  assert.ok(termsHtml.includes('Google Play Games'));
  assert.ok(termsHtml.toLowerCase().includes('as is'));
  assert.ok(termsHtml.includes('./privacy.html'));
  assert.ok(termsHtml.includes('href="./"'));
  assert.ok(
    termsHtml.includes('href="./" target="_top"'),
    'terms.html return link must use target="_top" so it never nests CapyGame inside a modal iframe'
  );
  assert.ok(termsHtml.includes('https://github.com/capyboop/capygame/issues/new/choose'));
  assert.equal(
    termsHtml.includes('href="https://github.com/capyboop/capygame/issues"'),
    false,
    'terms.html must use /issues/new/choose rather than bare /issues'
  );

  const swJs = fs.readFileSync(path.resolve(root, 'public/sw.js'), 'utf8');
  assert.ok(swJs.includes("'./terms.html'"), 'sw.js must precache ./terms.html');

  const headersFile = fs.readFileSync(path.resolve(root, 'public/_headers'), 'utf8');
  assert.ok(headersFile.includes('/terms.html'), '_headers must cover /terms.html');
});

test('Phase 6 Runtime Performance Invariants: Mode-Scoped Lazy Surface Build, Lean NPC LOD, Non-Blocking Zoom & Lazy Modals', () => {
  const root = process.cwd();
  const managerSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/engine/PlayStyleManager.ts'),
    'utf8'
  );
  const capytorioDataSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/capytorio/core/CapytorioData.ts'),
    'utf8'
  );
  const viewSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/components/CapyGameView.tsx'),
    'utf8'
  );

  // 1. Mode-scoped lazy surface builder isolates Capytorio from Forest districts and 4.24 MB Rapier3D physics worker
  assert.ok(
    managerSrc.includes('private ensureSurfaceReadyForMode(mode: PlayStyle, stage?: CosmicStage)'),
    'PlayStyleManager must expose mode-scoped ensureSurfaceReadyForMode()'
  );
  assert.ok(
    managerSrc.includes('private scheduleForestBackgroundHydration(): void'),
    'PlayStyleManager must hydrate non-active Forest districts incrementally off the click handler'
  );
  assert.equal(
    managerSrc.includes('while (this.buildNextSurfaceStep())'),
    false,
    'PlayStyleManager must not block mode switches with a monolithic synchronous surface build loop'
  );

  // 2. NPC herds use lean LOD tiers while Hero Capybara stays full LOD, and distant inactive herds are hidden
  assert.ok(
    managerSrc.includes('private getNpcCapyLodTier(): CapyLodTier'),
    'PlayStyleManager must compute a lean NPC Capybara LOD tier separate from Hero LOD'
  );
  assert.ok(
    managerSrc.includes('private syncDistrictNpcVisibility(): void'),
    'PlayStyleManager must hide distant inactive district NPC herds while keeping unified island landmarks visible'
  );

  // 3. No synchronous renderer.compile() stall in occluder shader prewarm, and 1 layer per idle slice
  assert.equal(
    managerSrc.includes('this.renderer.compile(this.sanctuaryGroup, this.camera)'),
    false,
    'prewarmOccluderShaderPrograms must not call synchronous renderer.compile() on the main thread'
  );
  assert.ok(
    managerSrc.includes('if (this.isPausedState) {\n          this.gpuEngine.render();'),
    'setSeamlessLogScale must avoid synchronous double-render inside active unpaused click handlers'
  );

  // 4. Capytorio lazy 10-pack .lua hydration gate fetches on demand and guards automatic refreshes behind DEV mode
  assert.ok(
    capytorioDataSrc.includes('export function ensureCapytorioCatalogLoaded(') &&
      capytorioDataSrc.includes('Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV)'),
    'CapytorioData must provide lazy ensureCapytorioCatalogLoaded() and guard automatic refreshes behind DEV mode'
  );

  // 5. Unified Capypedia, Legal/Tutorial & JSON Config modals are lazily split out of CapyGameView cold-boot bundle
  assert.ok(
    viewSrc.includes("import('@capytorio/ui/CapytorioPediaView')"),
    'CapyGameView must lazy-load CapytorioPediaView'
  );
  assert.equal(
    /^\s*import\s+(?!type\b)[\s\S]*?from\s+['"](@capytorio\/ui\/CapytorioPediaView|@capytorio\/core\/CapytorioPedia|\.\/CapytorioPediaView|\.\.\/engine\/CapytorioPedia)['"]/m.test(
      viewSrc
    ),
    false,
    'CapyGameView must never statically import CapytorioPediaView or CapytorioPedia on cold boot'
  );
  assert.ok(
    viewSrc.includes("import('./CapyAboutModal')"),
    'CapyGameView must lazy-load CapyPrivacyModal/CapyTermsModal/CapyTutorialBanner from CapyAboutModal'
  );
  assert.ok(
    viewSrc.includes("import('./CapyJsonConfigModal')"),
    'CapyGameView must lazy-load CapyJsonConfigModal'
  );
  assert.equal(
    viewSrc.includes('PROCEDURAL_CONFIG_PRESETS'),
    false,
    'CapyGameView should not eagerly import PROCEDURAL_CONFIG_PRESETS into index.js'
  );
});

test('Bundle-Diet & Cleanup Pass (v1.2.10): SW precache trim, idle Capytorio autosave, lazy modals & CosmicUniverseBuilder, Forest bounty cleanup', () => {
  const root = process.cwd();
  const swSrc = fs.readFileSync(path.resolve(root, 'public/sw.js'), 'utf8');
  const managerSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/engine/PlayStyleManager.ts'),
    'utf8'
  );
  const viewSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/components/CapyGameView.tsx'),
    'utf8'
  );

  // 1. SW precache excludes 512px icons (755 KB) while keeping favicon.svg & icon-192.png
  assert.equal(
    swSrc.includes('./assets/icon-512.png'),
    false,
    'public/sw.js must not precache 450 KB ./assets/icon-512.png'
  );
  assert.equal(
    swSrc.includes('./assets/icon-maskable-512.png'),
    false,
    'public/sw.js must not precache 305 KB ./assets/icon-maskable-512.png'
  );
  assert.ok(swSrc.includes('./assets/favicon.svg'), 'public/sw.js must keep ./assets/favicon.svg');
  assert.ok(swSrc.includes('./assets/icon-192.png'), 'public/sw.js must keep ./assets/icon-192.png');

  // 2. Periodic Capytorio autosave runs in requestIdleCallback while flushCapytorioAutosave stays synchronous
  assert.ok(
    managerSrc.includes('private scheduleIdleCapytorioAutosave(): void'),
    'PlayStyleManager must schedule periodic Capytorio autosave off-frame via scheduleIdleCapytorioAutosave()'
  );
  assert.ok(
    managerSrc.includes('requestIdleCallback(runSave'),
    'scheduleIdleCapytorioAutosave must use requestIdleCallback with fallback'
  );
  assert.ok(
    managerSrc.includes('public flushCapytorioAutosave(): boolean {\n    this.cancelIdleCapytorioAutosave();'),
    'flushCapytorioAutosave must cancel pending idle callbacks and synchronously serialize'
  );

  // 3. Remaining heavy modals and secondary panels are lazy-loaded via React.lazy out of CapyGameView
  assert.ok(
    viewSrc.includes("import('./CapySettingsModal')"),
    'CapyGameView must lazy-load CapySettingsModal'
  );
  assert.ok(
    viewSrc.includes("import('./CapyDebugReportModal')"),
    'CapyGameView must lazy-load CapyDebugReportModal'
  );
  assert.ok(
    viewSrc.includes("import('./CapyFirstRunSetupModal')"),
    'CapyGameView must lazy-load CapyFirstRunSetupModal'
  );
  assert.ok(
    viewSrc.includes("import('./CapyPerfLogPopover')"),
    'CapyGameView must lazy-load CapyPerfLogPopover'
  );
  assert.ok(
    viewSrc.includes("import('@universe/ui/CapyScaleAtlasAndOptics')"),
    'CapyGameView must lazy-load CapyScaleAtlasAndOptics'
  );
  assert.ok(
    viewSrc.includes("import('./CapyInfographicPanel')"),
    'CapyGameView must lazy-load CapyInfographicPanel'
  );
  assert.ok(
    viewSrc.includes("import('@forest/ui/CapyForestMenuDrawer')"),
    'CapyGameView must lazy-load CapyForestMenuDrawer'
  );

  // 4. Legacy CosmicUniverseBuilder is dynamically imported on demand instead of statically imported/constructed at boot
  assert.ok(
    managerSrc.includes("import type {\n  CosmicUniverseBuilder,"),
    'PlayStyleManager must import CosmicUniverseBuilder as type-only at top level'
  );
  assert.ok(
    managerSrc.includes("import('@universe/CosmicUniverseBuilder')"),
    'PlayStyleManager must dynamically import CosmicUniverseBuilder on demand'
  );
  assert.equal(
    managerSrc.includes('new CosmicUniverseBuilder('),
    false,
    'PlayStyleManager must not eagerly construct CosmicUniverseBuilder in constructor'
  );

  // 5. Unused tickCapytorioEcosystemOnly is removed and Orchard Shake Forest bounty is wired
  assert.equal(
    managerSrc.includes('tickCapytorioEcosystemOnly'),
    false,
    'PlayStyleManager must not contain unused tickCapytorioEcosystemOnly method'
  );
  assert.ok(
    managerSrc.includes("onBountyEvent?.('shake_citrus_trees', 1)"),
    'PlayStyleManager must wire Orchard Shake bounty progress on Sanctuary tree shake'
  );
});

test('v1.3.0 Chunk Split, Safe-Area Cutouts, Android Back Sentinel & TWA Manifest Invariants', () => {
  const managerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/capygame/engine/PlayStyleManager.ts'),
    'utf8'
  );
  const simSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/capygame/universe/SeamlessUniverseSimulator.ts'),
    'utf8'
  );
  const viteSrc = fs.readFileSync(path.resolve(process.cwd(), 'vite.config.ts'), 'utf8');
  const cssSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  const viewSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/capygame/components/CapyGameView.tsx'),
    'utf8'
  );
  const telemetrySrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/capygame/components/TelemetryReadout.tsx'),
    'utf8'
  );
  const quickbarSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/capygame/capytorio/ui/CapytorioQuickbar.tsx'),
    'utf8'
  );
  const nativeBridgeSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/services/NativeBridge.ts'),
    'utf8'
  );

  // 1. ForestDistrictBuilders and ForestMicroDioramaBuilder are dynamically imported on demand
  assert.ok(
    managerSrc.includes("import('@forest/ForestDistrictBuilders')"),
    'PlayStyleManager must dynamically import ForestDistrictBuilders on demand'
  );
  assert.ok(
    managerSrc.includes('public async ensureForestReadyAsync('),
    'PlayStyleManager must expose ensureForestReadyAsync for async Forest chunk hydration'
  );
  assert.match(
    simSrc,
    /import\s+type\s+\{[^}]*ForestMicroDioramaHandle[^}]*\}\s+from\s+'\.\/ForestMicroDioramaBuilder'/,
    'SeamlessUniverseSimulator must import ForestMicroDioramaBuilder as type-only at top level'
  );
  assert.ok(
    simSrc.includes("import('./ForestMicroDioramaBuilder')"),
    'SeamlessUniverseSimulator must dynamically import ForestMicroDioramaBuilder when micro layer builds'
  );
  assert.ok(
    viteSrc.includes("return 'feature-universe';"),
    'vite.config.ts must isolate SeamlessUniverseSimulator + UniverseShaders into feature-universe chunk'
  );
  for (const barrelRel of [
    'src/capygame/universe/index.ts',
    'src/capygame/forest/index.ts',
  ]) {
    const barrelSrc = fs.readFileSync(path.resolve(process.cwd(), barrelRel), 'utf8');
    assert.equal(
      /^\s*(?:import|export)\s+(?!type\b)/m.test(barrelSrc),
      false,
      `${barrelRel} must contain strictly type-only exports (zero runtime imports)`
    );
  }

  // 2. Obsolete breakout gallery screenshot is removed
  assert.equal(
    fs.existsSync(path.resolve(process.cwd(), 'docs/gallery/capygame_breakout.png')),
    false,
    'Obsolete docs/gallery/capygame_breakout.png must be removed'
  );

  // 3. Safe-area cutout utilities exist in CSS and are wired into pinned HUD bars
  for (const cls of [
    '.hud-safe-top',
    '.hud-safe-bottom',
    '.hud-safe-bottom-left',
    '.hud-safe-bottom-right',
    '.hud-safe-flight-panel',
    '.hud-safe-quickbar',
  ]) {
    assert.ok(cssSrc.includes(cls), `src/index.css must define ${cls}`);
  }
  assert.ok(viewSrc.includes('hud-safe-top'), 'CapyGameView top bar must apply hud-safe-top');
  assert.ok(viewSrc.includes('hud-safe-bottom'), 'CapyGameView flight strip must apply hud-safe-bottom');
  assert.ok(
    telemetrySrc.includes('hud-safe-bottom'),
    'TelemetryReadout surface actions must apply hud-safe-bottom'
  );
  assert.ok(
    quickbarSrc.includes('hud-safe-quickbar'),
    'CapytorioQuickbar must apply hud-safe-quickbar'
  );

  // 4. NativeBridge implements popstate history sentinel + Capacitor backButton hook
  assert.ok(
    nativeBridgeSrc.includes("window.addEventListener('popstate', this.handlePopState)"),
    'NativeBridge must listen for popstate to dismiss open modals on Android hardware Back'
  );
  assert.ok(
    nativeBridgeSrc.includes("addListener?.('backButton'"),
    'NativeBridge must wire optional Capacitor backButton listener'
  );

  // 5. Manifest & TWA packaging templates are valid JSON and aligned to v1.3.0
  const manifest = JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'public/manifest.webmanifest'), 'utf8')
  ) as { screenshots: Array<{ label: string }> };
  assert.equal(
    manifest.screenshots.some((s) => s.label.includes('Skydiving Rings')),
    false,
    'public/manifest.webmanifest must not contain stale Skydiving Rings label'
  );

  const assetLinks = JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'public/.well-known/assetlinks.json'), 'utf8')
  ) as Array<{ target?: { namespace?: string; package_name?: string; sha256_cert_fingerprints?: string[] } }>;
  assert.equal(assetLinks[0]?.target?.namespace, 'android_app');
  assert.equal(assetLinks[0]?.target?.package_name, 'com.capyboop.capygame');
  assert.ok((assetLinks[0]?.target?.sha256_cert_fingerprints?.length ?? 0) >= 1);

  const twa = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'twa-manifest.json'), 'utf8')) as {
    packageId: string;
    host: string;
    appVersionName: string;
    minSdkVersion: number;
  };
  const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8')) as {
    version: string;
  };
  assert.equal(twa.packageId, 'com.capyboop.capygame');
  assert.equal(twa.host, 'capyboop.com');
  assert.equal(twa.appVersionName, pkg.version);
  assert.ok(twa.minSdkVersion >= 24);
});

test('v1.5.2 Window Title & Mobile HUD Layout Invariants: CapyBoop Game title, two-row mobile quickbar, and zero HUD overlap', () => {
  const root = process.cwd();
  const indexHtml = fs.readFileSync(path.resolve(root, 'index.html'), 'utf8');
  const cssSrc = fs.readFileSync(path.resolve(root, 'src/index.css'), 'utf8');
  const quickbarSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/capytorio/ui/CapytorioQuickbar.tsx'),
    'utf8'
  );
  const infoPanelSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/capytorio/ui/CapytorioEntityInfoPanel.tsx'),
    'utf8'
  );
  const viewSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/components/CapyGameView.tsx'),
    'utf8'
  );

  // 1. Window title, OpenGraph title, and Apple web app title are set to "Capytorio"
  assert.ok(
    indexHtml.includes('<title>Capytorio</title>'),
    'index.html <title> must be Capytorio'
  );
  assert.ok(
    indexHtml.includes('property="og:title" content="Capytorio"'),
    'index.html og:title must be Capytorio'
  );
  assert.ok(
    indexHtml.includes('name="apple-mobile-web-app-title" content="Capytorio"'),
    'index.html apple-mobile-web-app-title must be Capytorio'
  );

  // 2. CapytorioQuickbar stays on one compact line with icon-only right-side action buttons and combined Character (Inventory+Craft) button
  assert.ok(
    quickbarSrc.includes('flex flex-row items-center justify-between gap-1'),
    'CapytorioQuickbar toolbar must remain a single compact horizontal line on all viewports'
  );
  assert.equal(
    quickbarSrc.includes('capytorio-drawer-craft-btn'),
    false,
    'Separate Craft button must be combined into the Character (Inventory & Crafting) button'
  );
  assert.ok(
    quickbarSrc.includes("drawerTab === 'inventory' || drawerTab === 'craft'"),
    'Combined Character quickbar button must track and toggle both inventory and craft tabs'
  );

  // 3. CapytorioEntityInfoPanel clears the single top line (hidden) and Menu + Capytorio strip (visible)
  assert.ok(
    infoPanelSrc.includes('top-[calc(44px+var(--sat))]'),
    'CapytorioEntityInfoPanel must sit cleanly below the single top line when Menu is hidden'
  );
  assert.ok(
    infoPanelSrc.includes('top-[calc(88px+var(--sat))]'),
    'CapytorioEntityInfoPanel must sit below the Menu bar and Capytorio menu strip when Menu is visible'
  );
  assert.ok(
    infoPanelSrc.includes('data-testid="ufo-altitude-readout"') &&
      infoPanelSrc.includes('<UfoInlineAltitude store={telemetryStore} />'),
    'CapytorioEntityInfoPanel must render live UFO altitude inline alongside coordinates'
  );

  // 4. Unified bottom-right zoom, UFO & space rail stays pixel-locked from surface to multiverse
  assert.ok(
    viewSrc.includes("bottom-[calc(86px+var(--sab))] right-[calc(0.5rem+var(--sar))]"),
    'Unified bottom-right zoom rail must clear the single-line quickbar and stay anchored across surface and space'
  );
  assert.ok(
    viewSrc.includes('variant="ufo_rail_actions"'),
    'CapyGameView must mount UFO Home and Orbit icon buttons inside the bottom-right zoom rail'
  );
  assert.equal(
    viewSrc.includes('speed-rewind-btn') || viewSrc.includes('speed-fast-forward-btn'),
    false,
    'Duplicate Rewind and Fast Forward buttons must be removed in Infinite Zoom'
  );
  assert.equal(
    viewSrc.includes('right-flight-speed-panel'),
    false,
    'Separate right-flight-speed-panel must be consolidated into the unified mobile-zoom-controls rail'
  );
  const trajIdx = viewSrc.indexOf('data-testid="toggle-flight-trajectory-btn"');
  const zoomInIdx = viewSrc.indexOf('data-testid="mobile-zoom-in-btn"');
  const playPauseIdx = viewSrc.indexOf('data-testid="speed-play-pause-btn"');
  const zoomOutIdx = viewSrc.indexOf('data-testid="mobile-zoom-out-btn"');
  assert.ok(
    trajIdx > 0 &&
      zoomInIdx > trajIdx &&
      playPauseIdx > zoomInIdx &&
      zoomOutIdx > playPauseIdx,
    'Unified rail must order controls top-to-bottom as Straight/Spiral -> + -> Pause/Play -> - so - stays anchored'
  );
  assert.equal(
    /\.hud-safe-quickbar\s*\{[^}]*padding-bottom:\s*var\(--sab\)/.test(cssSrc),
    false,
    '.hud-safe-quickbar must not double-stack padding-bottom: var(--sab) on top of bottom safe-area offset'
  );
});

test('v1.10.0 Tabbed Settings Menu Invariants: 6 accessible tabs (including Capytorio), ARIA tablist/tabpanel, keyboard navigation, and Basic/Advanced header toggle', () => {
  const settingsSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/capygame/components/CapySettingsModal.tsx'),
    'utf8'
  );

  for (const tabId of ['gameplay', 'capytorio', 'graphics', 'world', 'audio', 'saves']) {
    assert.ok(
      settingsSrc.includes(`id: '${tabId}'`),
      `CapySettingsModal must define '${tabId}' settings tab`
    );
  }
  assert.ok(
    settingsSrc.includes('data-testid="settings-tablist"'),
    'CapySettingsModal must expose settings-tablist test ID'
  );
  assert.ok(
    settingsSrc.includes('data-testid={`settings-tab-${id}`}'),
    'CapySettingsModal must expose per-tab settings-tab-<id> test IDs'
  );
  assert.ok(
    settingsSrc.includes('role="tablist"') &&
      settingsSrc.includes('role="tab"') &&
      settingsSrc.includes('role="tabpanel"') &&
      settingsSrc.includes('aria-selected={isActive}'),
    'CapySettingsModal must implement accessible ARIA tablist, tab, and tabpanel roles'
  );
  assert.ok(
    settingsSrc.includes("e.key === 'ArrowRight'") && settingsSrc.includes("e.key === 'ArrowLeft'"),
    'CapySettingsModal must support ArrowLeft/ArrowRight keyboard tab navigation'
  );
  assert.ok(
    settingsSrc.includes('data-testid="settings-mode-panel"') &&
      settingsSrc.includes('data-testid="settings-mode-basic-btn"') &&
      settingsSrc.includes('data-testid="settings-mode-advanced-btn"'),
    'CapySettingsModal must preserve Basic/Advanced mode controls in the modal header'
  );
  assert.ok(
    settingsSrc.includes('Delete all save data') &&
      !settingsSrc.includes('Reset State') &&
      settingsSrc.includes('data-testid="settings-delete-save-btn"') &&
      settingsSrc.includes('data-testid="confirm-delete-save-dialog"') &&
      settingsSrc.includes('data-testid="confirm-delete-save-btn"') &&
      settingsSrc.includes('data-testid="cancel-delete-save-btn"') &&
      !settingsSrc.includes('window.confirm'),
    'CapySettingsModal must label save deletion as "Delete all save data" and guard it behind an in-app confirmation dialog'
  );
});

test('v1.11.0 Rationalised Capytorio Top Line, Menu-Hidden World/Alt, and Dedicated Capytorio Settings Tab', () => {
  const root = process.cwd();
  const hudSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/capytorio/ui/CapytorioHud.tsx'),
    'utf8'
  );
  const viewSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/components/CapyGameView.tsx'),
    'utf8'
  );
  const settingsSrc = fs.readFileSync(
    path.resolve(root, 'src/capygame/components/CapySettingsModal.tsx'),
    'utf8'
  );

  // 1. CapytorioHud no longer renders a second floating top-right row or onscreen Alt button
  assert.equal(
    hudSrc.includes('data-testid="capytorio-top-right-menu"'),
    false,
    'CapytorioHud must not render a second floating top-right row'
  );
  assert.equal(
    hudSrc.includes('data-testid="capytorio-alt-mode-btn"'),
    false,
    'CapytorioHud must not keep Alt-Mode floating onscreen in the history strip'
  );
  assert.equal(
    hudSrc.includes('data-testid="capytorio-drawer-worldgen-btn"'),
    false,
    'CapytorioHud must not keep World floating onscreen outside the Menu'
  );

  // 2. CapyGameView uses one consistent floating pill top-right cluster (Tech, Help, Menu)
  //    and tucks World & Alt cleanly inside the unified top-menu-dropdown (zero second-row menu strip or duplicate Factory Settings button)
  assert.ok(
    viewSrc.includes('data-testid="unified-top-bar"') &&
      viewSrc.includes('data-testid="collapsed-top-right-bar"') &&
      viewSrc.includes('data-testid="capytorio-drawer-tech-btn"') &&
      viewSrc.includes('data-testid="capytorio-drawer-pedia-btn"') &&
      viewSrc.includes('data-testid="reveal-top-bar-btn"'),
    'CapyGameView must render Tech, Capypedia/Help, and Menu together along the single floating top pill line'
  );
  assert.ok(
    viewSrc.includes('data-testid="top-menu-dropdown"') &&
      viewSrc.includes('data-testid="capytorio-drawer-worldgen-btn"') &&
      viewSrc.includes('data-testid="capytorio-alt-mode-btn"'),
    'CapyGameView must place World and Alt inside the unified top-menu-dropdown'
  );
  assert.equal(
    viewSrc.includes('data-testid="capytorio-menu-strip"'),
    false,
    'CapyGameView must not render a second dangling capytorio-menu-strip below the top bar'
  );
  assert.equal(
    viewSrc.includes('data-testid="capytorio-menu-settings-btn"'),
    false,
    'CapyGameView must not duplicate Settings as a separate Factory Settings pill'
  );

  // 3. Dedicated Capytorio tab in CapySettingsModal houses all Capytorio game settings
  for (const testId of [
    'settings-capytorio-camera-mode',
    'settings-capytorio-alt-mode',
    'settings-capytorio-belt-spill',
    'settings-capytorio-worldgen-btn',
    'settings-capytorio-beacon-btn',
  ]) {
    assert.ok(
      settingsSrc.includes(`data-testid="${testId}"`),
      `CapySettingsModal Capytorio tab must include ${testId}`
    );
  }
});


test('CI workflows run lint and fast test:ci concurrently with strict exit-code checks before build:vite', () => {
  const root = process.cwd();
  const pkg = JSON.parse(fs.readFileSync(path.resolve(root, 'package.json'), 'utf8')) as {
    scripts?: Record<string, string>;
  };

  assert.equal(
    pkg.scripts?.build,
    'tsc -p tsconfig.json --noEmit && vite build',
    'Local npm run build must remain unchanged (tsc + vite build)'
  );
  assert.equal(
    pkg.scripts?.['build:vite'],
    'vite build',
    'package.json must expose build:vite for CI pipelines that already ran lint'
  );
  assert.equal(
    pkg.scripts?.lint,
    'tsc -p tsconfig.json --noEmit',
    'package.json lint script must remain strict tsc --noEmit'
  );
  assert.ok(
    pkg.scripts?.['test:ci']?.includes('scripts/test-changed.mjs --ci'),
    'package.json must expose fast test:ci script for GitHub Actions'
  );

  const assertParallelWorkflow = (relPath: string) => {
    const wfPath = path.resolve(root, relPath);
    const wf = fs.readFileSync(wfPath, 'utf8');
    assert.equal(/^\t/m.test(wf), false, `${relPath} must not contain tab indentation`);
    assert.ok(wf.includes('set -euo pipefail'), `${relPath} must enable set -euo pipefail`);
    assert.match(
      wf,
      /npm run lint(?:\s+--[^\n&]*)?\s+&\s*\n\s*PID_LINT=\$!/,
      `${relPath} must background npm run lint`
    );
    assert.match(
      wf,
      /npm run test:ci[\s\S]*?PID_TEST=\$!/,
      `${relPath} must background fast npm run test:ci`
    );
    assert.match(
      wf,
      /LINT_STATUS=0\s*\n\s*wait "\$PID_LINT" \|\| LINT_STATUS=\$\?/,
      `${relPath} must explicitly capture PID_LINT exit code`
    );
    assert.match(
      wf,
      /TEST_STATUS=0\s*\n\s*wait "\$PID_TEST" \|\| TEST_STATUS=\$\?/,
      `${relPath} must explicitly capture PID_TEST exit code`
    );
    if (wf.includes('PID_BUILD=$!')) {
      assert.match(
        wf,
        /BUILD_STATUS=0\s*\n\s*wait "\$PID_BUILD" \|\| BUILD_STATUS=\$\?/,
        `${relPath} must explicitly capture PID_BUILD exit code`
      );
      assert.match(
        wf,
        /if \[ "\$LINT_STATUS" -ne 0 \] \|\| \[ "\$TEST_STATUS" -ne 0 \] \|\| \[ "\$BUILD_STATUS" -ne 0 \]; then[\s\S]*?exit 1\s*\n\s*fi/,
        `${relPath} must fail the job if lint, tests, or parallel build exits non-zero`
      );
    } else {
      assert.match(
        wf,
        /if \[ "\$LINT_STATUS" -ne 0 \] \|\| \[ "\$TEST_STATUS" -ne 0 \]; then[\s\S]*?exit 1\s*\n\s*fi/,
        `${relPath} must fail the job if either parallel check exits non-zero`
      );
    }
    assert.match(wf, /^\s+npm run build:vite\s*$/m, `${relPath} must run npm run build:vite`);
    assert.equal(
      /^\s+npm run build\s*$/m.test(wf),
      false,
      `${relPath} must not redundantly run npm run build (double tsc)`
    );
    assert.match(wf, /^\s+npm run verify:playstore\s*$/m, `${relPath} must run npm run verify:playstore`);
  };

  // Publicly exported workflow: assert unconditionally
  assertParallelWorkflow('.github/workflows/deploy-branch.yml');

  // Dev-only workflow (excluded from clean-room public mirror): assert whenever present
  const cfPath = path.resolve(root, '.github/workflows/deploy-cloudflare.yml');
  if (fs.existsSync(cfPath)) {
    assertParallelWorkflow('.github/workflows/deploy-cloudflare.yml');
    const cfWf = fs.readFileSync(cfPath, 'utf8');
    assert.ok(
      cfWf.includes('find dist -type f -size +25M'),
      'deploy-cloudflare.yml must preserve the 25 MiB per-asset check'
    );
    assert.ok(
      cfWf.includes('cf-mitigated') &&
        cfWf.includes('is_cloudflare_bot_challenge') &&
        cfWf.includes('/workers/scripts/capygame/deployments'),
      'deploy-cloudflare.yml must verify active Worker deployments via Cloudflare API when Bot Fight Mode challenges curl with HTTP 403'
    );

    // Behavioral check: only Cloudflare 403 bot challenges pass classification; 502, 404, and non-Cloudflare 403 must still fail
    const classifyScript = [
      'set -euo pipefail',
      'header_value() {',
      '  local file="$1"; local name="$2"',
      '  tr -d "\\r" < "${file}" | awk -v target="${name}" \'index($0,":")>0 { key=substr($0,1,index($0,":")-1); if(tolower(key)==tolower(target)){ val=substr($0,index($0,":")+1); sub(/^[ \\t]+/,"",val); last=val } } END{ print last }\'',
      '}',
      'is_cloudflare_bot_challenge() {',
      '  local status="$1"; local hdr_file="$2"; local body_file="$3"',
      '  [ "${status}" = "403" ] || return 1',
      '  local mitigated server',
      '  mitigated="$(header_value "${hdr_file}" "cf-mitigated")"',
      '  [ -n "${mitigated}" ] && return 0',
      '  server="$(header_value "${hdr_file}" "server" | tr "[:upper:]" "[:lower:]")"',
      '  if [ "${server}" = "cloudflare" ] && [ -s "${body_file}" ] && grep -Eiq "Just a moment|challenge-platform|cf-chl|Attention Required|Enable JavaScript and cookies" "${body_file}"; then return 0; fi',
      '  return 1',
      '}',
      'HDR="$(mktemp)"; BODY="$(mktemp)"; trap \'rm -f "$HDR" "$BODY"\' EXIT',
      'printf "HTTP/2 403\\r\\ncf-mitigated: challenge\\r\\nserver: cloudflare\\r\\n" > "$HDR"; : > "$BODY"',
      'is_cloudflare_bot_challenge 403 "$HDR" "$BODY"',
      'printf "HTTP/2 403\\r\\nserver: cloudflare\\r\\n" > "$HDR"; printf "<title>Just a moment...</title>" > "$BODY"',
      'is_cloudflare_bot_challenge 403 "$HDR" "$BODY"',
      'printf "HTTP/2 403\\r\\nserver: nginx\\r\\n" > "$HDR"; printf "Forbidden" > "$BODY"',
      '! is_cloudflare_bot_challenge 403 "$HDR" "$BODY"',
      'printf "HTTP/2 502\\r\\ncf-mitigated: challenge\\r\\nserver: cloudflare\\r\\n" > "$HDR"',
      '! is_cloudflare_bot_challenge 502 "$HDR" "$BODY"',
    ].join('\n');
    execFileSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', classifyScript], {
      stdio: 'pipe',
    });
  }

  // Genuine behavioral check of the exact parallel wait pattern under bash -eo pipefail
  const combos: Array<{ lintExit: number; testExit: number; expectedExit: number }> = [
    { lintExit: 0, testExit: 0, expectedExit: 0 },
    { lintExit: 2, testExit: 0, expectedExit: 1 },
    { lintExit: 0, testExit: 1, expectedExit: 1 },
    { lintExit: 2, testExit: 1, expectedExit: 1 },
  ];

  for (const combo of combos) {
    const script = [
      'set -euo pipefail',
      `(exit ${combo.lintExit}) &`,
      'PID_LINT=$!',
      `(exit ${combo.testExit}) &`,
      'PID_TEST=$!',
      'LINT_STATUS=0',
      'wait "$PID_LINT" || LINT_STATUS=$?',
      'TEST_STATUS=0',
      'wait "$PID_TEST" || TEST_STATUS=$?',
      'if [ "$LINT_STATUS" -ne 0 ] || [ "$TEST_STATUS" -ne 0 ]; then',
      '  exit 1',
      'fi',
    ].join('\n');

    let actualExit = 0;
    try {
      execFileSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', script], {
        stdio: 'pipe',
      });
    } catch (err) {
      actualExit = (err as { status?: number }).status ?? 1;
    }
    assert.equal(
      actualExit,
      combo.expectedExit,
      `Parallel wait combo (lint=${combo.lintExit}, test=${combo.testExit}) must exit ${combo.expectedExit}`
    );
  }
});

test('deploy-branch.yml deploys main, beta, and same-repo PR previews while preserving /beta/ and /pull/', async () => {
  const root = process.cwd();
  const wfPath = path.resolve(root, '.github/workflows/deploy-branch.yml');
  assert.equal(fs.existsSync(wfPath), true, 'deploy-branch.yml must exist');
  const wf = fs.readFileSync(wfPath, 'utf8');

  assert.equal(/^\t/m.test(wf), false, 'deploy-branch.yml must not contain tab indentation');

  const pushBlockMatch = wf.match(/^  push:\n([\s\S]*?)^  pull_request:/m);
  assert.ok(pushBlockMatch, 'deploy-branch.yml must define a push trigger block');
  assert.match(pushBlockMatch[1], /^\s+- main\s*$/m, 'push.branches must include main');
  assert.match(pushBlockMatch[1], /^\s+- beta\s*$/m, 'push.branches must include beta');

  const prBlockMatch = wf.match(/^  pull_request:\n([\s\S]*?)^  workflow_dispatch:/m);
  assert.ok(prBlockMatch, 'deploy-branch.yml must define a pull_request trigger block');
  assert.match(prBlockMatch[1], /^\s+- main\s*$/m, 'pull_request.branches must include main');
  assert.match(prBlockMatch[1], /^\s+- beta\s*$/m, 'pull_request.branches must include beta');

  const buildJobMatch = wf.match(/^  build:\n([\s\S]*?)^  deploy:/m);
  assert.ok(buildJobMatch, 'deploy-branch.yml must define a build job before deploy');
  const buildJob = buildJobMatch[1];
  assert.match(
    buildJob,
    /^\s{4}timeout-minutes:\s*15\s*$/m,
    'build job must enforce timeout-minutes: 15 so hung tests never stall deploys for hours'
  );
  assert.match(
    buildJob,
    /concurrency:\s*\n\s+group:[^\n]*github\.event\.inputs\.target_branch[\s\S]*?cancel-in-progress:\s*true/,
    'build job must isolate target_branch and cancel superseded builds via cancel-in-progress: true'
  );

  const deployJobMatch = wf.match(/^  deploy:\n([\s\S]*)$/m);
  assert.ok(deployJobMatch, 'deploy-branch.yml must define a deploy job');
  const deployJob = deployJobMatch[1];
  assert.match(
    deployJob,
    /^\s{4}timeout-minutes:\s*10\s*$/m,
    'deploy job must enforce timeout-minutes: 10'
  );

  const deployIfMatch = deployJob.match(/^\s{4}if:\s*(.+)$/m);
  assert.ok(deployIfMatch, 'deploy job must define an if: condition');
  const deployIf = deployIfMatch[1].trim();
  assert.ok(
    deployIf.includes("needs.build.outputs.skip != 'true'"),
    'deploy job must respect needs.build.outputs.skip'
  );
  assert.ok(
    deployIf.includes(
      "(github.event_name != 'pull_request' || github.event.pull_request.head.repo.full_name == github.repository)"
    ),
    'deploy job must gate pull_request deploys strictly to same-repo PRs'
  );
  assert.equal(
    deployIf.includes("github.ref == 'refs/heads/main'"),
    false,
    'deploy job must not restrict deployments solely to refs/heads/main'
  );
  assert.match(
    deployJob,
    /group:\s*deploy-pages[\s\S]*?cancel-in-progress:\s*false/,
    'deploy job must serialize gh-pages updates via deploy-pages concurrency group'
  );

  

  const rootRsyncMatch = deployJob.match(/if \[ "\$\{TARGET_DIR\}" = "\." \]; then([\s\S]*?)else/);
  assert.ok(rootRsyncMatch, 'deploy job must have a TARGET_DIR = "." rsync branch');
  assert.ok(rootRsyncMatch[1].includes("--exclude '.git/'"), 'root rsync must preserve .git/');
  assert.ok(rootRsyncMatch[1].includes("--exclude 'pull/'"), 'root rsync must preserve pull/');
  assert.ok(rootRsyncMatch[1].includes("--exclude 'beta/'"), 'root rsync must preserve beta/');

  assert.match(
    deployJob,
    /- name: Comment PR with preview link\n\s+if: needs\.build\.outputs\.pr != ''/,
    'Comment PR with preview link step must guard on non-empty PR output'
  );

  const extractGithubScriptBlock = (workflowYaml: string, stepName: string): string => {
    const escaped = stepName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const stepMatch = workflowYaml.match(
      new RegExp(`- name:\\s*${escaped}\\s*\\n[\\s\\S]*?\\n([ \\t]+)script:\\s*\\|\\s*\\n`)
    );
    assert.ok(stepMatch, `Workflow must include step "${stepName}" with a script: | block`);
    const startIdx = (stepMatch.index ?? 0) + stepMatch[0].length;
    const remaining = workflowYaml.slice(startIdx).split('\n');
    const firstNonEmpty = remaining.find((line) => line.trim().length > 0);
    assert.ok(firstNonEmpty, `Step "${stepName}" script block must not be empty`);
    const indent = firstNonEmpty.match(/^(\s*)/)?.[1].length ?? 0;
    const lines: string[] = [];
    for (const line of remaining) {
      if (line.trim().length === 0) {
        lines.push('');
        continue;
      }
      const lineIndent = line.match(/^(\s*)/)?.[1].length ?? 0;
      if (lineIndent < indent) break;
      lines.push(line.slice(indent));
    }
    return lines.join('\n').trim();
  };

  const AsyncFunctionCtor = Object.getPrototypeOf(async function () {}).constructor as new (
    ...args: string[]
  ) => (...callArgs: unknown[]) => Promise<void>;

  const targetScript = extractGithubScriptBlock(wf, 'Determine deployment target');
  assert.equal(
    targetScript.includes('${{'),
    false,
    'Determine deployment target script must not inline raw GitHub expressions'
  );
  const runTargetScript = new AsyncFunctionCtor('context', 'github', 'core', targetScript);

  const runTargetCase = async (options: {
    eventName: string;
    ref: string;
    sha?: string;
    payload?: Record<string, unknown>;
    openPrs?: Array<{ number: number }>;
    prFiles?: Array<{ filename: string }>;
  }) => {
    const prevBase = process.env.BASE_PREVIEW_URL;
    process.env.BASE_PREVIEW_URL = 'https://example-owner.github.io/capygame';
    const outputs: Record<string, string> = {};
    const failed: string[] = [];
    let pullsListCalls = 0;

    const context = {
      eventName: options.eventName,
      ref: options.ref,
      sha: options.sha ?? 'deadbeef1234',
      repo: { owner: 'example-owner', repo: 'capygame' },
      payload: options.payload ?? {},
    };
    const github = {
      rest: {
        pulls: {
          list: async () => {
            pullsListCalls += 1;
            return { data: options.openPrs ?? [] };
          },
          listFiles: async () => ({ data: options.prFiles ?? [] }),
        },
      },
      paginate: async () => options.prFiles ?? [],
    };
    const core = {
      setOutput: (k: string, v: string) => {
        outputs[k] = v;
      },
      setFailed: (msg: string) => {
        failed.push(msg);
      },
      warning: () => {},
      info: () => {},
      summary: {
        addRaw: () => ({ write: () => {} }),
      },
    };

    try {
      await runTargetScript(context, github, core);
    } finally {
      if (prevBase === undefined) delete process.env.BASE_PREVIEW_URL;
      else process.env.BASE_PREVIEW_URL = prevBase;
    }

    assert.deepEqual(failed, [], 'Determine deployment target should not fail for valid inputs');
    return { outputs, pullsListCalls };
  };

  // 1. Direct push to main -> root '.'
  const pushMain = await runTargetCase({ eventName: 'push', ref: 'refs/heads/main' });
  assert.equal(pushMain.outputs.target_dir, '.');
  assert.equal(pushMain.outputs.preview_url, 'https://example-owner.github.io/capygame/');
  assert.equal(pushMain.outputs.skip, 'false');
  assert.equal(pushMain.outputs.pr, '');
  assert.equal(pushMain.pullsListCalls, 0);

  // 2. Direct push to beta -> 'beta' with ZERO pulls.list lookups (even if a beta->main PR is open)
  const pushBeta = await runTargetCase({
    eventName: 'push',
    ref: 'refs/heads/beta',
    openPrs: [{ number: 99 }],
  });
  assert.equal(pushBeta.outputs.target_dir, 'beta');
  assert.equal(pushBeta.outputs.preview_url, 'https://example-owner.github.io/capygame/beta/');
  assert.equal(pushBeta.outputs.skip, 'false');
  assert.equal(pushBeta.outputs.pr, '');
  assert.equal(pushBeta.pullsListCalls, 0, 'push to beta must not look up open beta->main PRs');

  // 3. Feature PR targeting main -> pull/42
  const prToMain = await runTargetCase({
    eventName: 'pull_request',
    ref: 'refs/pull/42/merge',
    payload: { pull_request: { number: 42, head: { ref: 'feat/demo', sha: 'abc111' }, base: { ref: 'main' } } },
    prFiles: [{ filename: 'src/App.tsx' }],
  });
  assert.equal(prToMain.outputs.target_dir, 'pull/42');
  assert.equal(prToMain.outputs.preview_url, 'https://example-owner.github.io/capygame/pull/42/');
  assert.equal(prToMain.outputs.skip, 'false');
  assert.equal(prToMain.outputs.pr, '42');

  // 4. Feature PR targeting beta -> pull/43
  const prToBeta = await runTargetCase({
    eventName: 'pull_request',
    ref: 'refs/pull/43/merge',
    payload: { pull_request: { number: 43, head: { ref: 'feat/beta-ui', sha: 'abc222' }, base: { ref: 'beta' } } },
    prFiles: [{ filename: 'src/App.tsx' }],
  });
  assert.equal(prToBeta.outputs.target_dir, 'pull/43');
  assert.equal(prToBeta.outputs.preview_url, 'https://example-owner.github.io/capygame/pull/43/');
  assert.equal(prToBeta.outputs.skip, 'false');
  assert.equal(prToBeta.outputs.pr, '43');

  // 5. Promotion PR (beta -> main) isolates to pull/45 instead of overwriting /beta/
  const betaToMainPr = await runTargetCase({
    eventName: 'pull_request',
    ref: 'refs/pull/45/merge',
    payload: { pull_request: { number: 45, head: { ref: 'beta', sha: 'abc333' }, base: { ref: 'main' } } },
    prFiles: [{ filename: 'src/App.tsx' }],
  });
  assert.equal(betaToMainPr.outputs.target_dir, 'pull/45');
  assert.equal(betaToMainPr.outputs.preview_url, 'https://example-owner.github.io/capygame/pull/45/');
  assert.equal(betaToMainPr.outputs.skip, 'false');
  assert.equal(betaToMainPr.outputs.pr, '45');

  // 6. Back-merge PR (main -> beta) isolates to pull/46 instead of overwriting live root /
  const mainToBetaPr = await runTargetCase({
    eventName: 'pull_request',
    ref: 'refs/pull/46/merge',
    payload: { pull_request: { number: 46, head: { ref: 'main', sha: 'abc444' }, base: { ref: 'beta' } } },
    prFiles: [{ filename: 'src/App.tsx' }],
  });
  assert.equal(mainToBetaPr.outputs.target_dir, 'pull/46');
  assert.equal(mainToBetaPr.outputs.preview_url, 'https://example-owner.github.io/capygame/pull/46/');
  assert.equal(mainToBetaPr.outputs.skip, 'false');
  assert.equal(mainToBetaPr.outputs.pr, '46');

  // 7. Docs-only PR skips build and deploy
  const docsPr = await runTargetCase({
    eventName: 'pull_request',
    ref: 'refs/pull/44/merge',
    payload: { pull_request: { number: 44, head: { ref: 'docs/readme', sha: 'abc555' }, base: { ref: 'main' } } },
    prFiles: [{ filename: 'README.md' }, { filename: 'TESTING.md' }],
  });
  assert.equal(docsPr.outputs.skip, 'true');

  // 8. workflow_dispatch on feature branch without open PR respects allow_without_pr
  const manualSkipped = await runTargetCase({
    eventName: 'workflow_dispatch',
    ref: 'refs/heads/main',
    payload: { inputs: { target_branch: 'feat/manual', allow_without_pr: false } },
    openPrs: [],
  });
  assert.equal(manualSkipped.outputs.skip, 'true');
  assert.equal(manualSkipped.pullsListCalls, 1);

  const manualAllowed = await runTargetCase({
    eventName: 'workflow_dispatch',
    ref: 'refs/heads/main',
    payload: { inputs: { target_branch: 'feat/manual', allow_without_pr: true } },
    openPrs: [],
  });
  assert.equal(manualAllowed.outputs.target_dir, 'pull/feat-manual');
  assert.equal(
    manualAllowed.outputs.preview_url,
    'https://example-owner.github.io/capygame/pull/feat-manual/'
  );
  assert.equal(manualAllowed.outputs.skip, 'false');

  // 9. workflow_dispatch targeting beta deploys to beta without needing a PR
  const manualBeta = await runTargetCase({
    eventName: 'workflow_dispatch',
    ref: 'refs/heads/main',
    payload: { inputs: { target_branch: 'beta', allow_without_pr: false } },
    openPrs: [{ number: 99 }],
  });
  assert.equal(manualBeta.outputs.target_dir, 'beta');
  assert.equal(manualBeta.outputs.preview_url, 'https://example-owner.github.io/capygame/beta/');
  assert.equal(manualBeta.outputs.skip, 'false');
  assert.equal(manualBeta.outputs.pr, '');
  assert.equal(manualBeta.pullsListCalls, 0);

  // Behavioral verification of Comment PR with preview link step
  const commentScript = extractGithubScriptBlock(wf, 'Comment PR with preview link');
  assert.equal(
    commentScript.includes('${{'),
    false,
    'Comment PR with preview link script must not inline raw GitHub expressions'
  );
  const runCommentScript = new AsyncFunctionCtor('context', 'github', 'core', commentScript);

  const runCommentCase = async (options: {
    prNumber: string;
    previewUrl: string;
    existingComments?: Array<{ id: number; body: string }>;
  }) => {
    const prevPr = process.env.PR_NUMBER;
    const prevUrl = process.env.PREVIEW_URL;
    process.env.PR_NUMBER = options.prNumber;
    process.env.PREVIEW_URL = options.previewUrl;
    const createCalls: Array<{ issue_number: number; body: string }> = [];
    const updateCalls: Array<{ comment_id: number; body: string }> = [];
    const infoLogs: string[] = [];

    const context = {
      serverUrl: 'https://github.com',
      runId: 98765,
      repo: { owner: 'example-owner', repo: 'capygame' },
    };
    const github = {
      rest: {
        issues: {
          listComments: async () => ({ data: options.existingComments ?? [] }),
          createComment: async (args: { issue_number: number; body: string }) => {
            createCalls.push(args);
          },
          updateComment: async (args: { comment_id: number; body: string }) => {
            updateCalls.push(args);
          },
        },
      },
    };
    const core = {
      info: (msg: string) => {
        infoLogs.push(msg);
      },
    };

    try {
      await runCommentScript(context, github, core);
    } finally {
      if (prevPr === undefined) delete process.env.PR_NUMBER;
      else process.env.PR_NUMBER = prevPr;
      if (prevUrl === undefined) delete process.env.PREVIEW_URL;
      else process.env.PREVIEW_URL = prevUrl;
    }

    return { createCalls, updateCalls, infoLogs };
  };

  // Defensive skip when PR_NUMBER or PREVIEW_URL is missing
  const commentSkipped = await runCommentCase({ prNumber: '', previewUrl: '' });
  assert.equal(commentSkipped.createCalls.length, 0);
  assert.equal(commentSkipped.updateCalls.length, 0);
  assert.equal(commentSkipped.infoLogs.length, 1);

  // Create new preview comment with clickable preview and workflow run links
  const commentCreated = await runCommentCase({
    prNumber: '42',
    previewUrl: 'https://example-owner.github.io/capygame/pull/42/',
    existingComments: [],
  });
  assert.equal(commentCreated.createCalls.length, 1);
  assert.equal(commentCreated.updateCalls.length, 0);
  assert.equal(commentCreated.createCalls[0].issue_number, 42);
  assert.ok(commentCreated.createCalls[0].body.includes('<!-- capy-pages-preview -->'));
  assert.ok(
    commentCreated.createCalls[0].body.includes(
      '[Open Preview](https://example-owner.github.io/capygame/pull/42/)'
    )
  );
  assert.ok(
    commentCreated.createCalls[0].body.includes(
      '[98765](https://github.com/example-owner/capygame/actions/runs/98765)'
    )
  );

  // Update existing preview comment idempotently
  const commentUpdated = await runCommentCase({
    prNumber: '42',
    previewUrl: 'https://example-owner.github.io/capygame/pull/42/',
    existingComments: [{ id: 555, body: '<!-- capy-pages-preview -->\nold body' }],
  });
  assert.equal(commentUpdated.createCalls.length, 0);
  assert.equal(commentUpdated.updateCalls.length, 1);
  assert.equal(commentUpdated.updateCalls[0].comment_id, 555);
  assert.ok(
    commentUpdated.updateCalls[0].body.includes(
      '[Open Preview](https://example-owner.github.io/capygame/pull/42/)'
    )
  );

  // Behavioral verification of Generate PR preview metadata step
  const prMetaScript = extractGithubScriptBlock(wf, 'Generate PR preview metadata');
  assert.equal(
    prMetaScript.includes('${{'),
    false,
    'Generate PR preview metadata script must not inline raw GitHub expressions'
  );
  const { createRequire } = await import('node:module');
  const scriptRequire = createRequire(import.meta.url);
  const runPrMetaScript = new AsyncFunctionCtor(
    'context',
    'github',
    'core',
    'require',
    prMetaScript
  );
  const tmpMetaDir = fs.mkdtempSync(path.join(os.tmpdir(), 'capy-pr-meta-'));
  const tmpMetaPath = path.join(tmpMetaDir, 'pr-preview.json');
  const prevPrEnv = process.env.PR_NUMBER;
  const prevPreviewEnv = process.env.PREVIEW_URL;
  const prevRefEnv = process.env.CHECKOUT_REF;
  const prevOutEnv = process.env.PR_METADATA_PATH;
  try {
    process.env.PR_NUMBER = '54';
    process.env.PREVIEW_URL = 'https://example-owner.github.io/capygame/pull/54/';
    process.env.CHECKOUT_REF = 'abcdef1234567890';
    process.env.PR_METADATA_PATH = tmpMetaPath;
    const logs: string[] = [];
    const warnings: string[] = [];
    await runPrMetaScript(
      {
        serverUrl: 'https://github.com',
        repo: { owner: 'example-owner', repo: 'capygame' },
        payload: {},
      },
      {
        rest: {
          pulls: {
            get: async ({ pull_number }: { pull_number: number }) => ({
              data: {
                number: pull_number,
                title: 'feat(capypedia): in-game PR testing instructions',
                body: '## Summary\n\nSummary text.\n\n## Human Testing\n\n1. Verify step one.',
                html_url: `https://github.com/example-owner/capygame/pull/${pull_number}`,
                head: { ref: 'feat/pr-preview', sha: 'deadbeef1234567' },
                base: { ref: 'main' },
                draft: false,
                updated_at: '2026-12-03T02:00:00Z',
              },
            }),
          },
        },
      },
      {
        info: (m: string) => logs.push(m),
        warning: (m: string) => warnings.push(m),
      },
      scriptRequire
    );
    assert.equal(warnings.length, 0);
    assert.equal(fs.existsSync(tmpMetaPath), true, 'Must write pr-preview.json for PR builds');
    const written = JSON.parse(fs.readFileSync(tmpMetaPath, 'utf8')) as {
      number: number;
      title: string;
      body: string;
      htmlUrl: string;
      repoFullName: string;
      headBranch: string;
      baseBranch: string;
      headSha: string;
      previewUrl: string;
    };
    assert.equal(written.number, 54);
    assert.equal(written.repoFullName, 'example-owner/capygame');
    assert.equal(written.headBranch, 'feat/pr-preview');
    assert.equal(written.baseBranch, 'main');
    assert.equal(written.headSha, 'deadbeef1234567');
    assert.equal(written.previewUrl, 'https://example-owner.github.io/capygame/pull/54/');
    assert.ok(written.body.includes('## Human Testing'));
  } finally {
    if (prevPrEnv === undefined) delete process.env.PR_NUMBER;
    else process.env.PR_NUMBER = prevPrEnv;
    if (prevPreviewEnv === undefined) delete process.env.PREVIEW_URL;
    else process.env.PREVIEW_URL = prevPreviewEnv;
    if (prevRefEnv === undefined) delete process.env.CHECKOUT_REF;
    else process.env.CHECKOUT_REF = prevRefEnv;
    if (prevOutEnv === undefined) delete process.env.PR_METADATA_PATH;
    else process.env.PR_METADATA_PATH = prevOutEnv;
    fs.rmSync(tmpMetaDir, { recursive: true, force: true });
  }
});


test('Modular test scripts, scripts/run-unit-tests.mjs, and scripts/test-changed.mjs map changed files and CI mode cleanly', async () => {
  const root = process.cwd();
  const pkgPath = path.resolve(root, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')) as { scripts?: Record<string, string> };
  assert.ok(pkg.scripts?.['test:changed']?.includes('scripts/test-changed.mjs'));
  assert.ok(pkg.scripts?.['test:ci']?.includes('scripts/test-changed.mjs --ci'));
  assert.equal(pkg.scripts?.['test:unit'], 'node scripts/run-unit-tests.mjs --group=all');
  assert.equal(pkg.scripts?.['test:unit:fast'], 'node scripts/run-unit-tests.mjs --group=fast');
  assert.equal(pkg.scripts?.['test:unit:core'], 'node scripts/run-unit-tests.mjs --group=core');
  assert.equal(pkg.scripts?.['test:unit:universe'], 'node scripts/run-unit-tests.mjs --group=universe');
  assert.equal(pkg.scripts?.['test:unit:capytorio'], 'node scripts/run-unit-tests.mjs --group=capytorio');
  assert.ok(pkg.scripts?.['test:unit:tutorial:soak']?.includes('CAPY_TUTORIAL_FULL_SEEDS=1'));

  const runnerPath = path.resolve(root, 'scripts/run-unit-tests.mjs');
  const {
    ALL_UNIT_SUITES,
    CI_SMOKE_SUITES,
    DEFAULT_FAST_SLOW_REVIEW_MS,
    DEFAULT_FAST_TEST_TIMEOUT_MS,
    DEFAULT_HEAVY_SLOW_REVIEW_MS,
    DEFAULT_HEAVY_TEST_TIMEOUT_MS,
    FAST_UNIT_SUITES,
    HEAVY_TEST_AFFINITY_GROUPS,
    HEAVY_TEST_WEIGHT_HINTS,
    HEAVY_TUTORIAL_SUITES,
    buildWorkUnits,
    extractTopLevelTestPatterns,
    groupHeavyPoolEntriesByAffinity,
    parseCliArgs,
    partitionSuitesForWorkers,
    resolveSuiteGroup,
    resolveTestTimeBudgetMs,
  } = (await import(`file://${runnerPath}`)) as {
    ALL_UNIT_SUITES: string[];
    CI_SMOKE_SUITES: string[];
    DEFAULT_FAST_SLOW_REVIEW_MS: number;
    DEFAULT_FAST_TEST_TIMEOUT_MS: number;
    DEFAULT_HEAVY_SLOW_REVIEW_MS: number;
    DEFAULT_HEAVY_TEST_TIMEOUT_MS: number;
    FAST_UNIT_SUITES: string[];
    HEAVY_TEST_AFFINITY_GROUPS: Record<string, string[][]>;
    HEAVY_TEST_WEIGHT_HINTS: Record<string, Record<string, number>>;
    HEAVY_TUTORIAL_SUITES: string[];
    buildWorkUnits: (
      uniqueFiles: string[],
      effectiveWorkers: number,
      timingCache?: { suites?: Record<string, number>; heavyTests?: Record<string, Record<string, number>> }
    ) => {
      units: Array<{ files: string[]; patterns: string[] | null; weight: number }>;
      hasShardedTutorial: boolean;
      hasShardedUnits: boolean;
    };
    extractTopLevelTestPatterns: (
      filePath: string
    ) => Array<{ pattern: string; label: string; altLabel?: string }> | null;
    groupHeavyPoolEntriesByAffinity: (
      entries: Array<{ file: string; label: string; pattern: string; weight: number }>
    ) => Array<{ files: string[]; patterns: string[]; weight: number }>;
    parseCliArgs: (args: string[]) => {
      bail: boolean;
      failOnSlow: boolean;
      verbose: boolean;
      workers?: number;
      testTimeoutMs?: number;
      slowTestMs?: number;
      groups: string[];
      explicitFiles: string[];
    };
    partitionSuitesForWorkers: (
      files: string[],
      workers: number,
      weightOverrides?: Record<string, number> | null
    ) => string[][];
    resolveSuiteGroup: (group: string) => string[];
    resolveTestTimeBudgetMs: (
      relFile: string,
      options?: { testTimeoutMs?: number; slowTestMs?: number }
    ) => { timeoutMs: number; slowReviewMs: number };
  };

  const modPath = path.resolve(root, 'scripts/test-changed.mjs');
  const { ALL_UNIT_SUITES: CHANGED_SUITES, selectTestSuitesForFiles } = (await import(
    `file://${modPath}`
  )) as {
    ALL_UNIT_SUITES: string[];
    selectTestSuitesForFiles: (
      files: string[],
      options?: { ci?: boolean }
    ) => { suites: string[]; reason: string };
  };

  // Single source of truth: test-changed.mjs re-exports exact ALL_UNIT_SUITES and every suite exists on disk
  assert.deepEqual(CHANGED_SUITES, ALL_UNIT_SUITES);
  assert.equal(resolveSuiteGroup('all').length, ALL_UNIT_SUITES.length);
  assert.equal(
    FAST_UNIT_SUITES.length + HEAVY_TUTORIAL_SUITES.length,
    ALL_UNIT_SUITES.length,
    'FAST_UNIT_SUITES + HEAVY_TUTORIAL_SUITES must partition ALL_UNIT_SUITES'
  );
  for (const relSuite of ALL_UNIT_SUITES) {
    assert.equal(
      fs.existsSync(path.resolve(root, relSuite)),
      true,
      `Registered unit suite must exist on disk: ${relSuite}`
    );
  }

  // LPT bin-packing stays pure/deterministic by default and separates the two heaviest tutorial suites across distinct workers
  const twoCoreBatches = partitionSuitesForWorkers(ALL_UNIT_SUITES, 2);
  assert.equal(twoCoreBatches.length, 2);
  assert.equal(
    twoCoreBatches.reduce((sum, b) => sum + b.length, 0),
    ALL_UNIT_SUITES.length
  );
  assert.equal(
    twoCoreBatches[0][0],
    'src/capygame/capytorio/tutorial/CapytorioTutorialScience.test.ts'
  );
  assert.equal(
    twoCoreBatches[1][0],
    'src/capygame/capytorio/tutorial/CapytorioStarterTutorial.test.ts'
  );

  // Explicit weightOverrides reorder LPT placement deterministically
  const overrideBatches = partitionSuitesForWorkers(
    [
      'src/capygame/services/AudioSynthesisMath.test.ts',
      'src/capygame/engine/FocusGuard.test.ts',
    ],
    2,
    {
      'src/capygame/engine/FocusGuard.test.ts': 99,
      'src/capygame/services/AudioSynthesisMath.test.ts': 1,
    }
  );
  assert.equal(overrideBatches[0][0], 'src/capygame/engine/FocusGuard.test.ts');
  assert.equal(overrideBatches[1][0], 'src/capygame/services/AudioSynthesisMath.test.ts');

  // Heavy tutorial virtual shard pattern extractor parses every top-level test cleanly across all heavy suites
  const extractedByFile = new Map<string, Array<{ pattern: string; label: string; altLabel?: string }>>();
  for (const heavySuite of HEAVY_TUTORIAL_SUITES) {
    const patterns = extractTopLevelTestPatterns(heavySuite);
    assert.ok(
      Array.isArray(patterns) && patterns.length >= 10,
      `extractTopLevelTestPatterns must parse all top-level tests in ${heavySuite}`
    );
    const uniquePatterns = new Set(patterns.map((p) => p.pattern));
    assert.equal(uniquePatterns.size, patterns.length, `Shard patterns must be unique in ${heavySuite}`);
    extractedByFile.set(heavySuite, patterns);
  }

  // Title-drift contract: every test title in HEAVY_TEST_AFFINITY_GROUPS and HEAVY_TEST_WEIGHT_HINTS must exist verbatim
  for (const [file, groups] of Object.entries(HEAVY_TEST_AFFINITY_GROUPS)) {
    const entries = extractedByFile.get(file) ?? extractTopLevelTestPatterns(file);
    assert.ok(Array.isArray(entries) && entries.length >= 2, `Affinity target file must be shardable: ${file}`);
    const validLabels = new Set<string>();
    for (const entry of entries) {
      validLabels.add(entry.label);
    }
    for (const group of groups) {
      assert.ok(group.length >= 2, `Affinity group in ${file} must contain at least 2 tests`);
      for (const title of group) {
        assert.equal(
          validLabels.has(title),
          true,
          `HEAVY_TEST_AFFINITY_GROUPS title drift in ${file}: "${title}" was not found by extractTopLevelTestPatterns()`
        );
      }
    }
  }
  for (const [file, hintMap] of Object.entries(HEAVY_TEST_WEIGHT_HINTS)) {
    const entries = extractedByFile.get(file) ?? extractTopLevelTestPatterns(file);
    assert.ok(Array.isArray(entries) && entries.length >= 2, `Weight-hint target file must be shardable: ${file}`);
    const validLabels = new Set<string>();
    for (const entry of entries) {
      validLabels.add(entry.label);
      if (entry.altLabel) validLabels.add(entry.altLabel);
    }
    for (const [title, weight] of Object.entries(hintMap)) {
      assert.ok(typeof weight === 'number' && weight > 0, `Invalid weight hint for "${title}" in ${file}`);
      assert.equal(
        validLabels.has(title),
        true,
        `HEAVY_TEST_WEIGHT_HINTS title drift in ${file}: "${title}" was not found by extractTopLevelTestPatterns()`
      );
    }
  }

  // Sharding & affinity co-location contracts (including packableItems.length < effectiveWorkers)
  const scienceFile = 'src/capygame/capytorio/tutorial/CapytorioTutorialScience.test.ts';
  const scienceEntries = extractedByFile.get(scienceFile)!;
  const scienceAffinityLabels = HEAVY_TEST_AFFINITY_GROUPS[scienceFile][0];
  const scienceAffinityPatterns = scienceAffinityLabels.map((label) => {
    const found = scienceEntries.find((e) => e.label === label);
    assert.ok(found, `Expected pattern for affinity label "${label}"`);
    return found.pattern;
  });

  const groupedScience = groupHeavyPoolEntriesByAffinity(
    scienceEntries.map((e) => ({ file: scienceFile, label: e.label, pattern: e.pattern, weight: 10 }))
  );
  const groupedAffinityBucket = groupedScience.find((item) =>
    scienceAffinityPatterns.every((p) => item.patterns.includes(p))
  );
  assert.ok(groupedAffinityBucket, 'groupHeavyPoolEntriesByAffinity must bundle all Science affinity tests together');
  assert.equal(
    groupedAffinityBucket.patterns.length,
    scienceAffinityPatterns.length,
    'Affinity bundle should contain only its configured affinity tests'
  );

  if (process.env.CAPY_NO_SHARD !== '1') {
    for (const [files, workers] of [
      [HEAVY_TUTORIAL_SUITES, 4],
      [[scienceFile], 16], // packableItems.length < effectiveWorkers
    ] as const) {
      const built = buildWorkUnits([...files], workers, { suites: {}, heavyTests: {} });
      assert.equal(built.hasShardedTutorial, true, `Expected sharded tutorial units for workers=${workers}`);
      const allUnitPatterns = built.units.flatMap((u) => u.patterns ?? []);
      const expectedCount = files.reduce((sum, f) => sum + (extractedByFile.get(f)?.length ?? 0), 0);
      assert.equal(
        allUnitPatterns.length,
        expectedCount,
        `buildWorkUnits(workers=${workers}) must include every top-level test without drops or duplicates`
      );
      const matchingUnits = built.units.filter((u) =>
        scienceAffinityPatterns.every((p) => u.patterns?.includes(p))
      );
      assert.equal(
        matchingUnits.length,
        1,
        `All Science affinity tests must stay co-located in exactly 1 work unit (workers=${workers})`
      );
    }
  }

  // Unshardable files (describe(...) or dynamic title expressions) cleanly bail out to null without crashing
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'capy-shard-contract-'));
  try {
    const describeFile = path.join(tmpDir, 'describe.test.ts');
    fs.writeFileSync(
      describeFile,
      `import { describe, test } from 'node:test';\ndescribe('suite', () => {\n  test('a', () => {});\n  test('b', () => {});\n});\n`,
      'utf8'
    );
    assert.equal(
      extractTopLevelTestPatterns(describeFile),
      null,
      'extractTopLevelTestPatterns must bail out cleanly to null on describe(...)'
    );

    const dynamicFile = path.join(tmpDir, 'dynamic.test.ts');
    fs.writeFileSync(
      dynamicFile,
      `import test from 'node:test';\nconst name = 'dyn';\ntest(name, () => {});\ntest('static', () => {});\n`,
      'utf8'
    );
    assert.equal(
      extractTopLevelTestPatterns(dynamicFile),
      null,
      'extractTopLevelTestPatterns must bail out cleanly to null on dynamic test titles'
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  // CLI argument parser supports --bail/-b, per-test timeouts, slow-review budgets, and rejects malformed flags
  const parsedBail = parseCliArgs([
    '--group=fast',
    '--bail',
    '--workers=4',
    '-v',
    '--test-timeout-ms=30000',
    '--slow-test-ms=8000',
    '--fail-on-slow',
  ]);
  assert.equal(parsedBail.bail, true);
  assert.equal(parsedBail.failOnSlow, true);
  assert.equal(parsedBail.verbose, true);
  assert.equal(parsedBail.workers, 4);
  assert.equal(parsedBail.testTimeoutMs, 30000);
  assert.equal(parsedBail.slowTestMs, 8000);
  assert.deepEqual(parsedBail.groups, ['fast']);
  assert.equal(parseCliArgs(['-b']).bail, true);
  assert.equal(parseCliArgs(['--test-timeout-ms=0']).testTimeoutMs, 0);
  assert.throws(() => parseCliArgs(['--unknown-flag']), /Unknown CLI option/);
  assert.throws(() => parseCliArgs(['--workers=0']), /Invalid --workers/);
  assert.throws(() => parseCliArgs(['--test-timeout-ms=-1']), /Invalid --test-timeout-ms/);
  assert.throws(() => parseCliArgs(['--slow-test-ms=-5']), /Invalid --slow-test-ms/);

  // Per-test time budgets apply distinct fast vs heavy tutorial defaults and honor explicit overrides
  const fastBudget = resolveTestTimeBudgetMs('src/capygame/services/RepoContracts.test.ts');
  assert.equal(fastBudget.timeoutMs, DEFAULT_FAST_TEST_TIMEOUT_MS);
  assert.equal(fastBudget.slowReviewMs, DEFAULT_FAST_SLOW_REVIEW_MS);
  const heavyBudget = resolveTestTimeBudgetMs(HEAVY_TUTORIAL_SUITES[0]);
  assert.equal(heavyBudget.timeoutMs, DEFAULT_HEAVY_TEST_TIMEOUT_MS);
  assert.equal(heavyBudget.slowReviewMs, DEFAULT_HEAVY_SLOW_REVIEW_MS);
  const overrideBudget = resolveTestTimeBudgetMs(HEAVY_TUTORIAL_SUITES[0], {
    testTimeoutMs: 15000,
    slowTestMs: 5000,
  });
  assert.deepEqual(overrideBudget, { timeoutMs: 15000, slowReviewMs: 5000 });

  // Audio-only change runs both AudioSynthesisMath.test.ts and AudioAndNativeBridge.test.ts
  assert.deepEqual(selectTestSuitesForFiles(['src/capygame/services/AudioService.ts']).suites, [
    'src/capygame/services/AudioSynthesisMath.test.ts',
    'src/capygame/services/AudioAndNativeBridge.test.ts',
  ]);
  assert.ok(
    selectTestSuitesForFiles(['public/sw.js']).suites.includes(
      'src/services/ServiceWorkerAndPwa.test.ts'
    )
  );
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/engine/physics/physics.worker.ts']).suites.includes(
      'src/capygame/engine/physics/WorkerProtocols.test.ts'
    )
  );
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/forest/ForestGamesLogic.ts']).suites.includes(
      'src/capygame/forest/ForestGamesLogic.test.ts'
    )
  );
  assert.ok(
    selectTestSuitesForFiles([
      'src/capygame/universe/UniverseTierTransitionMath.ts',
    ]).suites.includes('src/capygame/universe/UniverseTierTransitionMath.test.ts')
  );
  assert.ok(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/core/CapytorioCraftingQueue.ts',
    ]).suites.includes('src/capygame/capytorio/core/CapytorioPersistenceAndCrafting.test.ts')
  );

  // Starter tutorial change runs CapytorioStarterTutorial.test.ts locally, but defers to fast PlannerCore in --ci mode
  assert.deepEqual(
    selectTestSuitesForFiles(['src/capygame/capytorio/tutorial/CapytorioStarterTutorialPlanner.ts'])
      .suites,
    ['src/capygame/capytorio/tutorial/CapytorioStarterTutorial.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles(['src/capygame/capytorio/tutorial/CapytorioStarterTutorialPlanner.ts'], {
      ci: true,
    }).suites,
    ['src/capygame/capytorio/tutorial/CapytorioTutorialPlannerCore.test.ts']
  );

  // Science tutorial change runs SpineLayout + SpaceScience + Science locally, and PlannerCore + SpineLayout + SpaceScience in --ci mode
  assert.deepEqual(
    selectTestSuitesForFiles(['src/capygame/capytorio/tutorial/CapytorioTutorialSciencePlanner.ts'])
      .suites,
    [
      'src/capygame/capytorio/tutorial/CapytorioTutorialSpineLayout.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialSpaceScience.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialScience.test.ts',
    ]
  );
  assert.deepEqual(
    selectTestSuitesForFiles(['src/capygame/capytorio/tutorial/CapytorioTutorialSciencePlanner.ts'], {
      ci: true,
    }).suites,
    [
      'src/capygame/capytorio/tutorial/CapytorioTutorialPlannerCore.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialSpineLayout.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialSpaceScience.test.ts',
    ]
  );

  // Stage 4-6 Space Science planners route directly to CapytorioTutorialSpaceScience.test.ts
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/CapytorioTutorialSpaceSciencePlanner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/CapytorioTutorialSpaceScience.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/CapytorioTutorialScienceStage45Planner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/CapytorioTutorialSpaceScience.test.ts']
  );

  // DirectorBar UI edits route cleanly to UiMarkupContracts.test.ts without pulling heavy tutorial simulations
  assert.deepEqual(
    selectTestSuitesForFiles(['src/capygame/capytorio/ui/CapytorioTutorialDirectorBar.tsx'])
      .suites,
    ['src/capygame/components/UiMarkupContracts.test.ts']
  );

  // PR 3 Systems tutorials route directly to CapytorioSystemsTutorials.test.ts (F8-T1-03 & F8-T2-01 catch-all ordering guard)
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/systems/CapytorioSystemsTutorialRunner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/systems/CapytorioSystemsTutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/systems/CapytorioTutorialHelper.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/systems/CapytorioSystemsTutorials.test.ts']
  );

  // M3 Living Bio-World tutorial routes directly to CapytorioBioWorldTutorial.test.ts without pulling heavy suites
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/bio/CapytorioBioWorldTutorialRunner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/bio/CapytorioBioWorldTutorial.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/bio/CapytorioBioContracts.ts',
    ]).suites,
    [
      'src/capygame/capytorio/tutorial/bio/CapytorioBioWorldTutorial.test.ts',
      'src/capygame/capytorio/bio/CapytorioBioWorld.test.ts',
    ]
  );

  // PR 3 & Phase 5 Leaf layout chunk modules route to FactoryLibrary + PlannerCore + SpineLayout + SystemsTutorials without pulling heavy suites
  assert.deepEqual(
    selectTestSuitesForFiles(['src/capygame/capytorio/tutorial/CapytorioTutorialSpinePlanner.ts'])
      .suites,
    [
      'src/capygame/capytorio/tutorial/CapytorioFactoryLibrary.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialPlannerCore.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialSpineLayout.test.ts',
      'src/capygame/capytorio/tutorial/systems/CapytorioSystemsTutorials.test.ts',
    ]
  );
  assert.deepEqual(
    selectTestSuitesForFiles(['src/capygame/capytorio/tutorial/CapytorioFactoryLibrary.ts'])
      .suites,
    [
      'src/capygame/capytorio/tutorial/CapytorioFactoryLibrary.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialPlannerCore.test.ts',
      'src/capygame/capytorio/tutorial/CapytorioTutorialSpineLayout.test.ts',
      'src/capygame/capytorio/tutorial/systems/CapytorioSystemsTutorials.test.ts',
    ]
  );

  // F3-T2-04 & F6-T2-03: Source-level chunk & static import boundary contracts for layout, systems & bio chunks
  const viteSrc = fs.readFileSync(path.join(process.cwd(), 'vite.config.ts'), 'utf8');
  assert.ok(
    viteSrc.includes("'feature-capytorio-tutorial-layout'") &&
      viteSrc.includes("'feature-capytorio-tutorial-systems'") &&
      viteSrc.includes("'feature-capytorio-tutorial-bio'"),
    'vite.config.ts must define feature-capytorio-tutorial-layout, systems, and bio manualChunks'
  );
  const preflightSrc = fs.readFileSync(
    path.join(process.cwd(), 'scripts/verify-playstore-readiness.mjs'),
    'utf8'
  );
  assert.ok(
    preflightSrc.includes("'feature-capytorio-tutorial-layout-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-systems-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-bio-'"),
    'verify-playstore-readiness.mjs esmSmokePrefixes must register layout, systems, and bio tutorial chunks'
  );
  for (const layoutFile of [
    'src/capygame/capytorio/tutorial/CapytorioTutorialBayGenerator.ts',
    'src/capygame/capytorio/tutorial/CapytorioTutorialSpinePlanner.ts',
    'src/capygame/capytorio/tutorial/CapytorioTutorialCorridorRouter.ts',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), layoutFile), 'utf8');
    assert.equal(
      /from\s+['"][^'"]*(?:CapytorioTutorialScience|tutorial\/systems\/|tutorial\/planets\/|tutorial\/space\/|capytorio\/rail\/|capytorio\/space\/|capytorio\/planets\/)/.test(
        src
      ),
      false,
      `${layoutFile} must never import upward or rail/space/planet modules`
    );
  }
  for (const sysFile of [
    'src/capygame/capytorio/tutorial/systems/CapytorioLogisticsTutorialPlanner.ts',
    'src/capygame/capytorio/tutorial/systems/CapytorioRailTutorialPlanner.ts',
    'src/capygame/capytorio/tutorial/systems/CapytorioNuclearTutorialPlanner.ts',
    'src/capygame/capytorio/tutorial/systems/CapytorioSystemsTutorialRunner.ts',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), sysFile), 'utf8');
    const nonTypeImports = src
      .split('\n')
      .filter((line) => /^\s*import\s+(?!type\b)/.test(line))
      .join('\n');
    assert.equal(
      /(?:\/rail\/|\/space\/|\/planets\/)/.test(nonTypeImports),
      false,
      `${sysFile} must NEVER have runtime imports from rail/, space/, or planets/ (type-only *Contracts imports only)`
    );
  }
  for (const bioTutFile of [
    'src/capygame/capytorio/tutorial/bio/CapytorioBioWorldTutorialRunner.ts',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), bioTutFile), 'utf8');
    const nonTypeImports = src
      .split('\n')
      .filter((line) => /^\s*import\s+(?!type\b)/.test(line))
      .join('\n');
    assert.equal(
      /(?:from\s+['"]three['"]|\/rail\/|\/space\/|\/planets\/|\/bio\/render\/)/.test(
        nonTypeImports
      ),
      false,
      `${bioTutFile} must NEVER have runtime imports from three, rail/, space/, planets/, or bio/render/`
    );
  }

  // M3A / F12: Chunk headroom, lazy planet/spaceship chunks, test-changed routing & F12-T2-05 boundary check
  assert.ok(
    viteSrc.includes("'worker-capytorio-networks'") &&
      viteSrc.includes("'worker-capytorio-sim-subsystems'") &&
      viteSrc.includes("'worker-capytorio-sim'") &&
      viteSrc.includes("'feature-capytorio-tutorial-planet-lava'") &&
      viteSrc.includes("'feature-capytorio-tutorial-planet-zappy'") &&
      viteSrc.includes("'feature-capytorio-tutorial-planet-swamp'") &&
      viteSrc.includes("'feature-capytorio-tutorial-planet-penguin'") &&
      viteSrc.includes("'feature-capytorio-tutorial-spaceship'") &&
      viteSrc.includes("'feature-capytorio-tutorial-endgame'") &&
      viteSrc.includes('/src/capygame/capytorio/tutorial/planets/CapytorioPlanetTutorialBase'),
    'vite.config.ts must define worker-capytorio-networks/sim-subsystems/sim, all 6 lazy planet/spaceship/endgame tutorial chunks, and route CapytorioPlanetTutorialBase to tutorial-core'
  );
  assert.ok(
    preflightSrc.includes("'worker-capytorio-networks-'") &&
      preflightSrc.includes("'worker-capytorio-sim-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-planet-lava-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-planet-zappy-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-planet-swamp-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-planet-penguin-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-spaceship-'") &&
      preflightSrc.includes("'feature-capytorio-tutorial-endgame-'"),
    'verify-playstore-readiness.mjs esmSmokePrefixes must register worker-capytorio-networks/sim and Wave 1+2 planet + spaceship + endgame tutorial chunks'
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/planets/CapytorioPlanetTutorialBase.ts',
    ]).suites,
    [
      'src/capygame/capytorio/tutorial/CapytorioFactoryLibrary.test.ts',
      'src/capygame/capytorio/tutorial/planets/CapytorioPlanetTutorialHosts.test.ts',
      'src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave1Tutorials.test.ts',
      'src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave2Tutorials.test.ts',
    ]
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/planets/CapytorioPlanetTutorialHosts.test.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetTutorialHosts.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/space/CapytorioSpaceShipTutorialPlanner.ts',
    ]).suites,
    [
      'src/capygame/capytorio/tutorial/planets/CapytorioPlanetTutorialHosts.test.ts',
      'src/capygame/capytorio/tutorial/space/CapytorioSpaceShipTutorial.test.ts',
    ]
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/endgame/CapytorioEndgameTutorialPlanner.ts',
    ]).suites,
    [
      'src/capygame/capytorio/tutorial/planets/CapytorioPlanetTutorialHosts.test.ts',
      'src/capygame/capytorio/tutorial/endgame/CapytorioEndgameTutorial.test.ts',
    ]
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/planets/lava/CapytorioLavaTutorialPlanner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave1Tutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles(
      ['src/capygame/capytorio/tutorial/planets/lava/CapytorioLavaTutorialRunner.ts'],
      { ci: true }
    ).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave1Tutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/planets/zappy/CapytorioZappyTutorialPlanner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave1Tutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles(
      ['src/capygame/capytorio/tutorial/planets/zappy/CapytorioZappyTutorialRunner.ts'],
      { ci: true }
    ).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave1Tutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/planets/swamp/CapytorioSwampTutorialPlanner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave2Tutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles(
      ['src/capygame/capytorio/tutorial/planets/swamp/CapytorioSwampTutorialRunner.ts'],
      { ci: true }
    ).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave2Tutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles([
      'src/capygame/capytorio/tutorial/planets/penguin/CapytorioPenguinTutorialPlanner.ts',
    ]).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave2Tutorials.test.ts']
  );
  assert.deepEqual(
    selectTestSuitesForFiles(
      ['src/capygame/capytorio/tutorial/planets/penguin/CapytorioPenguinTutorialRunner.ts'],
      { ci: true }
    ).suites,
    ['src/capygame/capytorio/tutorial/planets/CapytorioPlanetWave2Tutorials.test.ts']
  );

  // F12-T2-05: Recursively scan src/capygame/capytorio/tutorial/**/*.ts (non-test) using path resolution
  // to assert ZERO non-type runtime imports targeting src/capygame/capytorio/(rail|space|planets)/
  const tutorialDir = path.join(process.cwd(), 'src/capygame/capytorio/tutorial');
  const tutorialTsFiles: string[] = [];
  const walkTutorialFiles = (dir: string): void => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkTutorialFiles(full);
      } else if (entry.isFile() && entry.name.endsWith('.ts') && !entry.name.endsWith('.test.ts')) {
        tutorialTsFiles.push(full);
      }
    }
  };
  walkTutorialFiles(tutorialDir);
  assert.ok(tutorialTsFiles.length >= 10, 'Expected at least 10 tutorial source files to audit');
  const runtimeImportRe = /^\s*import\s+(?!type\b)[\s\S]*?\bfrom\s+['"]([^'"]+)['"]/gm;
  for (const absFile of tutorialTsFiles) {
    const src = fs.readFileSync(absFile, 'utf8');
    let match: RegExpExecArray | null;
    runtimeImportRe.lastIndex = 0;
    while ((match = runtimeImportRe.exec(src)) !== null) {
      const spec = match[1];
      if (!spec.startsWith('.')) continue;
      const resolvedNorm = path.resolve(path.dirname(absFile), spec).replace(/\\/g, '/');
      assert.equal(
        /\/src\/capygame\/capytorio\/(?:rail|space|planets)\//.test(resolvedNorm),
        false,
        `F12-T2-05 violation: ${path.relative(process.cwd(), absFile)} has runtime import "${spec}" resolving to ${resolvedNorm}`
      );
    }
  }

  // Privacy Policy edit runs SaveAndCloudSync.test.ts and AnalyticsAndWorker.test.ts
  assert.deepEqual(selectTestSuitesForFiles(['public/privacy.html']).suites, [
    'src/capygame/services/SaveAndCloudSync.test.ts',
    'src/capygame/services/AnalyticsAndWorker.test.ts',
  ]);

  // Pure prose doc edit skips unit suites completely
  assert.deepEqual(selectTestSuitesForFiles(['GAME.md', 'CAPYTORIO.md']).suites, []);

  // Empty diff falls back to all suites locally and compact CI_SMOKE_SUITES in --ci mode
  assert.equal(selectTestSuitesForFiles([]).suites.length, ALL_UNIT_SUITES.length);
  assert.deepEqual(selectTestSuitesForFiles([], { ci: true }).suites, CI_SMOKE_SUITES);

  // Newly wired visual/QoL/UPS/repo-contract mappings prevent silent CI blind spots
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/capytorio/render/CapytorioItemModelBuilder.ts']).suites.includes(
      'src/capygame/capytorio/render/CapytorioItemVisualAudit.test.ts'
    ),
    'Render/model edits must trigger CapytorioItemVisualAudit.test.ts'
  );
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/capytorio/sim/CapytorioPlayController.ts']).suites.includes(
      'src/capygame/capytorio/sim/CapytorioQolImprovements.test.ts'
    ),
    'PlayController edits must trigger CapytorioQolImprovements.test.ts'
  );
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/capytorio/workers/capytorioBackgroundSim.worker.ts']).suites.includes(
      'src/capygame/capytorio/sim/CapytorioUpsAndOptimization.test.ts'
    ),
    'Background sim worker edits must trigger CapytorioUpsAndOptimization.test.ts'
  );
  assert.deepEqual(
    selectTestSuitesForFiles(['.github/workflows/deploy-branch.yml']).suites,
    ['src/capygame/services/RepoContracts.test.ts']
  );
  assert.ok(
    selectTestSuitesForFiles(['LICENSE']).suites.includes('src/capygame/engine/TutorialCatalog.test.ts'),
    'LICENSE edits must trigger TutorialCatalog.test.ts license compliance assertions'
  );
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/capytorio/core/CapytorioSmartDragPlanner.ts']).suites.includes(
      'src/capygame/capytorio/sim/CapytorioQolImprovements.test.ts'
    ),
    'CapytorioSmartDragPlanner edits must trigger CapytorioQolImprovements.test.ts'
  );

  assert.ok(
    selectTestSuitesForFiles(['src/capygame/capytorio/render/CapytorioMeshBuilder.ts']).suites.includes(
      'src/capygame/capytorio/render/Capytorio3DRenderer.test.ts'
    ),
    'CapytorioMeshBuilder edits must trigger Capytorio3DRenderer.test.ts'
  );
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/engine/gpu/HardwareGpuEngine.ts']).suites.includes(
      'src/capygame/engine/gpu/HardwareGpuAndVfx.test.ts'
    ),
    'WebGL2 GPU edits must trigger HardwareGpuAndVfx.test.ts'
  );
  assert.ok(
    selectTestSuitesForFiles(['src/capygame/components/TelemetryReadout.tsx']).suites.includes(
      'src/capygame/components/UiMarkupContracts.test.ts'
    ),
    'TelemetryReadout edits must trigger UiMarkupContracts.test.ts'
  );

  // test-pwa-offline.mjs must derive CACHE_GENERATION dynamically from public/sw.js (never hardcode v2)
  const pwaTestSrc = fs.readFileSync(path.resolve(root, 'scripts/test-pwa-offline.mjs'), 'utf8');
  assert.ok(
    pwaTestSrc.includes('CACHE_GENERATION') && !pwaTestSrc.includes('capygame-cache-v2'),
    'scripts/test-pwa-offline.mjs must derive CACHE_GENERATION dynamically from public/sw.js'
  );
});

test('Capytorio HUD layout, control wiring, touch action pills, and drawer scroll isolation contracts hold', () => {
  const root = process.cwd();
  const viewSrc = fs.readFileSync(path.resolve(root, 'src/capygame/components/CapyGameView.tsx'), 'utf8');
  const hudSrc = fs.readFileSync(path.resolve(root, 'src/capygame/capytorio/ui/CapytorioHud.tsx'), 'utf8');
  const remoteSrc = fs.readFileSync(path.resolve(root, 'src/capygame/capytorio/ui/CapytorioRemoteViewBar.tsx'), 'utf8');
  const quickbarSrc = fs.readFileSync(path.resolve(root, 'src/capygame/capytorio/ui/CapytorioQuickbar.tsx'), 'utf8');
  const ctrlSrc = fs.readFileSync(path.resolve(root, 'src/capygame/capytorio/sim/CapytorioPlayController.ts'), 'utf8');
  const infoSrc = fs.readFileSync(path.resolve(root, 'src/capygame/capytorio/ui/CapytorioEntityInfoPanel.tsx'), 'utf8');

  // Menu reorganization: no mode switcher, no Organs button, Pause first (top-left) then Settings, FPS/Tech toggles, no DNA/JSON in menu
  assert.equal(viewSrc.includes('data-testid="game-mode-switcher"'), false);
  assert.equal(viewSrc.includes('data-testid="menu-organs-explorer-btn"'), false);
  assert.equal(viewSrc.includes('data-testid="toggle-organs-menu-btn"'), false);
  const menuStart = viewSrc.indexOf('data-testid="top-menu-dropdown"');
  const menuEnd = viewSrc.indexOf('LazyCapyPerfLogPopover', menuStart);
  const menuSlice = viewSrc.slice(menuStart, menuEnd);
  const pauseIdx = menuSlice.indexOf('data-testid="toggle-pause-btn"');
  const settingsIdx = menuSlice.indexOf('data-testid="open-settings-btn"');
  assert.ok(
    menuStart > 0 && pauseIdx > 0 && pauseIdx < settingsIdx,
    'Pause button must be first (top-left) before Settings inside top-menu-dropdown'
  );
  assert.ok(
    menuSlice.includes('data-testid="menu-toggle-fps-btn"'),
    'Main menu must include an FPS display toggle button'
  );
  assert.ok(
    menuSlice.includes('data-testid="menu-toggle-tech-btn"'),
    'Main menu must include a Tech display toggle button'
  );
  assert.equal(
    menuSlice.includes('data-testid="stat-dna"'),
    false,
    'DNA readout must be removed from top-menu-dropdown'
  );
  assert.equal(
    menuSlice.includes('data-testid="open-json-editor-btn"'),
    false,
    'JSON Config button must be removed from top-menu-dropdown'
  );

  // Desktop mouse never triggers touch joystick indicator; right-click paths & runs
  assert.ok(viewSrc.includes("if (g.pointerType !== 'mouse') {"));
  assert.ok(viewSrc.includes('commandCapytorioHeroPathToNdc('));
  assert.ok(viewSrc.includes('commandForestHeroWalkToNdc('));
  assert.ok(viewSrc.includes('beginCapytorioBlueprintStampDrag('));

  // Top-left Capys Orbit & Power buttons removed; icon-only Remote button; Remote View bar cleaned up
  assert.equal(hudSrc.includes('data-testid="capytorio-planet-orbit-btn"'), false);
  assert.equal(hudSrc.includes('data-testid="capytorio-hud-power-bar"'), false);
  const remoteBtnStart = hudSrc.indexOf('data-testid="capytorio-remote-view-btn"');
  const remoteBtnEnd = hudSrc.indexOf('</button>', remoteBtnStart);
  const remoteBtnSlice = hudSrc.slice(remoteBtnStart, remoteBtnEnd);
  assert.ok(
    remoteBtnStart > 0 && remoteBtnSlice.includes('<Globe ') && !remoteBtnSlice.includes("'Remote'"),
    'Remote button must render as a compact icon-only Globe button without text label'
  );
  assert.equal(remoteSrc.includes('Remote View [M]'), false);
  assert.equal(remoteSrc.includes('data-testid="capytorio-remote-view-search-btn"'), false);
  assert.ok(remoteSrc.includes('{isActivelyRemoteViewing && ('));
  assert.ok(remoteSrc.includes('{platforms.length > 0 && ('));

  // Quickbar status line removed; 3-mode Inspect/Pipette/Unselected cycle & FREE badge wired
  assert.equal(quickbarSrc.includes('data-testid="capytorio-selected-status-bar"'), false);
  assert.ok(quickbarSrc.includes('data-testid="capytorio-quickbar-free-badge"'));
  assert.ok(quickbarSrc.includes('data-inspect-mode={inspectMode}'));
  assert.ok(quickbarSrc.includes("isUnselectedMoveMode\n                  ? 'unselected'"));
  assert.ok(quickbarSrc.includes('onCycleInspectMode'));

  // Controller clears copy/paste on Q & inspect, and steps WASD smart drag without pointermove
  assert.ok(ctrlSrc.includes("label: 'Cleared copy / paste mode'"));
  assert.ok(
    ctrlSrc.includes('if (hasSmartDragSession && (heroMoved || (this.host.smartDragFollowActive && smartDragCamMoved)))')
  );
  assert.ok(ctrlSrc.includes('if (this.blueprintStampDragActive && heroMoved)'));

  // Scroll & zoom isolation + touch action pill + header Flip H/V wiring across drawers & modals
  const scrollCheckedFiles = [
    'src/capygame/capytorio/ui/CapytorioEntityInfoPanel.tsx',
    'src/capygame/capytorio/ui/CapytorioInventoryCraftDrawer.tsx',
    'src/capygame/capytorio/ui/CapytorioTrainInspectorModal.tsx',
    'src/capygame/capytorio/ui/CapytorioBlueprintLibraryDrawer.tsx',
    'src/capygame/capytorio/ui/CapytorioTechDrawer.tsx',
    'src/capygame/capytorio/ui/CapytorioPediaView.tsx',
    'src/capygame/capytorio/ui/CapytorioMapSearchPanel.tsx',
    'src/capygame/capytorio/ui/CapytorioWorldGenDrawer.tsx',
    'src/capygame/capytorio/ui/CapytorioMachineInspectorModal.tsx',
  ];
  for (const rel of scrollCheckedFiles) {
    const src = fs.readFileSync(path.resolve(root, rel), 'utf8');
    assert.ok(src.includes('onWheel={(e) => e.stopPropagation()}'), `${rel} must isolate wheel zoom`);
    assert.ok(src.includes('overscroll-contain touch-pan-y'), `${rel} must isolate touch overscroll/pan`);
  }
  assert.ok(hudSrc.includes('data-testid="capytorio-touch-action-pill"'));
  assert.ok(hudSrc.includes('data-testid="capytorio-touch-flip-h-btn"'));
  assert.ok(hudSrc.includes('data-testid="capytorio-touch-flip-v-btn"'));
  assert.ok(hudSrc.includes('data-testid="capytorio-touch-paste-config-btn"'));
  assert.ok(infoSrc.includes('data-testid="capytorio-info-header-flip-h-btn"'));
  assert.ok(infoSrc.includes('data-testid="capytorio-info-header-flip-v-btn"'));
  assert.ok(infoSrc.includes('data-testid="capytorio-info-inserter-lane-badge"'));
  assert.ok(viewSrc.includes('data-testid="capytorio-touch-hold-ring"'));
});


test('Vite 8 Rolldown build optimizations: direct lucide-react icon exports, DogPhysicsBridge worker stub parity, and fresh manifest guard', async () => {
  const root = process.cwd();
  const viteSrc = fs.readFileSync(path.resolve(root, 'vite.config.ts'), 'utf8');
  assert.ok(viteSrc.includes('lucideDirectImportsPlugin'), 'vite.config.ts must wire lucideDirectImportsPlugin');
  assert.ok(viteSrc.includes('skipNestedDogWorkerPlugin'), 'vite.config.ts must wire skipNestedDogWorkerPlugin');
  assert.ok(viteSrc.includes('isCatalogManifestFresh'), 'vite.config.ts must guard catalog-manifest rebuilds by mtime');
  assert.ok(viteSrc.includes('reportCompressedSize: false'), 'vite.config.ts must disable redundant gzip size reporting');
  assert.ok(
    viteSrc.includes('includeDependenciesRecursively: false'),
    'vite.config.ts Rolldown codeSplitting must preserve non-recursive Rollup chunk boundaries'
  );

  // Worker stub must match every public method on CapytorioDogPhysicsBridge and disable nested workers cleanly
  const { CapytorioDogPhysicsBridge } = await import('../capytorio/dogs/CapytorioDogPhysicsBridge');
  const { CapytorioDogPhysicsBridge: WorkerStub } = await import(
    '../capytorio/dogs/CapytorioDogPhysicsBridgeWorkerStub'
  );
  const realMethods = Object.getOwnPropertyNames(CapytorioDogPhysicsBridge.prototype)
    .filter((name) => name !== 'constructor' && !name.startsWith('ensure') && !name.startsWith('clear') && !name.startsWith('schedule') && !name.startsWith('terminate'))
    .sort();
  const stubMethods = Object.getOwnPropertyNames(WorkerStub.prototype)
    .filter((name) => name !== 'constructor')
    .sort();
  assert.deepEqual(
    stubMethods,
    realMethods,
    'CapytorioDogPhysicsBridgeWorkerStub must expose the exact same public method set as CapytorioDogPhysicsBridge'
  );
  const stub = new WorkerStub();
  assert.equal(stub.isAvailable(), false);
  assert.equal(stub.isActive(), false);
  assert.equal(stub.getCompletedStepCount(), 0);
  assert.equal(stub.takeCompletedBuffer(), null);
  assert.equal(stub.acquireWriteBuffer(), null);
  assert.equal(stub.dispatchBuffer(new Float32Array(0)), false);

  // Every named import from 'lucide-react' in src/ must resolve in lucide-react's ESM barrel
  const lucideEntry = path.resolve(root, 'node_modules/lucide-react/dist/esm/lucide-react.mjs');
  if (fs.existsSync(lucideEntry)) {
    const barrelSrc = fs.readFileSync(lucideEntry, 'utf8');
    const knownExports = new Set<string>();
    const exportLineRe = /^export\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?$/gm;
    let m: RegExpExecArray | null;
    while ((m = exportLineRe.exec(barrelSrc))) {
      for (const rawSpec of m[1].split(',')) {
        const spec = rawSpec.trim();
        if (!spec) continue;
        const asMatch = /^(\w+)\s+as\s+(\w+)$/.exec(spec);
        knownExports.add(asMatch ? asMatch[2] : spec);
      }
    }
    const missing: string[] = [];
    const importRe = /import\s*\{([^}]+)\}\s*from\s*['"]lucide-react['"]/g;
    const walkSrc = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walkSrc(full);
        else if (entry.isFile() && /\.(?:ts|tsx)$/.test(entry.name)) {
          const code = fs.readFileSync(full, 'utf8');
          if (!code.includes('lucide-react')) continue;
          let im: RegExpExecArray | null;
          importRe.lastIndex = 0;
          while ((im = importRe.exec(code))) {
            for (const rawSpec of im[1].split(',')) {
              const spec = rawSpec.trim();
              if (!spec || spec.startsWith('type ')) continue;
              const asMatch = /^(\w+)\s+as\s+(\w+)$/.exec(spec);
              const orig = asMatch ? asMatch[1] : spec;
              if (!knownExports.has(orig)) {
                missing.push(`${path.relative(root, full)}:${orig}`);
              }
            }
          }
        }
      }
    };
    walkSrc(path.resolve(root, 'src'));
    assert.deepEqual(missing, [], `Unresolved lucide-react icon exports found: ${missing.join(', ')}`);
  }
});


