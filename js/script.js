
const folder = document.getElementById("folder");
const message = document.getElementById("message");
const closeButton = document.getElementById("close");
const startButton = document.getElementById("start");

const scene02 = document.getElementById("scene02");
const foodCards = document.querySelectorAll(".food-card");
const back02 = document.getElementById("back02");
const close02 = document.getElementById("close02");
const next02 = document.getElementById("next02");

let selectedFood = null;

// SCENE 01
folder.addEventListener("click", () => {
  folder.hidden = true;
  message.hidden = false;
});

closeButton.addEventListener("click", () => {
  message.hidden = true;
  folder.hidden = false;
});

// Enter SCENE 02
startButton.addEventListener("click", () => {
  message.hidden = true;
  scene02.hidden = false;
});

// Select food
foodCards.forEach(card => {
  card.addEventListener("click", () => {
    foodCards.forEach(item => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");
    selectedFood = card.dataset.food;
    next02.disabled = false;
  });
});

// Previous
back02.addEventListener("click", () => {
  scene02.hidden = true;
  message.hidden = false;
});

// Close
close02.addEventListener("click", () => {
  scene02.hidden = true;
  folder.hidden = false;
});

// Enter SCENE 03

// SCENE 03 — PRICE ESTIMATE

const scene03 = document.getElementById("scene03");
const estimateImage = document.getElementById("estimateImage");
const estimateName = document.getElementById("estimateName");
const priceSlider = document.getElementById("priceSlider");
const priceValue = document.getElementById("priceValue");

let estimatedPrice = 8000;

const foodData = {
  kimchi: {
    name: "김치볶음밥",
    image: "images/paocaichaofan.png"
  },
  pasta: {
    name: "크림 파스타",
    image: "images/yimian 2.png"
  },
  tonkatsu: {
    name: "돈까스",
    image: "images/zhupai.png"
  }
};

// Open price estimate
next02.addEventListener("click", () => {
  if (!selectedFood) return;

  estimateImage.src = foodData[selectedFood].image;
  estimateImage.alt = foodData[selectedFood].name;
  estimateName.textContent = foodData[selectedFood].name;

  scene02.hidden = true;
  scene03.hidden = false;
});

// Update price
function updatePrice(value) {
  estimatedPrice = Math.max(
    1000,
    Math.min(20000, Number(value))
  );

  priceSlider.value = estimatedPrice;

  priceValue.textContent =
    "₩ " + estimatedPrice.toLocaleString("en-US");
}

priceSlider.addEventListener("input", () => {
  updatePrice(priceSlider.value);
});

document.getElementById("minusPrice")
  .addEventListener("click", () => {
    updatePrice(estimatedPrice - 500);
  });

document.getElementById("plusPrice")
  .addEventListener("click", () => {
    updatePrice(estimatedPrice + 500);
  });

// Previous
document.getElementById("back03")
  .addEventListener("click", () => {
    scene03.hidden = true;
    scene02.hidden = false;
  });

// Close
document.getElementById("close03")
  .addEventListener("click", () => {
    scene03.hidden = true;
    folder.hidden = false;
  });

// Enter SCENE 04

// SCENE 04 — METHOD SELECT

const scene04 = document.getElementById("scene04");
const methodCards = document.querySelectorAll(".method-card");

let selectedMethod = null;

// Open method selection
document.getElementById("next03")
  .addEventListener("click", () => {

    document.getElementById("methodFood").textContent =
      "선택한 음식: " + estimateName.textContent;

    document.getElementById("methodPrice").textContent =
      "예상 가격: ₩" + estimatedPrice.toLocaleString("en-US");

    scene03.hidden = true;
    scene04.hidden = false;
  });

// Select method
methodCards.forEach(card => {
  card.addEventListener("click", () => {

    methodCards.forEach(item => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");
    selectedMethod = card.dataset.method;

    console.log("Selected method:", selectedMethod);
  });
});

// Previous
document.getElementById("back04")
  .addEventListener("click", () => {
    scene04.hidden = true;
    scene03.hidden = false;
  });

// Close
document.getElementById("close04")
  .addEventListener("click", () => {
    scene04.hidden = true;
    folder.hidden = false;
  });

// SCENE 05-A — HOME COOKING

const scene05a = document.getElementById("scene05a");

const kimchiIngredients = [
  { name: "밥", image: "fan.png", price: 1700 },
  { name: "김치", image: "paocai.png", price: 2000 },
  { name: "계란", image: "jidan.png", price: 450 },
  { name: "대파", image: "cong.png", price: 150 },
  { name: "식용유", image: "you.png", price: 100 }
];

// 奶油意面

const pastaIngredients = [
  { name: "파스타 면", image: "mian.png", price: 700 },
  { name: "쿠킹크림", image: "naiyou.png", price: 2200 },
  { name: "베이컨", image: "peigen.png", price: 1600 },
  { name: "마늘", image: "dasuan.png", price: 300 },
  { name: "올리브유", image: "ganlanyou.png", price: 500 }
];

// 炸猪排

const tonkatsuIngredients = [
  { name: "돼지고기", image: "rou.png", price: 3550 },
  { name: "밀가루", image: "mianfen.png", price: 50 },
  { name: "계란", image: "jidan.png", price: 450 },
  { name: "빵가루", image: "mianbaokang.png", price: 300 },
  { name: "식용유", image: "you.png", price: 650 }
];

// 三种食物的数据

const cookingMenus = {
  kimchi: {
    ingredients: kimchiIngredients,
    finished: "paocaichaofan.png"
  },

  pasta: {
    ingredients: pastaIngredients,
    finished: "yimian 2.png"
  },

  tonkatsu: {
    ingredients: tonkatsuIngredients,
    finished: "zhupai.png"
  }
};

let currentIngredients = kimchiIngredients;
let currentFinished = "paocaichaofan.png";

let cookingCost = 0;
let cookingTime = 0;
let cookingBusy = false;
let cookingReadyToWash = false;
let addedItems = new Set();

const ingredientList =
  document.getElementById("ingredientList");

const cookingDrop =
  document.getElementById("cookingDrop");

const panImage =
  document.getElementById("panImage");

const addedIngredients =
  document.getElementById("addedIngredients");

const cookStart =
  document.getElementById("cookStart");

const next05a =
  document.getElementById("next05a");

const back05a =
  document.getElementById("back05a");

const cookingStatus =
  document.getElementById("cookingStatus");

function updateCookingMonitor() {
  document.getElementById("cookingCost").textContent =
    "₩ " + cookingCost.toLocaleString();

  document.getElementById("cookingTime").textContent =
    cookingTime + "분";
}

// Reset cooking game

function resetCooking() {

  cookingCost = 0;
  cookingTime = 0;
  cookingBusy = false;
  cookingReadyToWash = false;
  cookStart.textContent = "요리하기";
  addedItems.clear();

  ingredientList.innerHTML = "";
  addedIngredients.innerHTML = "";

  panImage.src = "images/fit-guo.png";
  panImage.classList.remove("washing");

  document.getElementById("cookingLog").innerHTML = "";

  document.getElementById("cookingTitle").textContent =
    "직접 요리해 볼까요?";

  document.getElementById("cookingHint").textContent =
    "재료를 프라이팬에 넣어 주세요.";

  cookingStatus.textContent = "재료 넣기";

  cookStart.disabled = true;
  cookStart.hidden = false;
  next05a.disabled = true;
  back05a.disabled = false;

  currentIngredients.forEach((item, index) => {

    const button = document.createElement("button");

    button.className = "ingredient-item";
    button.draggable = true;

    button.innerHTML = `
  <img src="images/fit-${item.image}">
  <div class="ingredient-info">
    <span>${item.name}</span>
    <small>${item.price.toLocaleString()}원</small>
  </div>
`;

    button.addEventListener("click", () => {
      addIngredient(index);
    });

    button.addEventListener("dragstart", event => {
      event.dataTransfer.setData(
        "text/plain", String(index)
      );
    });

    ingredientList.appendChild(button);

  });

  updateCookingMonitor();
}

// Open cooking game

document.querySelector('[data-method="cooking"]')
  .addEventListener("click", () => {

    if (!cookingMenus[selectedFood]) return;

currentIngredients =
  cookingMenus[selectedFood].ingredients;

currentFinished =
  cookingMenus[selectedFood].finished;

    resetCooking();

    scene04.hidden = true;
    scene05a.hidden = false;

  });

// Add ingredients

function addIngredient(index) {

  if (cookingBusy || addedItems.has(index)) return;

  const item = currentIngredients[index];

  if (!item) return;

  addedItems.add(index);

  cookingCost += item.price;
  cookingTime += 2;

  const image = document.createElement("img");

  image.src = "images/fit-" + item.image;

  addedIngredients.appendChild(image);

  ingredientList.children[index].disabled = true;
  ingredientList.children[index].draggable = false;

  document.getElementById("cookingLog").innerHTML +=
    item.name + " +" +
    item.price.toLocaleString() + "원<br>";

  updateCookingMonitor();

  if (addedItems.size === currentIngredients.length) {

    cookStart.disabled = false;
    cookingStatus.textContent = "준비 완료!";

  }
}

// Drag and drop

cookingDrop.addEventListener("dragover", event => {

  event.preventDefault();

  cookingDrop.classList.add("drag-over");

});

cookingDrop.addEventListener("dragleave", () => {

  cookingDrop.classList.remove("drag-over");

});

cookingDrop.addEventListener("drop", event => {

  event.preventDefault();

  cookingDrop.classList.remove("drag-over");

  const value = event.dataTransfer.getData("text/plain");

  if (value !== "") {
    addIngredient(Number(value));
  }

});


// Cooking animation

const cookingStage =
  document.getElementById("cookingStage");

function cookingWait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

cookStart.addEventListener("click", async () => {
  if (cookingBusy || cookStart.disabled) return;
  if (cookingReadyToWash) {
    cookingBusy = true;
    cookingReadyToWash = false;
    cookStart.disabled = true;
    cookStart.hidden = true;
    back05a.disabled = true;
    setCookingStep(2);
    await startWashing();
    return;
  }
  setCookingStep(1);
  cookingBusy = true;

  cookStart.disabled = true;
  cookStart.hidden = true;
  back05a.disabled = true;

  cookingStatus.textContent = "요리 중...";

  // 01. 锅左右晃动

  cookingStage.classList.add("pan-shaking");

  await cookingWait(1000);

  cookingTime += 5;
  updateCookingMonitor();

  cookingStage.classList.remove("pan-shaking");

  // 02. 热气上升

  const steam = document.createElement("div");

  steam.className = "cooking-steam";

  steam.innerHTML = `
    <svg viewBox="0 0 120 120">
      <path d="M25 110 Q0 85 25 65
               T25 20"/>
      <path d="M60 110 Q35 85 60 65
               T60 10"/>
      <path d="M95 110 Q70 85 95 65
               T95 20"/>
    </svg>
  `;

  cookingStage.appendChild(steam);

  for (let i = 0; i < 3; i++) {

    await cookingWait(670);

    cookingTime += 5;
    updateCookingMonitor();

  }

  steam.remove();

  // 03. 泡菜炒饭弹出

  addedIngredients.innerHTML = "";

  panImage.src = "images/" + currentFinished;

  panImage.classList.add("meal-pop");

  cookingStatus.textContent = "요리 완성!";

  await cookingWait(600);

  panImage.classList.remove("meal-pop");

  // Wait for the user to start washing.
  cookingReadyToWash = true;
  cookingBusy = false;
  cookingStatus.textContent = "요리 완성!";
  document.getElementById("cookingHint").textContent = "설거지를 시작해 주세요.";
  cookStart.textContent = "설거지하기";
  cookStart.hidden = false;
  cookStart.disabled = false;
  back05a.disabled = false;

});


// Washing animation

async function startWashing() {

  cookingStatus.textContent = "설거지 중...";

  document.getElementById("cookingHint").textContent =
    "마지막으로 설거지를 합니다.";

  // 添加海绵

  const sponge = document.createElement("img");

  sponge.src = "images/haimian.png";
  sponge.className = "wash-sponge";

  cookingStage.appendChild(sponge);

  // 添加泡泡

  const bubbles = [];

  for (let i = 0; i < 16; i++) {

    const bubble = document.createElement("div");

    bubble.className = "wash-bubble";

    const size = 12 + Math.random() * 25;

    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    bubble.style.left =
      (22 + Math.random() * 52) + "%";

    bubble.style.top =
      (20 + Math.random() * 55) + "%";

    bubble.style.animationDelay =
      (Math.random() * 0.25) + "s";

    cookingStage.appendChild(bubble);

    bubbles.push(bubble);

  }

  // 海绵擦拭泡菜炒饭

  await cookingWait(300);

  cookingTime++;
  updateCookingMonitor();

  panImage.classList.add("food-disappear");

  await cookingWait(300);

  cookingTime++;
  updateCookingMonitor();

  await cookingWait(500);

  // 泡菜炒饭变成空盘子

  panImage.src = "images/wan.png";

  panImage.classList.remove("food-disappear");

  cookingTime++;
  updateCookingMonitor();

  await cookingWait(250);

  cookingTime++;
  updateCookingMonitor();

  await cookingWait(150);

  cookingTime++;
  updateCookingMonitor();

  // 海绵和泡泡消失

  sponge.remove();

  bubbles.forEach(bubble => bubble.remove());

  // 干净盘子的闪光效果

  const sparklePositions = [
    [25, 20],
    [70, 25],
    [65, 65]
  ];

  const sparkles = [];

  sparklePositions.forEach(position => {

    const sparkle = document.createElement("div");

    sparkle.className = "clean-sparkle";

    sparkle.textContent = "✦";

    sparkle.style.left = position[0] + "%";
    sparkle.style.top = position[1] + "%";

    cookingStage.appendChild(sparkle);

    sparkles.push(sparkle);

  });

  cookingStatus.textContent = "설거지 완료!";

  await cookingWait(1000);

  sparkles.forEach(sparkle => sparkle.remove());

  // 最终结果

// 最终结果

panImage.src = "images/wan.png";

  cookingStatus.textContent = "완료!";

  document.getElementById("cookingTitle").textContent =
    "한 끼 완성!";

  document.getElementById("cookingHint").textContent =
    "직접 요리하는 데 필요한 비용과 시간입니다.";

  next05a.disabled = false;
  back05a.disabled = false;

  cookingBusy = false;

  await cookingWait(600);

  panImage.classList.remove("meal-pop");

}


// Previous

back05a.addEventListener("click", () => {

  if (cookingBusy) return;

  scene05a.hidden = true;
  scene04.hidden = false;

});

// Close

document.getElementById("close05a")
  .addEventListener("click", () => {

    if (cookingBusy) return;

    scene05a.hidden = true;
    folder.hidden = false;

  });

// Next scene

next05a.addEventListener("click", () => {

  console.log("Cooking cost:", cookingCost);
  console.log("Cooking time:", cookingTime);

});


// Cooking progress

function setCookingStep(step) {

  const steps = [
    document.getElementById("stepPrepare"),
    document.getElementById("stepCook"),
    document.getElementById("stepWash")
  ];

  steps.forEach((item, index) => {
    item.classList.toggle("active", index === step);
    item.classList.toggle("completed", index < step);
  });

}

document.querySelector('[data-method="cooking"]')
  .addEventListener("click", () => {

    if (scene05a.hidden) return;

    document.getElementById("cookingMenu").textContent =
      "MENU : " + estimateName.textContent;

    document.getElementById("cookingEstimate").textContent =
      "예상 가격 : " + estimatedPrice.toLocaleString() + "원";

    setCookingStep(0);

});



const cookingObserver = new MutationObserver(() => {

  if (cookingStatus.textContent === "설거지 중...") {
    setCookingStep(2);
  }

  if (cookingStatus.textContent === "완료!") {
    setCookingStep(3);
  }

});

cookingObserver.observe(cookingStatus, {
  childList: true,
  characterData: true,
  subtree: true
});

// Hide unnecessary cooking messages

const cookingMessageObserver = new MutationObserver(() => {

  if (
    cookingStatus.textContent === "준비 완료!" ||
    (
      cookingStatus.textContent === "재료 넣기" &&
      addedItems.size > 0
    )
  ) {
    cookingStatus.textContent = "";
  }

});

cookingMessageObserver.observe(cookingStatus, {
  childList: true,
  characterData: true,
  subtree: true
});

const ingredientMessageObserver = new MutationObserver(() => {

  if (
    addedItems.size > 0 &&
    !cookingBusy &&
    cookingStatus.textContent === "재료 넣기"
  ) {
    cookingStatus.textContent = "";
  }

});

ingredientMessageObserver.observe(addedIngredients, {
  childList: true
});

// SCENE 05-B : CONVENIENCE STORE

const scene05b = document.getElementById("scene05b");

// 三种便利店食品

const storeMenus = {

  kimchi: {
    name: "김치볶음밥",
    image: "pccf.png",
    price: 5000
  },

  pasta: {
    name: "크림 파스타",
    image: "yimian.png",
    price: 5500
  },

  tonkatsu: {
    name: "돈까스",
    image: "zp.png",
    price: 6000
  }

};

let currentStoreMenu = storeMenus.kimchi;

let storeCost = 0;
let storeTime = 0;
let storePhase = 0;
let storeBusy = false;

const storeProduct =
  document.getElementById("storeProduct");

const storeProductImage =
  document.getElementById("storeProductImage");

const storeStage =
  document.getElementById("storeStage");

const storeBasket =
  document.getElementById("storeBasket");

const storeStageProduct =
  document.getElementById("storeStageProduct");

const storeScanner =
  document.getElementById("storeScanner");

const storeLaser =
  document.getElementById("storeLaser");

const storeMicrowave =
  document.getElementById("storeMicrowave");

const storeMicrowaveInside =
  document.getElementById("storeMicrowaveInside");

const storeHeatingFood =
  document.getElementById("storeHeatingFood");

const storeAction =
  document.getElementById("storeAction");

const storeStatus =
  document.getElementById("storeStatus");

const storeDrop =
  document.getElementById("storeDrop");

const next05b =
  document.getElementById("next05b");

const back05b =
  document.getElementById("back05b");


function storeWait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// 更新金额和时间

function updateStoreMonitor() {

  document.getElementById("storeCost").textContent =
    "₩ " + storeCost.toLocaleString();

  document.getElementById("storeTime").textContent =
    storeTime + "분";

}


// 更新进度条

function setStoreStep(step) {

  const steps = [
    document.getElementById("storeStep1"),
    document.getElementById("storeStep2"),
    document.getElementById("storeStep3")
  ];

  steps.forEach((item, index) => {

    item.classList.toggle("active", index === step);

    item.classList.toggle("completed", index < step);

  });

}


// 初始化便利店页面

function resetStore() {

  storeCost = 0;
  storeTime = 0;
  storePhase = 0;
  storeBusy = false;

  const image = "images/fit-" + currentStoreMenu.image;

  storeProductImage.src = image;
  storeStageProduct.src = image;
  storeHeatingFood.src = image;

  document.getElementById("storeMenu").textContent =
    "MENU : " + currentStoreMenu.name;

  document.getElementById("storeEstimate").textContent =
    "예상 가격 : " +
    estimatedPrice.toLocaleString() + "원";

  document.getElementById("storeProductName").textContent =
    currentStoreMenu.name;

  document.getElementById("storeProductPrice").textContent =
    currentStoreMenu.price.toLocaleString() + "원";

  document.getElementById("storeTitle").textContent =
    "편의점에서 한 끼";

  document.getElementById("storeHint").textContent =
    "상품을 장바구니에 담아 주세요.";

  document.getElementById("storeLog").textContent = "";

  storeBasket.hidden = false;
  storeStageProduct.hidden = true;
  storeScanner.hidden = true;
  storeLaser.hidden = true;
  storeMicrowave.hidden = true;
  storeMicrowaveInside.hidden = true;

  storeStageProduct.classList.remove("store-pop");
  storeStage.classList.remove("store-heating", "in-basket");

  storeProduct.disabled = false;
  storeProduct.draggable = true;

  storeStatus.textContent = "장바구니";

  storeAction.textContent = "결제하기";
  storeAction.disabled = true;
  storeAction.hidden = false;

  next05b.disabled = true;
  back05b.disabled = false;

  setStoreStep(0);
  updateStoreMonitor();

}


// 从用餐方式进入便利店

document.querySelector('[data-method="store"]')
  .addEventListener("click", () => {

    if (!storeMenus[selectedFood]) return;

    currentStoreMenu = storeMenus[selectedFood];

    resetStore();

    scene04.hidden = true;
    scene05b.hidden = false;

});


// 将商品放进购物篮

function addStoreProduct() {

  if (storePhase !== 0 || storeBusy) return;

  storePhase = 1;
  storeStage.classList.add("in-basket");

  storeStageProduct.hidden = false;

  storeStageProduct.classList.add("store-pop");

  storeProduct.disabled = true;
  storeProduct.draggable = false;

  storeTime = 2;

  updateStoreMonitor();

  storeStatus.textContent = "상품 선택 완료!";

  document.getElementById("storeHint").textContent =
    "상품의 바코드를 스캔해 주세요.";

  storeAction.disabled = false;

  setStoreStep(1);

}


// 点击商品

storeProduct.addEventListener("click", addStoreProduct);


// 拖拽商品

storeProduct.addEventListener("dragstart", event => {

  event.dataTransfer.setData("text/plain", "store-product");

});

storeDrop.addEventListener("dragover", event => {

  event.preventDefault();

  if (storePhase === 0) {

    storeDrop.classList.add("drag-over");

  }

});

storeDrop.addEventListener("dragleave", () => {

  storeDrop.classList.remove("drag-over");

});

storeDrop.addEventListener("drop", event => {

  event.preventDefault();

  storeDrop.classList.remove("drag-over");

  if (
    event.dataTransfer.getData("text/plain")
    === "store-product"
  ) {

    addStoreProduct();

  }

});


// 结账和加热

storeAction.addEventListener("click", async () => {

  if (storeBusy) return;

  // 01. 扫码结账

  if (storePhase === 1) {

    storeBusy = true;

    storeAction.disabled = true;
    back05b.disabled = true;

    storeBasket.hidden = true;
    storeStage.classList.remove("in-basket");
    storeScanner.hidden = false;
    storeLaser.hidden = false;

    storeStageProduct.classList.remove("store-pop");

    storeStatus.textContent = "바코드 스캔 중...";

    await storeWait(1500);

    storeLaser.hidden = true;

    storeCost = currentStoreMenu.price;
    storeTime = 3;

    updateStoreMonitor();

    document.getElementById("storeLog").textContent =
      "상품 가격 +" +
      storeCost.toLocaleString() + "원";

    storeStatus.textContent = "결제 완료!";

    await storeWait(1000);

    // 切换到微波炉

    storeScanner.hidden = true;
    storeStageProduct.hidden = true;

    storeMicrowave.hidden = false;
    storeMicrowaveInside.hidden = false;

    storeStatus.textContent = "전자레인지";

    document.getElementById("storeHint").textContent =
      "전자레인지로 음식을 데워 주세요.";

    storeAction.textContent = "데우기";

    storeAction.disabled = false;
    back05b.disabled = false;

    storePhase = 2;
    storeBusy = false;

    setStoreStep(2);

  }

  // 02. 微波炉加热

  else if (storePhase === 2) {

    storeBusy = true;

    storeAction.disabled = true;
    back05b.disabled = true;

    storeStatus.textContent = "데우는 중...";

    storeStage.classList.add("store-heating");

    for (let i = 0; i < 5; i++) {

      await storeWait(600);

      storeTime++;

      updateStoreMonitor();

    }

    storeStage.classList.remove("store-heating", "in-basket");

    storeStatus.textContent = "데우기 완료!";

    await storeWait(500);

    // 03. 加热完成，商品弹出

    storeMicrowave.hidden = true;
    storeMicrowaveInside.hidden = true;

    storeStageProduct.hidden = false;

    storeStageProduct.classList.add("store-pop");

    document.getElementById("storeTitle").textContent =
      "한 끼 준비 완료!";

    document.getElementById("storeHint").textContent =
      "편의점에서 한 끼를 해결하는 데 필요한 비용과 시간입니다.";

    storeStatus.textContent = "완료!";

    storeAction.hidden = true;

    next05b.disabled = false;
    back05b.disabled = false;

    storePhase = 3;
    storeBusy = false;

    setStoreStep(3);

  }

});


// 返回上一页

back05b.addEventListener("click", () => {

  if (storeBusy) return;

  scene05b.hidden = true;
  scene04.hidden = false;

});


// 关闭窗口

document.getElementById("close05b")
  .addEventListener("click", () => {

    if (storeBusy) return;

    scene05b.hidden = true;
    folder.hidden = false;

});


// 下一页（之后连接比较页面）

next05b.addEventListener("click", () => {

  console.log("Store cost:", storeCost);

  console.log("Store time:", storeTime);

});

// SCENE 05-C : DELIVERY

const scene05c = document.getElementById("scene05c");

// 三种外卖食品数据

const deliveryMenus = {

  kimchi: {
    name: "김치볶음밥",
    image: "paocaichaofan.png",
    price: 9000,
    fee: 3000
  },

  pasta: {
    name: "크림 파스타",
    image: "yimian 2.png",
    price: 10000,
    fee: 3000
  },

  tonkatsu: {
    name: "돈까스",
    image: "zhupai.png",
    price: 11000,
    fee: 3000
  }

};

let currentDeliveryMenu = deliveryMenus.kimchi;

let deliveryCost = 0;
let deliveryTime = 0;
let deliveryPhase = 0;
let deliveryBusy = false;

const deliveryOrder =
  document.getElementById("deliveryOrder");

const deliveryReceive =
  document.getElementById("deliveryReceive");

const deliveryMap =
  document.getElementById("deliveryMap");

const deliveryRider =
  document.getElementById("deliveryRider");

const deliveryBag =
  document.getElementById("deliveryBag");

const deliveryMeal =
  document.getElementById("deliveryMeal");

const deliveryStatus =
  document.getElementById("deliveryStatus");

const next05c =
  document.getElementById("next05c");

const back05c =
  document.getElementById("back05c");


function deliveryWait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// 更新金额和时间

function updateDeliveryMonitor() {

  document.getElementById("deliveryCost").textContent =
    "₩ " + deliveryCost.toLocaleString();

  document.getElementById("deliveryTime").textContent =
    deliveryTime + "분";

}


// 更新进度条

function setDeliveryStep(step) {

  const steps = [
    document.getElementById("deliveryStep1"),
    document.getElementById("deliveryStep2"),
    document.getElementById("deliveryStep3")
  ];

  steps.forEach((item, index) => {

    item.classList.toggle("active", index === step);

    item.classList.toggle("completed", index < step);

  });

}


// 初始化页面

function resetDelivery() {

  deliveryCost = 0;
  deliveryTime = 0;
  deliveryPhase = 0;
  deliveryBusy = false;

  document.getElementById("deliveryTitle").textContent =
    "배달로 한 끼";

  document.getElementById("deliveryHint").textContent =
    "음식을 주문해 주세요.";

  document.getElementById("deliveryMenu").textContent =
    "MENU : " + currentDeliveryMenu.name;

  document.getElementById("deliveryEstimate").textContent =
    "예상 가격 : " +
    estimatedPrice.toLocaleString() + "원";

  document.getElementById("deliveryLog").innerHTML = "";

  deliveryMeal.src =
    "images/" + currentDeliveryMenu.image;

  deliveryMap.hidden = false;
  deliveryBag.hidden = true;
  deliveryMeal.hidden = true;

  deliveryRider.classList.remove("rider-moving");

  deliveryBag.classList.remove("delivery-pop");

  deliveryMeal.classList.remove("delivery-pop");

  deliveryOrder.disabled = false;
  deliveryOrder.textContent = "주문하기";

  deliveryReceive.hidden = true;
  deliveryReceive.disabled = false;

  deliveryStatus.textContent = "주문 대기 중";

  next05c.disabled = true;
  back05c.disabled = false;

  setDeliveryStep(0);
  updateDeliveryMonitor();

}


// 进入外卖页面

document.querySelector('[data-method="delivery"]')
  .addEventListener("click", () => {

    if (!deliveryMenus[selectedFood]) return;

    currentDeliveryMenu = deliveryMenus[selectedFood];

    resetDelivery();

    scene04.hidden = true;
    scene05c.hidden = false;

});


// 点击下单

deliveryOrder.addEventListener("click", async () => {

  if (deliveryPhase !== 0 || deliveryBusy) return;

  deliveryBusy = true;
  deliveryPhase = 1;

  deliveryOrder.disabled = true;
  back05c.disabled = true;

  deliveryOrder.textContent = "주문 완료";

  deliveryStatus.textContent = "주문 접수 중...";

  deliveryCost = currentDeliveryMenu.price;

  deliveryTime = 2;

  updateDeliveryMonitor();

  document.getElementById("deliveryLog").innerHTML =
    "음식 가격 +" +
    currentDeliveryMenu.price.toLocaleString() + "원";

  await deliveryWait(1000);

  // 增加配送费

  deliveryCost += currentDeliveryMenu.fee;

  updateDeliveryMonitor();

  document.getElementById("deliveryLog").innerHTML +=
    "<br>배달비 +" +
    currentDeliveryMenu.fee.toLocaleString() + "원";

  deliveryStatus.textContent = "음식 준비 중...";

  document.getElementById("deliveryHint").textContent =
    "식당에서 음식을 준비하고 있습니다.";

  // 餐厅准备食物

  for (let i = 0; i < 4; i++) {

    await deliveryWait(500);

    deliveryTime += 3;

    updateDeliveryMonitor();

  }

  // 外卖员开始配送

  setDeliveryStep(1);

  deliveryStatus.textContent = "배달 중...";

  document.getElementById("deliveryHint").textContent =
    "음식이 집으로 배달되고 있습니다.";

  deliveryRider.classList.add("rider-moving");

  // 配送过程中累计时间

  for (let i = 0; i < 6; i++) {

    await deliveryWait(1000);

    deliveryTime += (i < 4 ? 3 : 2);

    updateDeliveryMonitor();

  }

  // 配送到达

  deliveryStatus.textContent = "배달 도착!";

  await deliveryWait(800);

  deliveryMap.hidden = true;

  deliveryBag.hidden = false;

  deliveryBag.classList.add("delivery-pop");

  deliveryReceive.hidden = false;

  deliveryStatus.textContent = "음식이 도착했습니다!";

  document.getElementById("deliveryHint").textContent =
    "배달된 음식을 받아 주세요.";

  deliveryPhase = 2;
  deliveryBusy = false;

  back05c.disabled = false;

  setDeliveryStep(2);

});


// 收取外卖

function receiveDelivery() {

  if (deliveryPhase !== 2 || deliveryBusy) return;

  deliveryPhase = 3;

  deliveryBag.hidden = true;

  deliveryMeal.hidden = false;

  deliveryMeal.classList.add("delivery-pop");

  deliveryReceive.hidden = true;

  deliveryTime += 1;

  updateDeliveryMonitor();

  deliveryStatus.textContent = "완료!";

  document.getElementById("deliveryTitle").textContent =
    "한 끼 준비 완료!";

  document.getElementById("deliveryHint").textContent =
    "배달로 한 끼를 해결하는 데 필요한 비용과 시간입니다.";

  setDeliveryStep(3);

  next05c.disabled = false;

}


// 点击纸袋或者按钮都可以收取

deliveryReceive.addEventListener(
  "click", receiveDelivery
);

deliveryBag.addEventListener(
  "click", receiveDelivery
);


// 返回上一页

back05c.addEventListener("click", () => {

  if (deliveryBusy) return;

  scene05c.hidden = true;
  scene04.hidden = false;

});


// 关闭窗口

document.getElementById("close05c")
  .addEventListener("click", () => {

    if (deliveryBusy) return;

    scene05c.hidden = true;
    folder.hidden = false;

});


// 下一页

next05c.addEventListener("click", () => {

  console.log("Delivery cost:", deliveryCost);

  console.log("Delivery time:", deliveryTime);

});

// SCENE 05-D : RESTAURANT

const scene05d =
  document.getElementById("scene05d");

const restaurantMenus = {

  kimchi: {
    name: "김치볶음밥",
    image: "paocaichaofan.png",
    price: 8000
  },

  pasta: {
    name: "크림 파스타",
    image: "yimian 2.png",
    price: 12000
  },

  tonkatsu: {
    name: "돈까스",
    image: "zhupai.png",
    price: 11000
  }

};

let currentRestaurantMenu = restaurantMenus.kimchi;

let restaurantCost = 0;
let restaurantTime = 0;
let restaurantPhase = 0;
let restaurantBusy = false;

const restaurantOrder =
  document.getElementById("restaurantOrder");

const restaurantEat =
  document.getElementById("restaurantEat");

const restaurantPay =
  document.getElementById("restaurantPay");

const restaurantMeal =
  document.getElementById("restaurantMeal");

const restaurantSteam =
  document.getElementById("restaurantSteam");

const restaurantStatus =
  document.getElementById("restaurantStatus");

const next05d =
  document.getElementById("next05d");

const back05d =
  document.getElementById("back05d");


function restaurantWait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// 更新费用和时间

function updateRestaurantMonitor() {

  document.getElementById("restaurantCost").textContent =
    "₩ " + restaurantCost.toLocaleString();

  document.getElementById("restaurantTime").textContent =
    restaurantTime + "분";

}


// 更新进度条

function setRestaurantStep(step) {

  const steps = [
    document.getElementById("restaurantStep1"),
    document.getElementById("restaurantStep2"),
    document.getElementById("restaurantStep3")
  ];

  steps.forEach((item, index) => {

    item.classList.toggle("active", index === step);

    item.classList.toggle("completed", index < step);

  });

}


// 初始化餐厅页面

function resetRestaurant() {

  restaurantCost = 0;
  restaurantTime = 0;
  restaurantPhase = 0;
  restaurantBusy = false;

  document.getElementById("restaurantTitle").textContent =
    "식당에서 한 끼";

  document.getElementById("restaurantHint").textContent =
    "메뉴를 확인하고 주문해 주세요.";

  document.getElementById("restaurantMenu").textContent =
    "MENU : " + currentRestaurantMenu.name;

  document.getElementById("restaurantEstimate").textContent =
    "예상 가격 : " +
    estimatedPrice.toLocaleString() + "원";

  document.getElementById("restaurantFoodName").textContent =
    currentRestaurantMenu.name;

  document.getElementById("restaurantFoodPrice").textContent =
    currentRestaurantMenu.price.toLocaleString() + "원";

  document.getElementById("restaurantLog").innerHTML = "";

  restaurantMeal.src =
    "images/fit-" + currentRestaurantMenu.image;

  restaurantMeal.hidden = true;
  document.getElementById("restaurantBill").hidden = true;
  document.getElementById("restaurantTable").hidden = false;

  restaurantMeal.classList.remove(
    "restaurant-pop",
    "restaurant-eating"
  );

  restaurantSteam.hidden = true;

  restaurantOrder.disabled = false;
  restaurantOrder.textContent = "주문하기";

  restaurantEat.hidden = true;
  restaurantEat.disabled = false;

  restaurantPay.hidden = true;
  restaurantPay.disabled = false;

  restaurantStatus.textContent = "주문 대기 중";

  next05d.disabled = true;
  back05d.disabled = false;

  setRestaurantStep(0);
  updateRestaurantMonitor();

}


// 进入餐厅页面

document.querySelector('[data-method="restaurant"]')
  .addEventListener("click", () => {

    if (!restaurantMenus[selectedFood]) return;

    currentRestaurantMenu =
      restaurantMenus[selectedFood];

    resetRestaurant();

    scene04.hidden = true;
    scene05d.hidden = false;

});


// 01 点餐

restaurantOrder.addEventListener("click", async () => {

  if (restaurantPhase !== 0 || restaurantBusy) return;

  restaurantBusy = true;
  restaurantPhase = 1;

  restaurantOrder.disabled = true;
  back05d.disabled = true;

  restaurantOrder.textContent = "주문 완료";

  restaurantTime = 3;

  updateRestaurantMonitor();

  restaurantStatus.textContent = "음식 준비 중...";

  document.getElementById("restaurantHint").textContent =
    "음식이 준비될 때까지 기다려 주세요.";

  // 等待上菜

  for (let i = 0; i < 4; i++) {

    await restaurantWait(600);

    restaurantTime += 3;

    updateRestaurantMonitor();

  }

  // 食物弹出

  restaurantMeal.hidden = false;

  restaurantMeal.classList.add("restaurant-pop");

  restaurantSteam.hidden = false;

  restaurantStatus.textContent = "음식이 나왔습니다!";

  document.getElementById("restaurantHint").textContent =
    "맛있게 식사해 주세요.";

  restaurantEat.hidden = false;

  restaurantPhase = 2;
  restaurantBusy = false;

  back05d.disabled = false;

  setRestaurantStep(1);

});


// 02 用餐

restaurantEat.addEventListener("click", async () => {

  if (restaurantPhase !== 2 || restaurantBusy) return;

  restaurantBusy = true;

  restaurantEat.disabled = true;
  back05d.disabled = true;

  restaurantSteam.hidden = true;

  restaurantStatus.textContent = "식사 중...";

  restaurantMeal.classList.remove("restaurant-pop");

  restaurantMeal.classList.add("restaurant-eating");

  for (let i = 0; i < 4; i++) {

    await restaurantWait(600);

    restaurantTime += 5;

    updateRestaurantMonitor();

  }

  // 食物变成空盘子

  restaurantMeal.classList.remove("restaurant-eating");

  restaurantMeal.hidden = true;
  document.getElementById("restaurantTable").hidden = true;
  document.getElementById("billFood").textContent = currentRestaurantMenu.name;
  document.getElementById("billPrice").textContent = currentRestaurantMenu.price.toLocaleString()+"원";
  document.getElementById("billTotal").textContent = currentRestaurantMenu.price.toLocaleString()+"원";
  document.getElementById("restaurantBill").hidden = false;

  restaurantEat.hidden = true;

  restaurantPay.hidden = false;

  restaurantStatus.textContent = "식사 완료!";

  document.getElementById("restaurantHint").textContent =
    "식사를 마쳤습니다. 결제해 주세요.";

  restaurantPhase = 3;
  restaurantBusy = false;

  back05d.disabled = false;

  setRestaurantStep(2);

});


// 03 结账

restaurantPay.addEventListener("click", async () => {

  if (restaurantPhase !== 3 || restaurantBusy) return;

  restaurantBusy = true;

  restaurantPay.disabled = true;
  back05d.disabled = true;

  restaurantStatus.textContent = "결제 중...";

  await restaurantWait(800);

  restaurantCost = currentRestaurantMenu.price;

  restaurantTime += 2;

  updateRestaurantMonitor();

  document.getElementById("restaurantLog").innerHTML =
    "음식 가격 +" +
    restaurantCost.toLocaleString() + "원";

  restaurantPay.hidden = true;

  restaurantStatus.textContent = "결제 완료!";

  document.getElementById("restaurantTitle").textContent =
    "한 끼 완료!";

  document.getElementById("restaurantHint").textContent =
    "식당에서 한 끼를 해결하는 데 필요한 비용과 시간입니다.";

  restaurantPhase = 4;
  restaurantBusy = false;

  setRestaurantStep(3);

  next05d.disabled = false;
  back05d.disabled = false;

});


// 返回上一页

back05d.addEventListener("click", () => {

  if (restaurantBusy) return;

  scene05d.hidden = true;
  scene04.hidden = false;

});


// 关闭窗口

document.getElementById("close05d")
  .addEventListener("click", () => {

    if (restaurantBusy) return;

    scene05d.hidden = true;
    folder.hidden = false;

});


// 下一页

next05d.addEventListener("click", () => {

  console.log("Restaurant cost:", restaurantCost);

  console.log("Restaurant time:", restaurantTime);

});


// Final scenes
const $final = id => document.getElementById(id);
const scene05result = $final('scene05result'), scene06 = $final('scene06'), scene07 = $final('scene07');
const methodsFinal = [{key:'cooking',name:'직접 요리',image:'guo.png'},{key:'store',name:'편의점',image:'dian.png'},{key:'delivery',name:'배달',image:'waimaiyuan.png'},{key:'restaurant',name:'식당',image:'canzhuo.png'}];
const mealExperience = {}; let lastComparedMethod = ''; let printToken = 0;
const wonFinal = n => n.toLocaleString('ko-KR')+'원';
function referenceFinal(key){ const f=selectedFood; if(key==='cooking')return [cookingMenus[f].ingredients.reduce((a,b)=>a+b.price,0),cookingMenus[f].ingredients.length*2+25]; if(key==='store')return [storeMenus[f].price,8]; if(key==='delivery')return [deliveryMenus[f].price+deliveryMenus[f].fee,31]; return [restaurantMenus[f].price,37]; }
function recordFinal(key){return mealExperience[selectedFood]?.[key];}
function valuesFinal(key){return recordFinal(key)?.values || referenceFinal(key);}
function completeFinal(key,cost,time,scene){
 if(!mealExperience[selectedFood])mealExperience[selectedFood]={};
 mealExperience[selectedFood][key]={values:[cost,time],estimate:estimatedPrice}; lastComparedMethod=key;
 $final('resultMethod').textContent=foodData[selectedFood].name+' / '+methodsFinal.find(m=>m.key===key).name;
 $final('resultFood').src=key==='store'?'images/'+storeMenus[selectedFood].image:foodData[selectedFood].image; $final('resultCost').textContent=wonFinal(cost); $final('resultTime').textContent=time+'분'; scene.hidden=true;scene05result.hidden=false;
}
[[next05a,'cooking',()=>cookingCost,()=>cookingTime,scene05a],[next05b,'store',()=>storeCost,()=>storeTime,scene05b],[next05c,'delivery',()=>deliveryCost,()=>deliveryTime,scene05c],[next05d,'restaurant',()=>restaurantCost,()=>restaurantTime,scene05d]].forEach(([btn,key,cost,time,scene])=>{btn.textContent='결과 보기 →';btn.addEventListener('click',()=>completeFinal(key,cost(),time(),scene));});
function otherFinal(scene){scene.hidden=true;scene04.hidden=false;document.querySelectorAll('.method-card').forEach(c=>c.classList.remove('selected'));}
function closeFinal(scene){printToken++;scene.hidden=true;folder.hidden=false;}
$final('resultOther').onclick=()=>otherFinal(scene05result);$final('closeResult').onclick=()=>closeFinal(scene05result);
let reportMetric = 0;
function renderFinal(){
 const r=recordFinal(lastComparedMethod), method=methodsFinal.find(m=>m.key===lastComparedMethod);
 if(!r || !method) return;
 const [cost,time]=r.values, diff=cost-r.estimate;
 $final('comparisonMenu').textContent='MENU : '+foodData[selectedFood].name;
 $final('comparisonMethod').textContent='METHOD : '+method.name;
 $final('comparisonEstimate').textContent=wonFinal(r.estimate);
 $final('comparisonActual').textContent=wonFinal(cost);
 $final('comparisonDifference').textContent=(diff>0?'+':diff<0?'−':'')+wonFinal(Math.abs(diff));
 const vals=methodsFinal.map(m=>valuesFinal(m.key)), max=Math.max(...vals.map(v=>v[reportMetric]),1);
 $final('reportMoney').setAttribute('aria-pressed',String(reportMetric===0));
 $final('reportTime').setAttribute('aria-pressed',String(reportMetric===1));
 $final('comparisonCards').innerHTML=methodsFinal.map((m,i)=>{
   const v=vals[i][reportMetric], done=!!recordFinal(m.key);
   return `<div class="report-bar-row ${done?'is-experienced':''}"><span class="report-method">${m.name}${done?' ★':''}</span><div class="report-track"><i style="width:${v/max*100}%"></i></div><strong>${reportMetric===0?wonFinal(v):v+'분'}</strong></div>`;
 }).join('');
 const minCost=Math.min(...vals.map(v=>v[0])), minTime=Math.min(...vals.map(v=>v[1]));
 const cheapest=methodsFinal[vals.findIndex(v=>v[0]===minCost)], fastest=methodsFinal[vals.findIndex(v=>v[1]===minTime)];
 const moneyDiff=cost-minCost, timeDiff=time-minTime;
 const moneyText=moneyDiff>0?cheapest.name+'보다 '+wonFinal(moneyDiff)+' 더 지불했고':'가장 저렴한 방법을 선택했고';
 const timeText=timeDiff>0?fastest.name+'보다 '+timeDiff+'분 더 걸렸습니다.':'가장 빠르게 한 끼를 해결했습니다.';
 $final('comparisonInsight').innerHTML=`<b>${method.name}</b>는 ${moneyText}, ${timeText}<small>※ 비용과 시간은 조사 자료를 바탕으로 산정한 추정치입니다.</small>`;
}
$final('reportMoney').onclick=()=>{reportMetric=0;renderFinal();};
$final('reportTime').onclick=()=>{reportMetric=1;renderFinal();};
$final('resultCompare').onclick=()=>{scene05result.hidden=true;scene06.hidden=false;renderFinal();};$final('back06').onclick=()=>otherFinal(scene06);$final('close06').onclick=()=>closeFinal(scene06);
function receiptRows(items,format){return items.map(([n,v])=>`<div class="receipt-row"><span>${n}</span><span>${format(v)}</span></div>`).join('');}
function renderReceipt(){const key=lastComparedMethod,f=selectedFood,r=recordFinal(key),[cost,time]=r.values;let money,times;
 if(key==='cooking'){money=cookingMenus[f].ingredients.map(i=>[i.name,i.price]);times=[['재료 준비',cookingMenus[f].ingredients.length*2],['요리',20],['설거지',5]];}
 else if(key==='store'){money=[['상품 가격',cost]];times=[['상품 선택',2],['결제',1],['데우기',5]];}
 else if(key==='delivery'){money=[['음식 가격',deliveryMenus[f].price],['배달비',deliveryMenus[f].fee]];times=[['주문',2],['음식 준비',12],['배달',16],['수령',1]];}
 else {money=[['음식 가격',cost]];times=[['주문',3],['음식 대기',12],['식사',20],['결제',2]];}
 const diff=cost-r.estimate;const history=methodsFinal.filter(m=>recordFinal(m.key)).map(m=>{const [c,t]=valuesFinal(m.key);return [m.name,wonFinal(c)+' / '+t+'분'];});
 $final('receiptPaper').innerHTML=`<header><b>THE PRICE OF A MEAL</b><small>H I D D E N　R E C E I P T</small></header><hr>${receiptRows([['MENU',foodData[f].name],['METHOD',methodsFinal.find(m=>m.key===key).name]],v=>v)}<hr><b>01 / MONEY</b>${receiptRows(money,wonFinal)}<hr>${receiptRows([['예상 가격',r.estimate]],wonFinal)}${receiptRows([['가격 차이',(diff>0?'+':'')+wonFinal(diff)]],v=>v)}<div class="receipt-total">TOTAL <strong>₩${cost.toLocaleString()}</strong></div><hr><b>02 / TIME</b>${receiptRows(times,v=>v+'분')}<div class="receipt-total">TOTAL TIME <strong>${time}분</strong></div>${history.length>1?'<hr><b>03 / 체험 기록</b>'+receiptRows(history,v=>v):''}<hr><p>한 끼의 가격은<br>숫자만으로 설명할 수 있을까요?</p><div class="receipt-barcode"></div><small class="receipt-footer">MONEY + TIME + CHOICE</small>`;
}
$final('next06').onclick=()=>{++printToken;scene06.hidden=true;scene07.hidden=false;renderReceipt();const paper=$final('receiptPaper');paper.hidden=true;paper.className='';$final('receiptNav').hidden=true;const stage=$final('printStage');stage.hidden=false;stage.classList.remove('printer-running');const button=$final('print07');button.disabled=false;button.textContent='출력하기';};
$final('print07').onclick=()=>{const token=++printToken;const stage=$final('printStage'),button=$final('print07'),paper=$final('receiptPaper');button.disabled=true;button.textContent='출력 중...';stage.classList.add('printer-running');setTimeout(()=>{if(token!==printToken)return;stage.hidden=true;},1200);setTimeout(()=>{if(token!==printToken)return;paper.hidden=false;paper.className='receipt-pop';$final('receiptNav').hidden=false;},1320);};
$final('back07').onclick=()=>{printToken++;scene07.hidden=true;scene06.hidden=false;renderFinal();};$final('close07').onclick=()=>closeFinal(scene07);$final('restart07').onclick=()=>location.reload();
startButton.addEventListener('click',()=>{Object.keys(mealExperience).forEach(k=>delete mealExperience[k]);lastComparedMethod='';});
