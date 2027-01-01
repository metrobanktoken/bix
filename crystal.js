/* crystal.js — deep 3D brilliant-cut bixbite crystal */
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

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 0.4, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = 'block';
    holder.appendChild(renderer.domElement);

    // Lights: key (gold), rim (ruby), fill (white), top (white)
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const key = new THREE.PointLight(0xffd27a, 2.6);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.PointLight(0xC2183A, 2.2);
    rim.position.set(-5, -3, 3);
    scene.add(rim);

    const fill = new THREE.PointLight(0xffffff, 0.9);
    fill.position.set(0, -4, 4);
    scene.add(fill);

    const top = new THREE.PointLight(0xffffff, 1.2);
    top.position.set(0, 6, 0);
    scene.add(top);

    // Materials
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0xC2183A,
      emissive: 0x2a050c,
      metalness: 0.65,
      roughness: 0.12,
      flatShading: true,
      transparent: true,
      opacity: 0.96
    });

    const tableMat = new THREE.MeshStandardMaterial({
      color: 0xe0324f,
      emissive: 0x3a0a14,
      metalness: 0.8,
      roughness: 0.05,
      flatShading: true
    });

    const girdleMat = new THREE.MeshStandardMaterial({
      color: 0xffd27a,
      metalness: 0.9,
      roughness: 0.2
    });

    // Group
    const group = new THREE.Group();

    // --- CROWN (top): truncated cone, 16 segments ---
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 1.35, 0.78, 16, 1, false),
      gemMat
    );
    crown.position.y = 0.55;
    group.add(crown);

    // --- PAVILION (bottom): cone down, 16 segments ---
    const pavilion = new THREE.Mesh(
      new THREE.ConeGeometry(1.35, 1.75, 16, 1, false),
      gemMat
    );
    pavilion.rotation.x = Math.PI;
    pavilion.position.y = -0.72;
    group.add(pavilion);

    // --- TABLE (flat top face) ---
    const table = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.05, 16),
      tableMat
    );
    table.position.y = 0.94;
    group.add(table);

    // --- GIRDLE (thin gold ring at widest point) ---
    const girdle = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.035, 10, 32),
      girdleMat
    );
    girdle.rotation.x = Math.PI / 2;
    girdle.position.y = 0.17;
    group.add(girdle);

    // --- CULET (tiny point at bottom) ---
    const culet = new THREE.Mesh(
      new THREE.ConeGeometry(0.05, 0.12, 16),
      tableMat
    );
    culet.rotation.x = Math.PI;
    culet.position.y = -1.64;
    group.add(culet);

    // Extra facets: 16 small triangular facet highlights around crown
    const facetGeo = new THREE.BufferGeometry();
    const facetVerts = [];
    const seg = 16;
    const rTop = 0.55;
    const rBot = 1.35;
    const yTop = 0.94;
    const yBot = 0.17;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const x0t = Math.cos(a0) * rTop, z0t = Math.sin(a0) * rTop;
      const x1t = Math.cos(a1) * rTop, z1t = Math.sin(a1) * rTop;
      const x0b = Math.cos(a0) * rBot, z0b = Math.sin(a0) * rBot;
      const x1b = Math.cos(a1) * rBot, z1b = Math.sin(a1) * rBot;
      // triangle (top0, top1, bottom0)
      facetVerts.push(x0t, yTop, z0t, x1t, yTop, z1t, x0b, yBot, z0b);
      // triangle (top1, bottom1, bottom0)
      facetVerts.push(x1t, yTop, z1t, x1b, yBot, z1b, x0b, yBot, z0b);
    }
    facetGeo.setAttribute('position', new THREE.Float32BufferAttribute(facetVerts, 3));
    facetGeo.computeVertexNormals();
    const facetMat = new THREE.MeshStandardMaterial({
      color: 0xff5a7a,
      emissive: 0x3a0a14,
      metalness: 0.7,
      roughness: 0.1,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    const facets = new THREE.Mesh(facetGeo, facetMat);
    group.add(facets);

    group.scale.set(1.05, 1.05, 1.05);
    scene.add(group);

    // Interaction: tilt on pointer move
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
