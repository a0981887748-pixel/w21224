import * as THREE from "three";

const prizes = [
  { label: "折 10 元", code: "FRUITY10", color: "#FCE4E8", textColor: "#3A2C2E", tag: "中獎啦", desc: "結帳輸入折扣碼，任選飲品現折 10 元。" },
  { label: "再轉一次", code: null, color: "#FFF9F7", textColor: "#786366", tag: "差一點", desc: "再試一次吧，下一轉也許就是買一送一！" },
  { label: "買一送一", code: "FRUITYBOGO", color: "#E86F82", textColor: "#FFFFFF", tag: "🎉 驚喜大獎", desc: "恭喜抽中限量大獎！任選招牌果茶享買一送一。", grand: true },
  { label: "折 10 元", code: "FRUITY10", color: "#E2F1E9", textColor: "#3A2C2E", tag: "中獎啦", desc: "結帳輸入折扣碼，任選飲品現折 10 元。" },
  { label: "再轉一次", code: null, color: "#FFF9F7", textColor: "#786366", tag: "差一點", desc: "再試一次吧，幸運就在下一圈！" },
  { label: "折 10 元", code: "FRUITY10", color: "#FCE4E8", textColor: "#3A2C2E", tag: "中獎啦", desc: "結帳輸入折扣碼，任選飲品現折 10 元。" }
];

const container = document.getElementById("wheel3dContainer");
const spinBtn = document.getElementById("spinBtn");
const wheelPlaceholder = document.getElementById("wheelPlaceholder");
const wheelResult = document.getElementById("wheelResult");
const wheelResultTag = document.getElementById("wheelResultTag");
const wheelResultTitle = document.getElementById("wheelResultTitle");
const wheelResultDesc = document.getElementById("wheelResultDesc");
const couponBox = document.getElementById("couponBox");
const couponCode = document.getElementById("couponCode");
const copyCouponBtn = document.getElementById("copyCouponBtn");

if (container && spinBtn) {
  const width = container.clientWidth || 340;
  const height = container.clientHeight || 340;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, -1.6, 6.6);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // 柔和燈光
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xfff5f0, 1.2);
  dirLight.position.set(3, 5, 6);
  scene.add(dirLight);

  const rimLight = new THREE.DirectionalLight(0xf9d9df, 0.7);
  rimLight.position.set(-4, -3, 3);
  scene.add(rimLight);

  // 用 Canvas 繪製轉盤正面貼圖
  function createWheelTexture() {
    const size = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2;
    const slice = (Math.PI * 2) / prizes.length;

    prizes.forEach((p, i) => {
      const start = -Math.PI / 2 + i * slice;
      const end = start + slice;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();

      // 文字
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = p.textColor;
      ctx.font = "bold 56px 'Noto Sans TC', sans-serif";
      ctx.fillText(p.label, r - 80, 0);
      ctx.restore();
    });

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }

  const wheelGroup = new THREE.Group();
  scene.add(wheelGroup);

  const discGeo = new THREE.CylinderGeometry(2.15, 2.15, 0.34, 64);
  discGeo.rotateX(Math.PI / 2);

  const sideMat = new THREE.MeshStandardMaterial({
    color: 0xf7b2bd,
    roughness: 0.45,
    metalness: 0.1
  });
  const faceMat = new THREE.MeshStandardMaterial({
    map: createWheelTexture(),
    roughness: 0.35,
    metalness: 0.05
  });
  const wheelMesh = new THREE.Mesh(discGeo, [sideMat, faceMat, sideMat]);
  wheelGroup.add(wheelMesh);

  // 外圈玫瑰金邊框
  const rimGeo = new THREE.TorusGeometry(2.17, 0.1, 20, 64);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xf3d1d7,
    roughness: 0.25,
    metalness: 0.45
  });
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  rimMesh.position.z = 0.08;
  wheelGroup.add(rimMesh);

  // 邊緣小圓珠
  const pegGeo = new THREE.SphereGeometry(0.08, 16, 16);
  const pegMat = new THREE.MeshStandardMaterial({
    color: 0x6ba286,
    roughness: 0.3,
    metalness: 0.25
  });
  for (let i = 0; i < prizes.length * 2; i++) {
    const a = (i / (prizes.length * 2)) * Math.PI * 2;
    const peg = new THREE.Mesh(pegGeo, pegMat);
    peg.position.set(Math.cos(a) * 2.15, Math.sin(a) * 2.15, 0.19);
    wheelGroup.add(peg);
  }

  // 中央按鈕底座
  const hubGeo = new THREE.CylinderGeometry(0.46, 0.5, 0.28, 32);
  hubGeo.rotateX(Math.PI / 2);
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0xcf566a,
    roughness: 0.25,
    metalness: 0.2
  });
  const hubMesh = new THREE.Mesh(hubGeo, hubMat);
  hubMesh.position.z = 0.2;
  wheelGroup.add(hubMesh);

  // 上方立體指針
  const pointerGeo = new THREE.ConeGeometry(0.24, 0.58, 24);
  pointerGeo.rotateZ(Math.PI);
  const pointerMat = new THREE.MeshStandardMaterial({
    color: 0xcf566a,
    roughness: 0.25,
    metalness: 0.3
  });
  const pointer = new THREE.Mesh(pointerGeo, pointerMat);
  pointer.position.set(0, 2.38, 0.32);
  scene.add(pointer);

  let currentAngle = 0;
  let startAngle = 0;
  let targetAngle = 0;
  let spinStart = 0;
  const spinDuration = 3800;
  let isSpinning = false;
  let targetIndex = 0;

  function showPrize(index) {
    const prize = prizes[index];
    wheelResultTag.textContent = prize.tag;
    wheelResultTitle.textContent = prize.label;
    wheelResultDesc.textContent = prize.desc;

    if (prize.code) {
      couponCode.textContent = prize.code;
      couponBox.classList.remove("hidden");
    } else {
      couponBox.classList.add("hidden");
    }

    wheelPlaceholder.classList.add("hidden");
    wheelResult.classList.remove("hidden");

    spinBtn.disabled = false;
    spinBtn.textContent = "再轉一次";
  }

  function startSpin() {
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.disabled = true;
    copyCouponBtn.textContent = "一鍵複製";

    const slice = (Math.PI * 2) / prizes.length;
    targetIndex = Math.floor(Math.random() * prizes.length);
    const sliceCenter = targetIndex * slice + slice / 2;

    // Three.js Cylinder 前面旋轉 Z 軸正方向為逆時針，指針在正上方 (+Y)
    const desiredMod = (sliceCenter) % (Math.PI * 2);
    const currentMod = ((currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let delta = desiredMod - currentMod;
    if (delta < 0) delta += Math.PI * 2;

    startAngle = currentAngle;
    targetAngle = currentAngle + Math.PI * 2 * 5 + delta;
    spinStart = performance.now();
  }

  spinBtn.addEventListener("click", startSpin);

  copyCouponBtn.addEventListener("click", () => {
    const code = couponCode.textContent;
    if (!code) return;
    navigator.clipboard
      ?.writeText(code)
      .then(() => {
        copyCouponBtn.textContent = "已複製！";
      })
      .catch(() => {
        copyCouponBtn.textContent = "請手動複製";
      });
  });

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animate(now) {
    requestAnimationFrame(animate);

    if (isSpinning) {
      const elapsed = now - spinStart;
      const t = Math.min(elapsed / spinDuration, 1);
      currentAngle = startAngle + (targetAngle - startAngle) * easeOutCubic(t);
      wheelGroup.rotation.z = currentAngle;

      // 指針輕微彈跳
      pointer.rotation.z = Math.sin(elapsed * 0.04) * (1 - t) * 0.14;

      if (t >= 1) {
        isSpinning = false;
        pointer.rotation.z = 0;
        showPrize(targetIndex);
      }
    } else {
      wheelGroup.rotation.x = Math.sin(now * 0.0012) * 0.06;
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  window.addEventListener("resize", () => {
    const w = container.clientWidth || 340;
    const h = container.clientHeight || 340;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}
