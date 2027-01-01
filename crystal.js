/* crystal.js — Three.js 3D crystal, isolated inside #crystal-holder */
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
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = 'block';
    holder.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));

    const key = new THREE.PointLight(0xD4AF37, 2.2);
    key.position.set(3, 4, 4);
    scene.add(key);

    const rim = new THREE.PointLight(0xC2183A, 1.8);
    rim.position.set(-4, -2, 2);
    scene.add(rim);

    const geo = new THREE.OctahedronGeometry(1.35, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xC2183A,
      emissive: 0x3a0a14,
      metalness: 0.55,
      roughness: 0.18,
      flatShading: true
    });
    const crystal = new THREE.Mesh(geo, mat);
    scene.add(crystal);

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
      crystal.rotation.y += 0.006;
      crystal.rotation.x += (targetX - crystal.rotation.x) * 0.04;
      crystal.rotation.y += (targetY - crystal.rotation.y) * 0.04;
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
