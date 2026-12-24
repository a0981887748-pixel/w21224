const drinks = [
  {
    name: "雲霧草莓青茶",
    price: 75,
    tag: "人氣首選",
    emoji: "🍓",
    bg: "linear-gradient(135deg, #FCE4E8, #F9C6D0)",
    desc: "苗栗大湖草莓現搗果肉，結合清透高山青茶，尾韻淡雅回甘。",
    suggest: "推薦：微糖 / 少冰",
    reason: "想喝點甜美又不想太膩時，草莓與青茶是最剛好的平衡。"
  },
  {
    name: "白桃烏龍氣泡",
    price: 70,
    tag: "清爽系",
    emoji: "🍑",
    bg: "linear-gradient(135deg, #FFEBE4, #FBD2C4)",
    desc: "香甜白桃果露遇上冷泡烏龍與細緻氣泡，入口輕盈解渴。",
    suggest: "推薦：微糖 / 正常冰",
    reason: "午後需要提神醒腦，這杯氣泡感會讓你瞬間神清氣爽。"
  },
  {
    name: "翠綠青檸茉莉",
    price: 55,
    tag: "每日經典",
    emoji: "🍋",
    bg: "linear-gradient(135deg, #E5F4E9, #C9E8D3)",
    desc: "現榨屏東檸檬汁搭配三窨茉莉綠茶，酸香俐落、純粹耐喝。",
    suggest: "推薦：三分糖 / 少冰",
    reason: "天氣微熱或飯後解膩，選經典青檸準沒錯。"
  },
  {
    name: "粉紅葡萄柚綠",
    price: 65,
    tag: "鮮果現榨",
    emoji: "🍊",
    bg: "linear-gradient(135deg, #FDE8E2, #F8C4B8)",
    desc: "滿杯新鮮紅葡萄柚果粒，酸甜層次豐富，帶有自然微苦茶香。",
    suggest: "推薦：微糖 / 去冰",
    reason: "喜歡吃得到果粒口感的人，這杯喝起來特別滿足。"
  },
  {
    name: "莓果優格雪霜",
    price: 85,
    tag: "季節限定",
    emoji: "🫐",
    bg: "linear-gradient(135deg, #F3E5F2, #E6C7E3)",
    desc: "藍莓與覆盆莓打製成綿密冰沙，搭配無糖優格，滑順不甜膩。",
    suggest: "推薦：甜度固定 / 冰沙",
    reason: "偶爾想犒賞自己一杯甜點系飲品，就選它吧。"
  },
  {
    name: "蜜香紅柚青茶",
    price: 68,
    tag: "小農嚴選",
    emoji: "🌿",
    bg: "linear-gradient(135deg, #EAF4EC, #F9DFD8)",
    desc: "溫潤龍眼花蜜調和新鮮紅柚與青茶，果香柔和、順口生津。",
    suggest: "推薦：微糖 / 微冰",
    reason: "想要溫柔一點的甜味，花蜜香氣會讓心情跟著放鬆。"
  }
];

const drinkGrid = document.getElementById("drinkGrid");
const pickBtn = document.getElementById("pickBtn");
const resultCard = document.getElementById("resultCard");
const resultPlaceholder = document.getElementById("resultPlaceholder");
const resultContent = document.getElementById("resultContent");
const resultTag = document.getElementById("resultTag");
const resultName = document.getElementById("resultName");
const resultDesc = document.getElementById("resultDesc");
const resultReason = document.getElementById("resultReason");
const resultPrice = document.getElementById("resultPrice");
const resultSuggest = document.getElementById("resultSuggest");

function renderDrinks() {
  drinkGrid.innerHTML = drinks
    .map(
      (drink) => `
      <article class="drink-card">
        <div class="drink-thumb" style="background: ${drink.bg};">
          <span class="drink-tag">${drink.tag}</span>
          <span class="drink-emoji" aria-hidden="true">${drink.emoji}</span>
        </div>
        <div class="drink-body">
          <div class="drink-header">
            <h3>${drink.name}</h3>
            <span class="drink-price">NT$ ${drink.price}</span>
          </div>
          <p class="drink-desc">${drink.desc}</p>
          <span class="drink-meta">${drink.suggest}</span>
        </div>
      </article>
    `
    )
    .join("");
}

let lastIndex = -1;

function pickRandomDrink() {
  let index = Math.floor(Math.random() * drinks.length);
  if (drinks.length > 1 && index === lastIndex) {
    index = (index + 1) % drinks.length;
  }
  lastIndex = index;

  const picked = drinks[index];
  resultTag.textContent = picked.tag;
  resultName.textContent = `${picked.emoji} ${picked.name}`;
  resultDesc.textContent = picked.desc;
  resultReason.textContent = picked.reason;
  resultPrice.textContent = `NT$ ${picked.price}`;
  resultSuggest.textContent = picked.suggest;

  resultPlaceholder.classList.add("hidden");
  resultContent.classList.remove("hidden");

  resultCard.classList.remove("pop");
  void resultCard.offsetWidth;
  resultCard.classList.add("pop");

  pickBtn.textContent = "再抽一次";
}

renderDrinks();
pickBtn.addEventListener("click", pickRandomDrink);
