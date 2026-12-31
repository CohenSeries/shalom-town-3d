// Native Three.js window layer for Pie OS.
// This module creates real scene objects; it does not create DOM overlays or extra displays.
// The caller supplies the two existing panel groups from the authoritative Pie Duo model.

const DEFAULTS = Object.freeze({
  width: 1.72,
  height: 1.08,
  headerHeight: 0.17,
  depth: 0.025,
  maxWindowsPerPanel: 6,
  palette: {
    frame: 0x17323d,
    body: 0x102630,
    header: 0x24444d,
    trim: 0x9bcfc9,
    gold: 0xd4af62,
    close: 0xd98578
  }
});

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function makeMaterial(THREE, color, opacity = 1) {
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.16,
    roughness: 0.24,
    transparent: opacity < 1,
    opacity,
    clearcoat: 0.85,
    clearcoatRoughness: 0.16
  });
}

function makePanelSegment(THREE, windowState, side, dimensions, palette) {
  const group = new THREE.Group();
  group.name = `PieOSWindow-${windowState.id}-${side}`;
  group.userData.windowId = windowState.id;
  group.userData.panelSide = side;
  group.userData.accessibleLabel = `${windowState.title}, ${side} display window`;

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(dimensions.width + 0.045, dimensions.height + 0.045, dimensions.depth),
    makeMaterial(THREE, palette.frame, 0.96)
  );
  frame.name = 'window-frame';
  group.add(frame);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(dimensions.width, dimensions.height, dimensions.depth * 0.45),
    makeMaterial(THREE, palette.body, 0.94)
  );
  body.position.z = dimensions.depth * 0.62;
  body.name = 'window-content-surface';
  body.userData.role = 'content-surface';
  group.add(body);

  const header = new THREE.Mesh(
    new THREE.BoxGeometry(dimensions.width, dimensions.headerHeight, dimensions.depth * 0.5),
    makeMaterial(THREE, palette.header, 1)
  );
  header.position.set(0, dimensions.height / 2 - dimensions.headerHeight / 2, dimensions.depth * 0.92);
  header.name = 'window-title-bar';
  header.userData.role = 'title-bar';
  group.add(header);

  const close = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 12, 10),
    makeMaterial(THREE, palette.close, 1)
  );
  close.position.set(dimensions.width / 2 - 0.09, dimensions.height / 2 - dimensions.headerHeight / 2, dimensions.depth * 1.55);
  close.name = 'window-close-control';
  close.userData.action = 'close';
  close.userData.windowId = windowState.id;
  close.userData.accessibleLabel = `Close ${windowState.title}`;
  group.add(close);

  const focus = new THREE.Mesh(
    new THREE.BoxGeometry(0.075, 0.075, 0.025),
    makeMaterial(THREE, palette.gold, 1)
  );
  focus.position.set(-dimensions.width / 2 + 0.09, dimensions.height / 2 - dimensions.headerHeight / 2, dimensions.depth * 1.5);
  focus.name = 'window-focus-control';
  focus.userData.action = 'focus';
  focus.userData.windowId = windowState.id;
  focus.userData.accessibleLabel = `Focus ${windowState.title}`;
  group.add(focus);

  group.userData.title = windowState.title;
  group.userData.role = windowState.spanning ? 'spanning-window-segment' : 'window';
  return group;
}

/**
 * Creates a scene-backed window manager using the two existing Pie Duo panel groups.
 *
 * panels: [{ side: 'left'|'right', group: THREE.Group }]
 * options: { sharedRoot?: THREE.Group, ...DEFAULTS }
 *
 * Windows can move between the two existing panels or span them as two synchronized
 * scene segments. A spanning window never creates another display surface.
 */
export function createSpatialWindowManager(THREE, panels, options = {}) {
  if (!THREE || !Array.isArray(panels)) throw new TypeError('Three.js and the two panel groups are required.');
  const bySide = new Map(panels.map(panel => [panel.side, panel]));
  if (!bySide.has('left') || !bySide.has('right') || panels.length !== 2) {
    throw new Error('Pie Duo requires exactly one left panel and one right panel.');
  }

  const config = {
    ...DEFAULTS,
    ...options,
    palette: { ...DEFAULTS.palette, ...(options.palette || {}) }
  };
  const windows = new Map();
  const hitTargets = [];

  function dimensionsFor(state) {
    const width = state.spanning ? config.width * 2 + 0.08 : state.width;
    return { width, height: state.height, depth: config.depth, headerHeight: config.headerHeight };
  }

  function detachSegments(state) {
    for (const segment of state.segments) {
      segment.parent?.remove(segment);
      for (const child of segment.children) {
        const index = hitTargets.indexOf(child);
        if (index >= 0) hitTargets.splice(index, 1);
      }
    }
    state.segments = [];
  }

  function attachSegments(state) {
    detachSegments(state);
    const dimensions = dimensionsFor(state);
    const sides = state.spanning ? ['left', 'right'] : [state.side];
    for (const side of sides) {
      const segment = makePanelSegment(
        THREE,
        state,
        side,
        state.spanning ? { ...dimensions, width: dimensions.width / 2 } : dimensions,
        config.palette
      );
      const panel = bySide.get(side);
      panel.group.add(segment);
      segment.position.set(state.x, state.y, state.spanning ? 0.225 : 0.235);
      if (state.spanning) {
        segment.userData.spanIndex = side === 'left' ? 0 : 1;
        segment.userData.spanCount = 2;
      }
      state.segments.push(segment);
      for (const child of segment.children) {
        if (child.userData.action) hitTargets.push(child);
      }
    }
  }

  function open({ id, title, side = 'right', x = 0, y = 0, width = config.width, height = config.height } = {}) {
    if (!id || !title) throw new TypeError('A stable window id and title are required.');
    if (!bySide.has(side)) throw new RangeError('Window side must be left or right.');
    if (windows.has(id)) throw new Error(`Window already exists: ${id}`);
    const count = [...windows.values()].filter(item => item.side === side || item.spanning).length;
    if (count >= config.maxWindowsPerPanel) throw new Error(`The ${side} workspace is at capacity.`);

    const state = {
      id, title, side, x: clamp(x, -1.6, 1.6), y: clamp(y, -0.9, 0.9),
      width: clamp(width, 0.8, 3.6), height: clamp(height, 0.55, 2.2),
      spanning: false, focused: false, segments: []
    };
    windows.set(id, state);
    attachSegments(state);
    focus(id);
    return get(id);
  }

  function get(id) {
    const state = windows.get(id);
    if (!state) return null;
    return {
      id: state.id, title: state.title, side: state.side,
      x: state.x, y: state.y, width: state.width, height: state.height,
      spanning: state.spanning, focused: state.focused,
      segmentCount: state.segments.length
    };
  }

  function focus(id) {
    const state = windows.get(id);
    if (!state) return false;
    for (const item of windows.values()) {
      item.focused = item.id === id;
      for (const segment of item.segments) {
        segment.renderOrder = item.focused ? 20 : 10;
        segment.userData.focused = item.focused;
      }
    }
    return true;
  }

  function move(id, side) {
    const state = windows.get(id);
    if (!state) return false;
    if (!bySide.has(side)) throw new RangeError('Window side must be left or right.');
    state.side = side;
    state.spanning = false;
    attachSegments(state);
    focus(id);
    return true;
  }

  function span(id, enabled = true) {
    const state = windows.get(id);
    if (!state) return false;
    state.spanning = Boolean(enabled);
    if (state.spanning) state.width = config.width;
    attachSegments(state);
    focus(id);
    return true;
  }

  function resize(id, width, height) {
    const state = windows.get(id);
    if (!state) return false;
    state.width = clamp(width, 0.8, 3.6);
    state.height = clamp(height, 0.55, 2.2);
    attachSegments(state);
    focus(id);
    return true;
  }

  function reposition(id, x, y) {
    const state = windows.get(id);
    if (!state) return false;
    state.x = clamp(x, -1.6, 1.6);
    state.y = clamp(y, -0.9, 0.9);
    for (const segment of state.segments) segment.position.set(state.x, state.y, state.spanning ? 0.225 : 0.235);
    return true;
  }

  function close(id) {
    const state = windows.get(id);
    if (!state) return false;
    detachSegments(state);
    windows.delete(id);
    const next = [...windows.values()].at(-1);
    if (next) focus(next.id);
    return true;
  }

  function list() {
    return [...windows.keys()].map(get);
  }

  function dispose() {
    for (const id of [...windows.keys()]) close(id);
    hitTargets.length = 0;
  }

  return { open, get, list, focus, move, span, resize, reposition, close, dispose, hitTargets };
}
