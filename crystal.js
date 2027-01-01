/* crystal.js — faceted 3D bixbite crystal (brilliant cut) */
(function () {
  const holder = document.getElementById('crystal-holder');
  if (!holder) return;

  function loadThree(cb) {
    if (window.THREE) return cb();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
    s.onload = cb;
    document.head.appendChild(s);
  }

  loadThree(function () {
    const THREE = window.THREE;

    const w = holder.clientWidth || 460;
    const h = holder.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = 'block';
    holder.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    const key = new THREE.PointLight(0xffd27a, 2.4);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.PointLight(0xC2183A, 2.0);
    rim.position.set(-5, -3, 3);
    scene.add(rim);

    const fill = new THREE.PointLight(0xffffff, 0.8);
    fill.position.set(0, -4, 4);
    scene.add(fill);

    const gemColor = 0xC2183A;
    const mat = new THREE.MeshStandardMaterial({
      color: gemColor,
      emissive: 0x2a050c,
      metalness: 0.65,
      roughness: 0.12,
      flatShading: true
    });

    const group = new THREE.Group();

    // Crown (top): cone pointing up, truncated by table
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 1.35, 0.75, 16, 1, false),
      mat
    );
    crown.position.y = 0.55;
    group.add(crown);

    // Pavilion (bottom): cone pointing down
    const pavilion = new THREE.Mesh(
      new THREE.ConeGeometry(1.35, 1.7, 16, 1, false),
      mat
    );
    pavilion.rotation.x = Math.PI;
    pavilion.position.y = -0.7;
    group.add(pavilion);

    // Table (flat top face) — thin cylinder cap for highlight
    const table = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.04, 16),
      new THREE.MeshStandardMaterial({
        color: 0xe0324f,
        emissive: 0x3a0a14,
        metalness: 0.8,
        roughness: 0.05,
        flatShading: true
      })
    );
    table.position.y = 0.93;
    group.add(table);

    // Girdle ring (thin torus at widest point)
    const girdle = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.03, 8, 32),
      new THREE.MeshStandardMaterial({ color: 0xffd27a, metalness: 0.9, roughness: 0.2 })
    );
    girdle.rotation.x = Math.PI / 2;
    girdle.position.y = 0.18;
    group.add(girdle);

    group.scale.set(1, 1, 1);
    scene.add(group);

    let targetX = 0, targetY = 0;
    holder.addEventListener('pointermove', (e) => {
      const r = holder.getBoundingClientRect();
      targetY = ((e.clientX - r.left) / r.width - 0.5) * 1.2;
      targetX = ((e.clientY - r.top) / r.height - 0.5) * 0.6;
    });

    holder.addEventListener('click', () => {
      const btn = document.getElementById('fireBtn');
      if (btn) btn.click();
    });

    function animate() {
      requestAnimationFrame(animate);
      group.rotation.y += 0.006;
      group.rotation.x += (targetX - group.rotation.x) * 0.04;
      group.rotation.y += (targetY - group.rotation.y) * 0.04;
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      const nw = holder.clientWidth || 460;
      const nh = holder.clientHeight || 380;
      renderer.setSize(nw, nh);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
    });
  });
})();
