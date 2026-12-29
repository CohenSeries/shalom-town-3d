// First spatial Pie OS control layer for the two physical Pie Duo displays.
// These are real Three.js meshes, not canvas artwork or DOM overlays.
const ITEMS = [
  { id: 'universe', color: 0x62cfc3, shape: 'sphere' },
  { id: 'series', color: 0xd4af62, shape: 'box' },
  { id: 'bible', color: 0x8bb9e8, shape: 'book' },
  { id: 'cluster', color: 0xb99ae0, shape: 'diamond' }
];

export function createSpatialCartridgeControls(THREE, panelGroup, side) {
  const root = new THREE.Group();
  root.name = `PieOS-Spatial-Controls-${side}`;
  root.position.set(0, 0, 0.205);
  panelGroup.add(root);

  const buttons = [];
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(3.42, 0.39, 0.035),
    new THREE.MeshPhysicalMaterial({
      color: 0x183541, metalness: 0.42, roughness: 0.28,
      transparent: true, opacity: 0.78, clearcoat: 1
    })
  );
  rail.position.set(0, -0.86, 0.006);
  root.add(rail);

  const xPositions = [-1.28, -0.43, 0.43, 1.28];
  ITEMS.forEach((item, index) => {
    const button = new THREE.Group();
    button.name = `SpatialCartridge-${item.id}`;
    button.position.set(xPositions[index], -0.86, 0.035);
    button.userData.cartridgeId = item.id;

    const material = new THREE.MeshPhysicalMaterial({
      color: item.color, metalness: 0.24, roughness: 0.2,
      transparent: true, opacity: 0.82, clearcoat: 1,
      clearcoatRoughness: 0.12, emissive: item.color, emissiveIntensity: 0.08
    });
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.27, 0.055), material);
    face.userData.cartridgeId = item.id;
    button.add(face);

    const iconMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf5e6b0, metalness: 0.52, roughness: 0.22,
      clearcoat: 1, emissive: item.color, emissiveIntensity: 0.16
    });
    let icon;
    if (item.shape === 'sphere') icon = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 1), iconMaterial);
    else if (item.shape === 'book') {
      icon = new THREE.Group();
      const page = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 0.035), iconMaterial);
      const page2 = page.clone(); page2.position.x = 0.12;
      icon.add(page, page2);
    } else if (item.shape === 'diamond') icon = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), iconMaterial);
    else icon = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.07), iconMaterial);
    icon.position.set(-0.23, 0, 0.045);
    button.add(icon);

    const glow = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.018, 0.012),
      new THREE.MeshBasicMaterial({ color: item.color, transparent: true, opacity: 0.72 })
    );
    glow.position.set(0, -0.105, 0.034);
    button.add(glow);

    root.add(button);
    buttons.push({ id: item.id, group: button, face, material });
  });

  function setActive(activeId, loadedIds = []) {
    for (const item of buttons) {
      const active = item.id === activeId;
      const loaded = loadedIds.includes(item.id);
      item.group.position.z = active ? 0.075 : 0.035;
      item.material.opacity = loaded ? 0.96 : 0.58;
      item.material.emissiveIntensity = active ? 0.34 : loaded ? 0.13 : 0.035;
      item.face.scale.set(active ? 1.035 : 1, active ? 1.08 : 1, 1);
    }
  }

  return { root, buttons, setActive };
}
