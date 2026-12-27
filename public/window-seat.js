/*
 * Window Seat: the hero is a real photo of an airliner cabin. Its window glass is cut out, and behind it
 * a real wing and live satellite imagery with 3D terrain and scattered clouds slide past.
 * Plain JS, no build step. MapLibre GL JS is loaded the first time the view is mounted.
 *
 *   const seat = WindowSeat.mount(scene, { spot, hud, start, text, onCta })
 *     scene: element the photo fills (the whole hero); spot: element marking where the window goes;
 *     hud: element that receives the flight read-out and the buttons
 *   seat.select(destination)   fly (through a cloud) to another place
 *   seat.setText(text, dest?)  change the texts (language switch), relabelling the current place
 *   seat.destroy()
 *
 *   destination: { id, code, name, country, lat, lng, zoom?, info? }
 */
window.WindowSeat = (() => {
  const CONFIG = {
    // Satellite imagery. Works out of the box with Esri World Imagery (keep the attribution visible).
    // For the live commercial site use your own key (both have free tiers), e.g.:
    //   MapTiler: ['https://api.maptiler.com/tiles/satellite-v2/{z}/{x}/{y}.jpg?key=YOUR_MAPTILER_KEY']
    //   Mapbox:   ['https://api.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}@2x.jpg90?access_token=YOUR_MAPBOX_TOKEN']
    satellite: {
      tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
      tileSize: 256, maxzoom: 19,
      attribution: 'Imagery © Esri, Maxar, Earthstar Geographics',
    },
    // 3D terrain: open elevation tiles (AWS Open Data, Terrarium encoding), free and keyless.
    terrain: {
      tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
      encoding: 'terrarium', tileSize: 256, maxzoom: 15, exaggeration: 1.3,
      attribution: 'Terrain: Mapzen, AWS Open Data',
    },
    // Real photos (both CC0 on Wikimedia Commons, see README). To use your own cabin photo: cut the glass out
    // (transparent), save it as WebP or PNG, and give its pixel size and the glass box [left, top, right, bottom].
    photo: {
      cabin: '/img/cabin.webp', size: [2560, 1920], glass: [1232, 283, 1812, 1339],
      credit: 'Cabin: Angelo Abear (CC0) · Wing: Naha Mama Pavilionz (CC0)',
      // The wing sits behind the glass: tip position and width as fractions of the glass box
      wing: { src: '/img/wing.webp', size: [1286, 334], tipY: 0.016, x: 0.1, y: 0.47, width: 1.18 },
      fit: 0.84, // glass height as a share of the spot's height
    },
    clouds: true, // scattered clouds over the satellite view (the city centre stays clear)
    maplibre: { js: '/vendor/maplibre-gl/maplibre-gl.js', css: '/vendor/maplibre-gl/maplibre-gl.css' },
    // Cruise: pitch, height relative to each city's zoom, speed along the pass, horizon height in the glass (level with the wingtip)
    cruise: { pitch: 80, zoomOffset: -1.2, speed: 220, pass: 9000, horizon: 0.44 },
  };
  const TEXT = { cta: 'Explore package', play: 'Play motion', pause: 'Pause motion', from: 'TIA', title: 'View from the airplane window', failed: 'The live view could not load' };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let libPromise = null;

  function loadLib() {
    if (window.maplibregl) return Promise.resolve(window.maplibregl);
    if (libPromise) return libPromise;
    libPromise = new Promise((resolve, reject) => {
      const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: CONFIG.maplibre.css });
      const js = Object.assign(document.createElement('script'), { src: CONFIG.maplibre.js, async: true });
      js.onload = () => resolve(window.maplibregl);
      js.onerror = () => { libPromise = null; reject(new Error('MapLibre did not load')); };
      document.head.append(css, js);
    });
    return libPromise;
  }

  // Cloud texture for the map: soft fractal noise, lit from above, with a clear hole in the middle for the city
  function cloudCanvas(n = 640) {
    const g = 64, grid = new Float32Array((g + 1) * (g + 1)); let s = 11;
    const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647);
    for (let i = 0; i < grid.length; i++) grid[i] = rnd();
    const val = (x, y) => {
      x = ((x % g) + g) % g; y = ((y % g) + g) % g;
      const xi = x | 0, yi = y | 0, fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), r = g + 1;
      const a = grid[yi * r + xi], b = grid[yi * r + xi + 1], c = grid[(yi + 1) * r + xi], d = grid[(yi + 1) * r + xi + 1];
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
    const fbm = (x, y) => { let v = 0, amp = 0.5, f = 1; for (let o = 0; o < 5; o++) { v += amp * val(x * f, y * f); amp *= 0.5; f *= 2.03; } return v; };
    const N = new Float32Array(n * n), k = 11 / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) N[y * n + x] = fbm(x * k, y * k);
    const cv = document.createElement('canvas'); cv.width = cv.height = n;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(n, n), D = img.data, c0 = n / 2;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, v = N[i];
      let a = Math.min(1, Math.max(0, (v - 0.515) * 5.5));
      const r = Math.hypot(x - c0, y - c0) / n; a *= Math.min(1, Math.max(0, (r - 0.025) / 0.035));
      if (!a) continue;
      const lit = Math.max(-1, Math.min(1, ((N[Math.max(0, i - 3 * n)] || v) - (N[Math.min(N.length - 1, i + 3 * n)] || v)) * 14));
      const b = 236 + lit * 18;
      D[i * 4] = Math.min(255, b + 6); D[i * 4 + 1] = Math.min(255, b + 2); D[i * 4 + 2] = Math.min(255, b - 4 + (1 - a) * 10); D[i * 4 + 3] = a * 235;
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }

  function mount(scene, opts = {}) {
    let T = { ...TEXT, ...(opts.text || {}) };
    let map = null, cur = null, target = opts.start || null, pending = null, raf = 0, last = 0, busy = false, hudAt = 0, prevCam = null;
    let userPaused = calm.matches, seen = true, gone = false, u = 0, view = 0, clouds = null;
    const running = () => !userPaused && seen && !document.hidden;
    const P = CONFIG.photo;

    // The scene: live view and wing behind the cabin photo
    const root = document.createElement('div');
    root.className = 'ws' + (userPaused ? ' ws-paused' : '');
    root.innerHTML = `
      <div class="ws-view"><div class="ws-map" role="img"></div><div class="ws-glare" aria-hidden="true"></div><div class="ws-whiteout on" aria-hidden="true"><i></i><i></i><i></i></div></div>
      <img class="ws-wing" src="${P.wing.src}" alt="" aria-hidden="true" decoding="async">
      <img class="ws-cabin" src="${P.cabin}" alt="" aria-hidden="true" decoding="async">
      <div class="ws-shade" aria-hidden="true"></div>`;
    scene.append(root);
    // The read-out and buttons live next to the headline, not over the window
    const hud = opts.hud || root;
    hud.innerHTML = `
      <div class="ws-label"><span class="ws-pin" aria-hidden="true"></span><b class="ws-name"></b><span class="ws-country"></span></div>
      <p class="ws-route"><b>${T.from}</b><svg viewBox="0 0 60 14" aria-hidden="true"><path d="M3 11Q30 -4 57 11"/><circle class="ws-dot" r="2"/></svg><b class="ws-to"></b><span class="ws-info"></span></p>
      <p class="ws-ticker" aria-hidden="true"><span class="ws-alt"></span><span class="ws-spd"></span><span class="ws-hdg"></span></p>
      <div class="ws-actions"><button type="button" class="ws-cta"></button><button type="button" class="ws-play"></button></div>
      <p class="ws-attrib">${esc(CONFIG.satellite.attribution)} · ${esc(CONFIG.terrain.attribution)} · ${esc(P.credit)}</p>`;
    hud.classList.add('ws-hud');
    const $ = (s) => root.querySelector(s) || hud.querySelector(s);
    const whiteout = $('.ws-whiteout'), viewBox = $('.ws-view'), cabin = $('.ws-cabin'), wing = $('.ws-wing');
    applyText();
    if (target) setLabel(target);

    // Place the photo so its window lands on the spot, the live view exactly behind the glass, the wing behind both
    function layout() {
      const R = root.getBoundingClientRect(), S = (opts.spot || root).getBoundingClientRect();
      if (!R.width || !S.height) return;
      const [iw, ih] = P.size, [x0, y0, x1, y1] = P.glass, gw = x1 - x0, gh = y1 - y0;
      const s = Math.min((S.height * P.fit) / gh, (S.width * 0.7) / gw);
      const cx = S.left - R.left + S.width / 2, cy = S.top - R.top + S.height / 2;
      const left = cx - (x0 + gw / 2) * s, top = cy - (y0 + gh / 2) * s;
      const px = (v) => `${Math.round(v)}px`;
      Object.assign(cabin.style, { left: px(left), top: px(top), width: px(iw * s), height: px(ih * s) });
      const g = { l: left + x0 * s, t: top + y0 * s, w: gw * s, h: gh * s };
      Object.assign(viewBox.style, { left: px(g.l - 2), top: px(g.t - 2), width: px(g.w + 4), height: px(g.h + 4) });
      const W = P.wing, ww = g.w * W.width, wh = ww * (W.size[1] / W.size[0]);
      Object.assign(wing.style, { left: px(g.l + g.w * W.x), top: px(g.t + g.h * W.y - wh * W.tipY), width: px(ww), height: px(wh) });
      root.style.setProperty('--wx', px(cx)); root.style.setProperty('--wy', px(cy));
      if (map) { map.resize(); map.setPadding(pad()); }
    }
    // Padding moves the vanishing point down, so the horizon sits level with the wingtip
    const pad = () => {
      const h = viewBox.clientHeight, t = Math.tan(((90 - CONFIG.cruise.pitch) * Math.PI) / 180) / Math.tan((36.87 / 2) * Math.PI / 180);
      return { top: Math.max(0, Math.round(h * (2 * CONFIG.cruise.horizon + t - 1))), right: 0, bottom: 0, left: 0 };
    };
    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => layout()) : null;
    if (ro) { ro.observe(root); opts.spot && ro.observe(opts.spot); } else addEventListener('resize', layout);
    layout();

    loadLib().then((lib) => {
      if (gone) return;
      const first = target;
      map = new lib.Map({
        container: $('.ws-map'),
        style: {
          version: 8,
          sources: {
            sat: { type: 'raster', tiles: CONFIG.satellite.tiles, tileSize: CONFIG.satellite.tileSize, maxzoom: CONFIG.satellite.maxzoom },
            dem: { type: 'raster-dem', tiles: CONFIG.terrain.tiles, encoding: CONFIG.terrain.encoding, tileSize: CONFIG.terrain.tileSize, maxzoom: CONFIG.terrain.maxzoom },
          },
          layers: [
            { id: 'bg', type: 'background', paint: { 'background-color': '#9db3c4' } },
            { id: 'sat', type: 'raster', source: 'sat', paint: { 'raster-fade-duration': 250, 'raster-contrast': 0.05, 'raster-saturation': -0.08, 'raster-brightness-min': 0.07 } },
          ],
          terrain: { source: 'dem', exaggeration: CONFIG.terrain.exaggeration },
          // horizon and fog share the colour of the box behind the map, so the far edge of the terrain melts into the haze
          sky: { 'sky-color': '#2b63c9', 'horizon-color': '#dde7f1', 'fog-color': '#dde7f1', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.5, 'fog-ground-blend': 0.3, 'atmosphere-blend': 0 },
        },
        center: [first.lng, first.lat], zoom: cruiseZoom(first) - 0.5, pitch: 70, bearing: 0,
        interactive: false, attributionControl: false, maxPitch: 85, padding: pad(),
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2), fadeDuration: 150,
      });
      map.once('load', () => { addClouds(first); select(target, true); });
    }).catch(() => { $('.ws-map').setAttribute('aria-label', T.failed); /* the white-out stays as a still picture */ });

    // Clouds lie over the terrain around the destination, with their shadows a little to the side
    function cloudQuad(d, dx = 0, dy = 0) {
      const R = 0.42, Rx = R / Math.cos((d.lat * Math.PI) / 180);
      return [[d.lng - Rx + dx, d.lat + R + dy], [d.lng + Rx + dx, d.lat + R + dy], [d.lng + Rx + dx, d.lat - R + dy], [d.lng - Rx + dx, d.lat - R + dy]];
    }
    function addClouds(d) {
      if (!CONFIG.clouds) return;
      try {
        clouds = cloudCanvas();
        map.addSource('cloudShadow', { type: 'canvas', canvas: clouds, coordinates: cloudQuad(d, 0.012, -0.008), animate: false });
        map.addSource('clouds', { type: 'canvas', canvas: clouds, coordinates: cloudQuad(d), animate: false });
        map.addLayer({ id: 'cloudShadow', type: 'raster', source: 'cloudShadow', paint: { 'raster-brightness-max': 0, 'raster-opacity': 0.2, 'raster-fade-duration': 0 } });
        map.addLayer({ id: 'clouds', type: 'raster', source: 'clouds', paint: { 'raster-opacity': 0.92, 'raster-fade-duration': 0 } });
      } catch { clouds = null; }
    }
    function moveClouds(d) {
      if (!clouds) return;
      try { map.getSource('clouds').setCoordinates(cloudQuad(d)); map.getSource('cloudShadow').setCoordinates(cloudQuad(d, 0.012, -0.008)); } catch { /* ignore */ }
    }

    const cruiseZoom = (d) => (d.zoom || 12.8) + CONFIG.cruise.zoomOffset;
    // Point on the pass: the plane flies past the city, the ground sliding from right to left in the window
    function along(d, m) {
      const a = ((view + 90) * Math.PI) / 180, k = 111320;
      return [d.lng + (Math.sin(a) * m) / (k * Math.cos((d.lat * Math.PI) / 180)), d.lat + (Math.cos(a) * m) / k];
    }

    // Fly to a destination: into a cloud, cross over, come out on a pass beside the new city
    function select(dest, initial) {
      if (!dest) return;
      if (!map) { target = dest; setLabel(dest); return; }
      if (busy) { pending = target = dest; setLabel(dest); return; }
      if (cur && cur.id === dest.id && !initial) return;
      busy = true; cur = target = dest;
      hud.querySelectorAll('.ws-ticker span').forEach((s) => { s.textContent = ''; }); prevCam = null;
      stop();
      const arrive = () => {
        setLabel(dest); moveClouds(dest);
        view = Math.random() * 360; u = -CONFIG.cruise.pass * 0.45;
        startPass(() => {
          busy = false;
          if (pending) { const next = pending; pending = null; return select(next); }
          if (running()) loop(); else readOnce();
        });
      };
      if (initial) return arrive();
      whiteout.classList.add('on');
      map.easeTo({ zoom: map.getZoom() - 0.6, duration: calm.matches ? 0 : 850 });
      setTimeout(arrive, calm.matches ? 50 : 900);
    }
    function startPass(done) {
      const z = cruiseZoom(cur);
      map.jumpTo({ center: along(cur, u), zoom: z - 0.35, pitch: CONFIG.cruise.pitch - 4, bearing: view, padding: pad() });
      waitTiles(() => {
        whiteout.classList.remove('on');
        map.easeTo({ center: along(cur, u + 250), zoom: z, pitch: CONFIG.cruise.pitch, duration: calm.matches ? 0 : 2200, easing: (t) => 1 - (1 - t) ** 3 });
        u += calm.matches ? 0 : 250;
        setTimeout(done, calm.matches ? 0 : 2250);
      });
    }
    function waitTiles(done) {
      let ok = false; const go = () => { if (!ok) { ok = true; done(); } };
      map.once('idle', go); setTimeout(go, 2500);
    }

    // Cruise: the ground slides past; at the end of the pass, through a cloud and round again
    function loop() {
      if (raf || !cur) return;
      last = performance.now();
      const step = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        u += CONFIG.cruise.speed * dt;
        if (u > CONFIG.cruise.pass * 0.55) { raf = 0; return newPass(); }
        const s = now / 1000;
        map.jumpTo({ center: along(cur, u), bearing: view + Math.sin(s * 0.07) * 1.2, pitch: CONFIG.cruise.pitch + Math.sin(s * 0.23) * 0.6, zoom: cruiseZoom(cur) + Math.sin(s * 0.11) * 0.03 });
        if (now - hudAt > 250) { hudAt = now; try { readout(now); } catch { /* the read-out must never stop the motion */ } }
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    function newPass() {
      busy = true; whiteout.classList.add('on');
      setTimeout(() => {
        u = -CONFIG.cruise.pass * 0.45; view = (view + 40 + Math.random() * 60) % 360; prevCam = null;
        startPass(() => { busy = false; if (pending) { const n = pending; pending = null; return select(n); } if (running()) loop(); });
      }, 900);
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function readOnce() { try { readout(performance.now()); } catch { /* ignore */ } }
    function sync() { // start or stop the motion when it is paused, scrolled out of view or the tab is hidden
      root.classList.toggle('ws-paused', !running()); hud.classList.toggle('ws-paused', !running());
      if (!map || busy) return;
      if (running()) { prevCam = null; loop(); } else stop();
    }

    // Read-out: altitude from zoom and pitch (for a reference 600 px tall view, so every screen reads the same),
    // ground speed and heading from the camera's real movement
    function readout(now) {
      const tr = map.transform, pos = tr.getCameraLngLat && tr.getCameraLngLat();
      if (!pos) return;
      const c = map.getCenter(), mpp = (40075016 * Math.cos((c.lat * Math.PI) / 180)) / (512 * 2 ** map.getZoom());
      const alt = (300 / Math.tan((36.87 / 2) * Math.PI / 180)) * mpp * Math.cos((map.getPitch() * Math.PI) / 180);
      if (prevCam && now > prevCam.t) {
        const dt = (now - prevCam.t) / 1000, R = 6371000, r = Math.PI / 180;
        const dx = (pos.lng - prevCam.lng) * r * Math.cos(pos.lat * r) * R, dy = (pos.lat - prevCam.lat) * r * R;
        const kt = Math.hypot(dx, dy) / dt * 1.944, hdg = (Math.atan2(dx, dy) / r + 360) % 360;
        $('.ws-spd').textContent = `GS ${Math.round(kt)} kt`;
        $('.ws-hdg').textContent = `HDG ${String(Math.round(hdg) % 360).padStart(3, '0')}° ${compass(hdg)}`;
      }
      prevCam = { lng: pos.lng, lat: pos.lat, t: now };
      $('.ws-alt').textContent = `ALT ${(Math.round((alt * 3.281) / 100) * 100).toLocaleString('en-US')} ft`;
    }

    function setLabel(d) {
      const lab = $('.ws-label');
      if ($('.ws-name').textContent !== d.name) { lab.classList.remove('show'); void lab.offsetWidth; }
      $('.ws-name').textContent = d.name; $('.ws-country').textContent = d.country || '';
      $('.ws-to').textContent = d.code || '';
      $('.ws-info').textContent = d.info || '';
      $('.ws-map').setAttribute('aria-label', `${T.title}: ${d.name}${d.country ? ', ' + d.country : ''}`);
      lab.classList.add('show');
    }
    function applyText() {
      const b = $('.ws-play'); b.setAttribute('aria-pressed', String(!userPaused));
      const label = userPaused ? T.play : T.pause;
      b.setAttribute('aria-label', label); b.title = label;
      b.innerHTML = userPaused
        ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>'
        : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>';
      $('.ws-cta').textContent = T.cta;
    }
    function toggle() { userPaused = !userPaused; applyText(); sync(); }

    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }) : null;
    io && io.observe(viewBox); // stop when the window itself is out of view
    const onVis = () => sync();
    document.addEventListener('visibilitychange', onVis);
    $('.ws-play').addEventListener('click', toggle);
    $('.ws-cta').addEventListener('click', () => target && opts.onCta && opts.onCta(target));

    return {
      select: (d) => select(d),
      // New texts after a language switch; pass the same destination with its translated name to relabel it
      setText(text, dest) {
        T = { ...TEXT, ...(text || {}) }; applyText();
        if (dest && target && dest.id === target.id) { target = dest; if (cur && cur.id === dest.id) cur = dest; if (pending && pending.id === dest.id) pending = dest; }
        if (target) setLabel(target);
      },
      destroy() { gone = true; stop(); io && io.disconnect(); ro && ro.disconnect(); document.removeEventListener('visibilitychange', onVis); map && map.remove(); root.remove(); hud.innerHTML = ''; },
    };
  }

  const compass = (h) => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(h / 45) % 8];
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => '&#' + m.charCodeAt(0) + ';');
  return { mount, CONFIG };
})();
