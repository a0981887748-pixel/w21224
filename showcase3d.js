import * as THREE from "three";

const drinks = [
  {
    name: "雲霧草莓青茶",
    price: 75,
    tag: "人氣首選",
    emoji: "🍓",
    desc: "苗栗大湖草莓現搗果肉，結合清透高山青茶，尾韻淡雅回甘。",
    suggest: "推薦：微糖 / 少冰",
    teaColor: 0xe86f82,
    strawColor: 0x6ba286,
    fruitColor: 0xcf3d57,
    fruitType: "berry"
  },
  {
    name: "白桃烏龍氣泡",
    price: 70,
    tag: "清爽系",
    emoji: "🍑",
    desc: "香甜白桃果露遇上冷泡烏龍與細緻氣泡，入口輕盈解渴。",
    suggest: "推薦：微糖 / 正常冰",
    teaColor: 0xf4a993,
    strawColor: 0xe86f82,
    fruitColor: 0xf7b9a1,
    fruitType: "slice"
  },
  {
    name: "翠綠青檸茉莉",
    price: 55,
    tag: "每日經典",
    emoji: "🍋",
    desc: "現榨屏東檸檬汁搭配三窨茉莉綠茶，酸香俐落、純粹耐喝。",
    suggest: "推薦：三分糖 / 少冰",
    teaColor: 0x9cd1a8,
    strawColor: 0x528f71,
    fruitColor: 0xe8d95b,
    fruitType: "slice"
  },
  {
    name: "粉紅葡萄柚綠",
    price: 65,
    tag: "鮮果現榨",
    emoji: "🍊",
    desc: "滿杯新鮮紅葡萄柚果粒，酸甜層次豐富，帶有自然微苦茶香。",
    suggest: "推薦：微糖 / 去冰",
    teaColor: 0xf28c7e,
    strawColor: 0x6ba286,
    fruitColor: 0xe55d52,
    fruitType: "slice"
  },
  {
    name: "莓果優格雪霜",
    price: 85,
    tag: "季節限定",
    emoji: "🫐",
    desc: "藍莓與覆盆莓打製成綿密冰沙，搭配無糖優格，滑順不甜膩。",
    suggest: "推薦：甜度固定 / 冰沙",
    teaColor: 0x9c7bb5,
    strawColor: 0xf2a7b5,
    fruitColor: 0x5a437a,
    fruitType: "berry"
  },
  {
    name: "蜜香紅柚青茶",
    price: 68,
    tag: "小農嚴選",
    emoji: "🌿",
    desc: "溫潤龍眼花蜜調和新鮮紅柚與青茶，果香柔和、順口生津。",
    suggest: "推薦：微糖 / 微冰",
    teaColor: 0xdfb27c,
    strawColor: 0x6ba286,
    fruitColor: 0xd96b57,
    fruitType: "slice"
  }
];

const container = document.getElementById("showcase3dContainer");
const drinkSelector = document.getElementById("drinkSelector");
const showcaseTag = document.getElementById("showcaseTag");
const showcaseName = document.getElementById("showcaseName");
const showcasePrice = document.getElementById("showcasePrice");
const showcaseDesc = document.getElementById("showcaseDesc");
const showcaseSuggest = document.getElementById("showcaseSuggest");
const viewButtons = document.querySelectorAll("[data-view]");

if (container && drinkSelector) {
  const width = container.clientWidth || 420;
  const height = container.clientHeight || 380;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  const views = {
    front: { pos: new THREE.Vector3(0, 1.35, 6.4), look: new THREE.Vector3(0, 0.2, 0) },
    top: { pos: new THREE.Vector3(0, 5.8, 2.3), look: new THREE.Vector3(0, 0.35, 0) },
    side: { pos: new THREE.Vector3(5.6, 1.15, 2.2), look: new THREE.Vector3(0, 0.2, 0) }
  };
  let targetCamPos = views.front.pos.clone();
  let targetLook = views.front.look.clone();
  const currentLook = views.front.look.clone();
  camera.position.copy(views.front.pos);
  camera.lookAt(currentLook);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  // 柔和棚燈
  scene.add(new THREE.AmbientLight(0xffffff, 1.25));

  const keyLight = new THREE.DirectionalLight(0xfff6f2, 1.35);
  keyLight.position.set(4, 7, 5);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xf9d9df, 0.8);
  fillLight.position.set(-5, 3, 2);
  scene.add(fillLight);

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  // 粉嫩莓果圓盤底座
  const baseDiscGeo = new THREE.CylinderGeometry(2.05, 2.18, 0.28, 64);
  const baseDiscMat = new THREE.MeshStandardMaterial({
    color: 0xfce4e8,
    roughness: 0.45,
    metalness: 0.05
  });
  const baseDisc = new THREE.Mesh(baseDiscGeo, baseDiscMat);
  baseDisc.position.y = -1.18;
  baseDisc.receiveShadow = true;
  stageGroup.add(baseDisc);

  const baseRimGeo = new THREE.TorusGeometry(2.07, 0.075, 16, 64);
  baseRimGeo.rotateX(Math.PI / 2);
  const baseRimMat = new THREE.MeshStandardMaterial({
    color: 0x6ba286,
    roughness: 0.35,
    metalness: 0.15
  });
  const baseRim = new THREE.Mesh(baseRimGeo, baseRimMat);
  baseRim.position.y = -1.04;
  stageGroup.add(baseRim);

  // 飲料杯組
  const cupGroup = new THREE.Group();
  stageGroup.add(cupGroup);

  // 透明外杯
  const outerCupGeo = new THREE.CylinderGeometry(0.95, 0.68, 2.25, 48, 1, false);
  const outerCupMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.32,
    roughness: 0.15,
    metalness: 0.1
  });
  const outerCup = new THREE.Mesh(outerCupGeo, outerCupMat);
  outerCup.position.y = 0.08;
  outerCup.castShadow = true;
  cupGroup.add(outerCup);

  // 飲料茶湯本體
  const liquidGeo = new THREE.CylinderGeometry(0.86, 0.63, 1.78, 48);
  const liquidMat = new THREE.MeshStandardMaterial({
    color: drinks[0].teaColor,
    roughness: 0.3,
    metalness: 0.05
  });
  const liquid = new THREE.Mesh(liquidGeo, liquidMat);
  liquid.position.y = -0.1;
  liquid.castShadow = true;
  cupGroup.add(liquid);

  // 奶蓋 / 泡沫頂層
  const foamGeo = new THREE.CylinderGeometry(0.88, 0.86, 0.16, 48);
  const foamMat = new THREE.MeshStandardMaterial({
    color: 0xfff8f6,
    roughness: 0.6,
    metalness: 0
  });
  const foam = new THREE.Mesh(foamGeo, foamMat);
  foam.position.y = 0.83;
  cupGroup.add(foam);

  // 杯緣白環
  const cupRimGeo = new THREE.TorusGeometry(0.95, 0.055, 16, 48);
  cupRimGeo.rotateX(Math.PI / 2);
  const cupRimMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
  const cupRim = new THREE.Mesh(cupRimGeo, cupRimMat);
  cupRim.position.y = 1.2;
  cupGroup.add(cupRim);

  // 透明圓蓋
  const lidGeo = new THREE.SphereGeometry(0.93, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2);
  const lidMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.42,
    roughness: 0.12,
    metalness: 0.08
  });
  const lid = new THREE.Mesh(lidGeo, lidMat);
  lid.position.y = 1.2;
  cupGroup.add(lid);

  // 吸管
  const strawGeo = new THREE.CylinderGeometry(0.085, 0.085, 1.55, 24);
  const strawMat = new THREE.MeshStandardMaterial({
    color: drinks[0].strawColor,
    roughness: 0.35,
    metalness: 0.05
  });
  const straw = new THREE.Mesh(strawGeo, strawMat);
  straw.position.set(0.18, 1.65, 0.05);
  straw.rotation.z = -0.22;
  straw.castShadow = true;
  cupGroup.add(straw);

  // 冰塊
  const iceGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
  const iceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.58,
    roughness: 0.1
  });
  const icePositions = [
    [-0.3, 0.92, 0.22],
    [0.24, 0.95, -0.2],
    [-0.12, 0.96, -0.36]
  ];
  icePositions.forEach((pos, idx) => {
    const ice = new THREE.Mesh(iceGeo, iceMat);
    ice.position.set(pos[0], pos[1], pos[2]);
    ice.rotation.set(idx * 0.4, idx * 0.8, idx * 0.3);
    cupGroup.add(ice);
  });

  // 動態水果配料群組
  const fruitGroup = new THREE.Group();
  cupGroup.add(fruitGroup);

  function rebuildFruits(drink) {
    while (fruitGroup.children.length > 0) {
      const child = fruitGroup.children[0];
      fruitGroup.remove(child);
      child.geometry?.dispose();
    }

    const fruitMat = new THREE.MeshStandardMaterial({
      color: drink.fruitColor,
      roughness: 0.32,
      metalness: 0.05
    });

    if (drink.fruitType === "berry") {
      const geo = new THREE.SphereGeometry(0.19, 20, 20);
      const pts = [
        [-0.38, 1.0, -0.1],
        [0.36, 1.02, 0.22],
        [-0.08, 1.05, 0.42],
        [0.12, 1.0, -0.42]
      ];
      pts.forEach((p) => {
        const m = new THREE.Mesh(geo, fruitMat);
        m.position.set(p[0], p[1], p[2]);
        fruitGroup.add(m);
      });
    } else {
      const geo = new THREE.CylinderGeometry(0.32, 0.32, 0.07, 24);
      const pts = [
        [-0.34, 1.02, 0.16, 0.35, 0.2],
        [0.34, 1.03, -0.16, -0.3, -0.25],
        [-0.05, 1.02, -0.34, 0.15, 0.4]
      ];
      pts.forEach((p) => {
        const m = new THREE.Mesh(geo, fruitMat);
        m.position.set(p[0], p[1], p[2]);
        m.rotation.set(p[3], 0, p[4]);
        fruitGroup.add(m);
      });
    }

    // 小薄荷葉
    const leafGeo = new THREE.SphereGeometry(0.16, 16, 12);
    leafGeo.scale(1.5, 0.28, 0.7);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x6ba286, roughness: 0.5 });
    const leaf1 = new THREE.Mesh(leafGeo, leafMat);
    leaf1.position.set(-0.24, 1.12, 0.3);
    leaf1.rotation.set(0.2, 0.6, 0.3);
    fruitGroup.add(leaf1);

    const leaf2 = new THREE.Mesh(leafGeo, leafMat);
    leaf2.position.set(0.28, 1.11, -0.28);
    leaf2.rotation.set(-0.15, -0.5, -0.25);
    fruitGroup.add(leaf2);
  }

  let popScale = 1;

  function selectDrink(index) {
    const drink = drinks[index];
    liquidMat.color.setHex(drink.teaColor);
    strawMat.color.setHex(drink.strawColor);
    rebuildFruits(drink);
    popScale = 0.88;

    showcaseTag.textContent = drink.tag;
    showcaseName.textContent = `${drink.emoji} ${drink.name}`;
    showcasePrice.textContent = `NT$ ${drink.price}`;
    showcaseDesc.textContent = drink.desc;
    showcaseSuggest.textContent = drink.suggest;

    document.querySelectorAll(".drink-tab").forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
    });
  }

  // 產生 6 款飲料切換按鈕
  drinkSelector.innerHTML = drinks
    .map(
      (d, i) =>
        `<button type="button" class="drink-tab${i === 0 ? " active" : ""}" data-index="${i}">
          <span aria-hidden="true">${d.emoji}</span> ${d.name}
        </button>`
    )
    .join("");

  drinkSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".drink-tab");
    if (!btn) return;
    selectDrink(Number(btn.dataset.index));
  });

  // 視角切換按鈕
  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const v = btn.dataset.view;
      if (!views[v]) return;
      targetCamPos.copy(views[v].pos);
      targetLook.copy(views[v].look);
      viewButtons.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  selectDrink(0);

  function animate(now) {
    requestAnimationFrame(animate);

    stageGroup.rotation.y += 0.006;
    cupGroup.position.y = Math.sin(now * 0.002) * 0.06;

    popScale += (1 - popScale) * 0.14;
    cupGroup.scale.setScalar(popScale);

    camera.position.lerp(targetCamPos, 0.08);
    currentLook.lerp(targetLook, 0.08);
    camera.lookAt(currentLook);

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  window.addEventListener("resize", () => {
    const w = container.clientWidth || 420;
    const h = container.clientHeight || 380;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}
