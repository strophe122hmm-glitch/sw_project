// script.js - 고민 요정의 정원 (Garden of the Worry Fairy)

// Default/Seed Data
const DEFAULT_WORRIES = [
    { id: "seed-1", text: "요즘 공부가 잘 안 돼요. 내가 가고 있는 이 길이 정말 맞는 걸까요?", likes: 12, timestamp: Date.now() - 86400000 * 3 },
    { id: "seed-2", text: "사소한 일에도 자꾸 예민해져서 소중한 주변 사람들에게 상처를 주는 것 같아 괴로워요.", likes: 8, timestamp: Date.now() - 86400000 * 2 },
    { id: "seed-3", text: "열심히 준비해 온 시험에서 만족스럽지 못한 결과를 얻었습니다. 다시 도전할 용기가 안 나네요.", likes: 21, timestamp: Date.now() - 86400000 },
    { id: "seed-4", text: "친구들과 저 자신을 자꾸 비교하게 돼요. 다들 저만치 앞서 나가는 것 같은데 나만 제자리인 느낌이에요.", likes: 15, timestamp: Date.now() - 43200000 },
    { id: "seed-5", text: "아무런 이유 없이 무기력하고 우울해지는 날이 많아졌습니다. 다시 활기를 찾을 수 있을까요?", likes: 9, timestamp: Date.now() - 3600000 * 5 },
    { id: "seed-6", text: "인간관계가 너무 피곤하고 덧없게 느껴집니다. 진정으로 마음을 나눌 수 있는 친구를 사귈 수 있을까요?", likes: 14, timestamp: Date.now() - 3600000 }
];

const DEFAULT_COMFORTS = [
    "많이 힘들었죠? 그동안 견뎌내느라 정말 고생 많았어요.",
    "잠시 멈춰 서서 숨을 골라도 괜찮아요. 당신의 속도대로 걸어가세요.",
    "비가 내린 뒤에 땅이 굳고 맑은 하늘이 오듯, 당신의 삶에도 곧 따뜻한 해가 뜰 거예요.",
    "스스로를 너무 다그치지 마세요. 당신은 이미 충분히 빛나는 존재입니다.",
    "오늘의 실패가 당신의 미래를 결정하지 않아요. 다시 일어설 힘이 당신 안에 있습니다.",
    "당신이 겪는 모든 과정은 더 큰 열매를 맺기 위한 밑거름이 될 거예요.",
    "누군가는 늘 당신의 편에서 응원하고 있다는 것을 잊지 마세요.",
    "어두운 밤이 지나면 반드시 눈부신 아침이 찾아온답니다.",
    "가끔은 흘러가는 대로 마음을 놓아주어도 괜찮아요. 잘 해결될 거예요.",
    "당신의 존재만으로도 누군가에게는 큰 위안과 행복입니다."
];

// Verified Quotes Database (Categorized into 9 types)
// Verified Quotes Database (Categorized into 9 types with Fairy Comments)
const FAMOUS_QUOTES = {
    academic: [
        {
            quote: "배우기만 하고 생각하지 않으면 얻는 것이 없고, 생각만 하고 배우지 않으면 위태롭다. - 공자 (논어 위정편)",
            advice: "지금의 공부가 어렵게 느껴진다면, 잠시 머리를 식히며 배운 것을 나만의 생각으로 소화하는 시간을 가져봐요."
        },
        {
            quote: "교육의 비결은 학생들을 존중하는 데 있다. - 랄프 왈도 에머슨 (교육론)",
            advice: "당신은 배움의 과정에 있고, 그 자체로 존중받아 마땅한 사람이에요. 너무 조급해하지 말아요."
        },
        {
            quote: "질문을 멈추지 않는 것이 가장 중요하다. 호기심은 그 자체만으로 존재 이유가 있다. - 알베르트 아인슈타인 (1955년 라이프지 기고문)",
            advice: "모르는 것을 부끄러워하지 마세요. 질문을 던지고 호기심을 갖는 그 마음이 이미 멋진 성장의 시작이에요."
        }
    ],
    career: [
        {
            quote: "위대한 일을 해내는 유일한 방법은 당신이 하는 일을 사랑하는 것이다. - 스티브 잡스 (2005년 스탠퍼드 졸업식 축사)",
            advice: "남들의 시선이나 기준보다, 당신의 마음이 진정으로 향하는 곳이 어디인지 귀를 기울여보세요."
        },
        {
            quote: "미래는 자신의 꿈이 가진 아름다움을 믿는 사람들의 것이다. - 엘리너 루스벨트",
            advice: "당신이 그리는 미래의 꿈은 아주 소중하답니다. 그 아름다운 가능성을 스스로 먼저 믿어주세요."
        },
        {
            quote: "성공이란 자기 자신을 좋아하고, 자신이 하는 일을 좋아하며, 그 일을 하는 방식을 좋아하는 것이다. - 마야 안젤루",
            advice: "거창한 성공이 아니어도 괜찮아요. 나를 아끼고 내 방식을 사랑하는 것부터 차근차근 시작해 봐요."
        }
    ],
    family: [
        {
            quote: "모든 행복한 가정은 서로 닮았고, 불행한 가정은 제각각의 이유로 불행하다. - 레프 톨스토이 (안나 카레니나 첫 문장)",
            advice: "가장 가까운 사이이기에 갈등의 모양도 다양할 수밖에 없어요. 마음의 상처를 너무 깊이 담아두지 마세요."
        },
        {
            quote: "가족은 자연이 만든 걸작 중 하나이다. - 조지 산타야나 (생각의 이정표)",
            advice: "가까워서 더 아프고 부딪히는 법이에요. 요정의 정원 온기가 당신과 가족에게 닿기를 바랄게요."
        },
        {
            quote: "가정은 도덕성의 학교이자 문명의 출발점이다. - 요한 하인리히 페스탈로치",
            advice: "집이라는 울타리 안에서 겪는 아픔이 있다면, 그 아픔을 딛고 당신은 더 단단하고 지혜로운 사람이 될 거예요."
        }
    ],
    friendship: [
        {
            quote: "진정한 친구는 세상 모두가 나를 버릴 때 나를 찾아오는 사람이다. - 월터 윈첼",
            advice: "많은 친구보다 나를 진심으로 믿어주는 한 사람이 중요해요. 그런 소중한 인연이 곁에 찾아올 거예요."
        },
        {
            quote: "우정은 두 몸에 깃든 하나의 영혼이다. - 아리스토텔레스",
            advice: "마음을 나눈다는 건 서로의 영혼을 나누는 일이라 가끔은 부딪히기도 해요. 진심은 통할 거예요."
        },
        {
            quote: "친구를 얻는 유일한 방법은 스스로가 먼저 친구가 되는 것이다. - 랄프 왈도 에머슨",
            advice: "타인의 온기를 기다리기 전에, 당신의 따뜻한 손길을 먼저 내밀어 보는 건 어떨까요?"
        }
    ],
    love: [
        {
            quote: "더 많이 사랑하는 것 외에 다른 사랑의 치료법은 없다. - 헨리 데이비드 소로",
            advice: "사랑으로 인한 상처는 오직 더 깊고 성숙한 사랑으로만 치유될 수 있어요. 다시 따뜻해질 거예요."
        },
        {
            quote: "사랑받고 싶다면 사랑하라, 그리고 사랑스럽게 행동하라. - 벤자민 프랭클린 (가난한 리처드의 달력)",
            advice: "당신은 충분히 사랑받을 자격이 있는 사람이에요. 마음을 열고 사랑을 나눠보세요."
        },
        {
            quote: "이별의 아픔 속에서만 사랑의 깊이를 깨닫게 된다. - 조지 엘리엇",
            advice: "지금의 아픔은 그만큼 당신이 진심을 다해 사랑했음을 증명해요. 당신의 아픈 마음에 위로를 보냅니다."
        }
    ],
    self_esteem: [
        {
            quote: "어제의 나와 비교할 뿐, 다른 사람과 나를 비교하지 마라. - 조던 피슨 (12가지 인생의 법칙 Rule 4)",
            advice: "타인의 빛나는 겉모습에 주눅 들지 마세요. 당신은 어제보다 조금씩 자라나고 있답니다."
        },
        {
            quote: "당신의 동의 없이는 아무도 당신에게 열등감을 느끼게 할 수 없다. - 엘리너 루스벨트",
            advice: "남들의 시선이나 평가보다, 당신 자신을 존중하고 사랑해 주는 태도가 가장 중요해요."
        },
        {
            quote: "자기 자신을 사랑하는 것이야말로 평생의 로맨스가 시작되는 길이다. - 오스카 와일드 (이상적인 남편)",
            advice: "세상에서 가장 먼저, 그리고 끝까지 돌봐야 할 소중한 연인은 바로 당신 자신이라는 걸 기억하세요."
        }
    ],
    depression: [
        {
            quote: "겨울이 오면 봄도 머지않으리. - 퍼시 비시 셸리 (서풍에 부치는 노래)",
            advice: "지금 느끼는 무기력과 슬픔의 터널도 반드시 끝이 나고, 따뜻하고 맑은 봄날이 당신을 찾아올 거예요."
        },
        {
            quote: "우리는 유한한 실망을 받아들여야 하지만, 무한한 희망을 잃어서는 안 된다. - 마틴 루터 킹 주니어",
            advice: "오늘의 일시적인 좌절이 당신의 삶 전체를 대변할 수 없어요. 당신 마음 안의 작은 희망의 불씨를 지켜주세요."
        },
        {
            quote: "슬픔의 유일한 치료법은 행동이다. - 조지 헨리 루이스",
            advice: "아주 작은 일이라도 시작하는 것이 무기력을 극복하는 첫걸음이다. 방 안의 창문을 열거나 가볍게 산책하는 일부터 시작해 봐요."
        }
    ],
    anxiety: [
        {
            quote: "걱정은 내일의 고통을 없애주는 것이 아니라, 오늘의 힘을 앗아갈 뿐이다. - 코리 텐 붐",
            advice: "아직 일어나지 않은 일에 대한 불안으로 오늘 하루를 잃어버리지 마세요. 현재의 한 걸음에 집중해 봐요."
        },
        {
            quote: "인생에서 두려워해야 할 것은 아무것도 없다. 이해해야 할 뿐이다. - 마리 퀴리",
            advice: "막연한 두려움은 대상을 잘 모를 때 생겨요. 두려운 마음을 가만히 마주해 보면 생각보다 별것 아닐 수 있어요."
        },
        {
            quote: "우리가 두려워해야 할 유일한 것은 두려움 그 자체다. - 프랭클린 D. 루스벨트 (제32대 대통령 취임사)",
            advice: "두려움이라는 감정이 당신을 지배하지 않도록, 스스로 마음에 쉼표를 찍어주세요. 괜찮을 거예요."
        }
    ],
    general: [
        {
            quote: "인생은 우리가 만드는 것이다. 언제나 그랬고, 앞으로도 그럴 것이다. - 그랜마 모지스",
            advice: "어떤 상황 속에서도 당신에게는 당신의 하루를 아름답게 채워나갈 힘이 있답니다."
        },
        {
            quote: "삶이 있는 한 희망은 있다. - 키케로",
            advice: "살아 숨 쉬는 매 순간이 새로운 기회이자 희망의 증거예요. 당신의 삶을 응원합니다."
        },
        {
            quote: "하루의 가치를 그날 거둔 수확물이 아니라 당신이 심은 씨앗으로 판단하라. - 로버트 루이스 스티븐슨",
            advice: "당장 결실이 보이지 않더라도 오늘 당신이 보낸 정성은 언젠가 아름다운 꽃으로 피어날 거예요."
        },
        {
            quote: "인생의 가장 큰 영광은 결코 넘어지지 않는 데 있는 것이 아니라, 넘어질 때마다 일어나는 데 있다. - 넬슨 만델라",
            advice: "넘어지는 것은 부끄러운 일이 아니에요. 다시 털고 일어나는 당신의 발걸음은 이전보다 더 단단해질 거예요."
        }
    ]
};

// Keywords dictionary for matching
const KEYWORDS_MAP = {
    academic: ["공부", "시험", "성적", "학교", "과제", "학점", "대학", "수업", "공부기", "시험기", "성적이", "시험이"],
    career: ["진로", "취업", "직장", "회사", "미래", "꿈", "면접", "성공", "실패", "목표", "합격", "불합격", "이직", "일자리"],
    family: ["가족", "부모", "엄마", "아빠", "가정", "동생", "형", "누나", "언니", "오빠", "어머니", "아버지"],
    friendship: ["친구", "우정", "싸움", "오해", "배신", "소외", "소원", "왕따", "뒷담", "동창", "동료"],
    love: ["사랑", "연애", "남자친구", "여자친구", "남친", "여친", "이별", "짝사랑", "고백", "헤어", "실연"],
    self_esteem: ["나", "자신", "자존감", "비교", "열등감", "자책", "자격", "부족", "외모", "스스로"],
    depression: ["우울", "무기력", "슬픔", "눈물", "상처", "지쳐", "힘들어", "괴로워", "지친", "슬퍼", "힘드", "포기"],
    anxiety: ["불안", "걱정", "두려움", "스트레스", "초조", "압박", "긴장", "겁", "어떡하", "불안하"]
};

// App State
let worries = [];
let comforts = [];
let activeTreeWorries = []; // Worries currently mapped to 6 ornaments
let selectedWorryIndex = -1; // Currently viewed worry in detail modal

// DOM Elements
const bgStars = document.getElementById("bg-stars");

// Screens
const screenWelcome = document.getElementById("screen-welcome");
const screenFairyComfort1 = document.getElementById("screen-fairy-comfort-1");
const screenGarden = document.getElementById("screen-garden");
const screenFairyComfort2 = document.getElementById("screen-fairy-comfort-2");
const screenEnding = document.getElementById("screen-ending");

// Modals & Overlays
const modalWorryInput = document.getElementById("modal-worry-input");
const modalWorryDetail = document.getElementById("modal-worry-detail");
const modalComfortInput = document.getElementById("modal-comfort-input");

// Buttons & Inputs
const btnEnter = document.getElementById("btn-enter");
const inputWorry = document.getElementById("input-worry");
const charCount = document.getElementById("char-count");
const btnSubmitWorry = document.getElementById("btn-submit-worry");

const comfortText1 = document.getElementById("comfort-text-1");
const fairyAdvice1 = document.getElementById("fairy-advice-1");
const btnGoToGarden = document.getElementById("btn-go-to-garden");

const btnExitGarden = document.getElementById("btn-exit-garden");
const btnCloseDetail = document.getElementById("btn-close-detail");
const btnLikeWorry = document.getElementById("btn-like-worry");
const detailWorryText = document.getElementById("detail-worry-text");
const detailLikeCount = document.getElementById("detail-like-count");

const inputComfort = document.getElementById("input-comfort");
const charCountComfort = document.getElementById("char-count-comfort");
const btnCloseComfortInput = document.getElementById("btn-close-comfort-input");
const btnSkipComfort = document.getElementById("btn-skip-comfort");
const btnSubmitComfort = document.getElementById("btn-submit-comfort");

const comfortText2 = document.getElementById("comfort-text-2");
const farewellBubble = document.getElementById("farewell-bubble");
const btnAnotherComfort = document.getElementById("btn-another-comfort");
const btnEndProgram = document.getElementById("btn-end-program");
const btnRestart = document.getElementById("btn-restart");

// Hearts container for animations
const heartsContainer = document.getElementById("hearts-container");

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    initStars();
    loadData();
    setupEventListeners();
    
    // Smooth auto-popup of worry input after welcome screen loads (800ms delay)
    setTimeout(() => {
        if (screenWelcome.classList.contains("active")) {
            openWorryInputModal();
        }
    }, 800);
});

// Create Starry Background
function initStars() {
    bgStars.innerHTML = "";
    const starCount = 80;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("div");
        star.classList.add("star");
        
        // Random positioning, sizes, and delays
        const size = Math.random() * 2 + 1; // 1px to 3px
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        const delay = Math.random() * 5;
        const duration = Math.random() * 3 + 2; // 2s to 5s
        star.style.animation = `twinkle ${duration}s infinite ease-in-out`;
        star.style.animationDelay = `${delay}s`;
        
        bgStars.appendChild(star);
    }
}

// Load data from LocalStorage or initialize with Seed Data
function loadData() {
    const storedWorries = localStorage.getItem("gomin_garden_worries");
    const storedComforts = localStorage.getItem("gomin_garden_comforts");
    
    if (storedWorries) {
        worries = JSON.parse(storedWorries);
    } else {
        worries = [...DEFAULT_WORRIES];
        localStorage.setItem("gomin_garden_worries", JSON.stringify(worries));
    }
    
    if (storedComforts) {
        comforts = JSON.parse(storedComforts);
    } else {
        comforts = [...DEFAULT_COMFORTS];
        localStorage.setItem("gomin_garden_comforts", JSON.stringify(comforts));
    }
}

// Screen Transition Helper
function transitionScreen(fromScreen, toScreen) {
    fromScreen.classList.remove("active");
    setTimeout(() => {
        fromScreen.classList.add("hidden");
        toScreen.classList.remove("hidden");
        // Trigger reflow for transition
        void toScreen.offsetWidth;
        toScreen.classList.add("active");
    }, 500);
}

// Setup Event Handlers
function setupEventListeners() {
    // 1. Welcome Screen
    btnEnter.addEventListener("click", openWorryInputModal);
    
    // Worry text input character limit counter
    inputWorry.addEventListener("input", () => {
        charCount.textContent = inputWorry.value.length;
    });
    
    // Pressing Enter in textarea submits worry (Shift+Enter adds newline)
    inputWorry.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleWorrySubmit();
        }
    });
    
    btnSubmitWorry.addEventListener("click", handleWorrySubmit);
    
    // 2. Fairy Comfort Screen 1
    btnGoToGarden.addEventListener("click", () => {
        transitionScreen(screenFairyComfort1, screenGarden);
        setupGardenTree();
    });
    
    // 3. Garden Screen
    // Attach click events to the 6 ornaments
    for (let i = 1; i <= 6; i++) {
        const ornament = document.getElementById(`ornament-${i}`);
        ornament.addEventListener("click", () => {
            const index = parseInt(ornament.getAttribute("data-index"));
            openWorryDetail(index);
        });
    }
    
    // Detail Modal Close
    btnCloseDetail.addEventListener("click", closeWorryDetail);
    modalWorryDetail.addEventListener("click", (e) => {
        if (e.target === modalWorryDetail) {
            closeWorryDetail();
        }
    });
    
    // Empathy Like Button
    btnLikeWorry.addEventListener("click", handleWorryLike);
    
    // Exit Garden
    btnExitGarden.addEventListener("click", () => {
        openComfortInputModal();
    });
    
    // 4. Comfort Input Modal
    inputComfort.addEventListener("input", () => {
        charCountComfort.textContent = inputComfort.value.length;
    });
    
    btnCloseComfortInput.addEventListener("click", skipComfortInput);
    btnSkipComfort.addEventListener("click", skipComfortInput);
    btnSubmitComfort.addEventListener("click", handleComfortSubmit);
    
    // 5. Fairy Comfort Screen 2 (Farewell)
    btnAnotherComfort.addEventListener("click", showRandomComfortFarewell);
    farewellBubble.addEventListener("click", showRandomComfortFarewell);
    
    btnEndProgram.addEventListener("click", () => {
        transitionScreen(screenFairyComfort2, screenEnding);
    });
    
    // 6. Ending Screen
    btnRestart.addEventListener("click", restartGardenProgram);
}

// Open Worry Input Modal
function openWorryInputModal() {
    modalWorryInput.classList.remove("hidden");
}

// Worry Analysis Logic (Keyword matching point system)
function analyzeWorryType(text) {
    const scores = {
        academic: 0,
        career: 0,
        family: 0,
        friendship: 0,
        love: 0,
        self_esteem: 0,
        depression: 0,
        anxiety: 0
    };
    
    const textLower = text.toLowerCase();
    
    // Check key phrases inclusion
    for (const [category, words] of Object.entries(KEYWORDS_MAP)) {
        for (const word of words) {
            if (textLower.includes(word)) {
                scores[category] += 1;
            }
        }
    }
    
    // Find category with maximum score
    let bestCategory = "general";
    let maxScore = 0;
    
    for (const [category, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            bestCategory = category;
        }
    }
    
    return bestCategory;
}

// Worry Submission Logic
function handleWorrySubmit() {
    const text = inputWorry.value.trim();
    if (!text) {
        alert("고민을 적어주세요. 사소한 고민도 좋습니다.");
        return;
    }
    
    // Create new worry object
    const newWorry = {
        id: `worry-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        text: text,
        likes: 0,
        timestamp: Date.now()
    };
    
    // Add to state and LocalStorage
    worries.unshift(newWorry); // Add to the front
    localStorage.setItem("gomin_garden_worries", JSON.stringify(worries));
    
    // Reset textarea
    inputWorry.value = "";
    charCount.textContent = "0";
    modalWorryInput.classList.add("hidden");
    
    // Proceed to Fairy Comfort Screen 1
    displayFairyComfort1(text);
}

// Display Fairy Comfort Screen 1
function displayFairyComfort1(worryText) {
    // Analyze user's worry and select matching quote
    const category = analyzeWorryType(worryText);
    const quoteList = FAMOUS_QUOTES[category] || FAMOUS_QUOTES["general"];
    
    const selectedItem = quoteList[Math.floor(Math.random() * quoteList.length)];
    comfortText1.textContent = selectedItem.quote;
    fairyAdvice1.textContent = selectedItem.advice;
    
    transitionScreen(screenWelcome, screenFairyComfort1);
}

// Get random comfort text
function getRandomComfort() {
    if (comforts.length === 0) return "당신의 고민이 정원의 나무에 가닿았습니다.";
    const randomIndex = Math.floor(Math.random() * comforts.length);
    return comforts[randomIndex];
}


// Setup Garden Tree (Renders 6 random worries on ornaments)
function setupGardenTree() {
    activeTreeWorries = [];
    
    // Get copy of worries list
    let worriesPool = [...worries];
    
    // Select 6 random worries
    for (let i = 0; i < 6; i++) {
        const slot = document.getElementById(`ornament-${i + 1}`);
        
        if (worriesPool.length > 0) {
            // Pick random worry, remove from pool
            const randomIndex = Math.floor(Math.random() * worriesPool.length);
            const selectedWorry = worriesPool.splice(randomIndex, 1)[0];
            activeTreeWorries.push(selectedWorry);
            
            // Show ornament
            slot.classList.remove("empty");
            slot.style.display = "flex";
        } else {
            // If no worries left to fill, mark slot as empty/blank
            activeTreeWorries.push(null);
            slot.classList.add("empty");
            slot.style.display = "none";
        }
    }
}

// Open Worry Detail
function openWorryDetail(index) {
    const selectedWorry = activeTreeWorries[index];
    if (!selectedWorry) return;
    
    selectedWorryIndex = index;
    detailWorryText.textContent = selectedWorry.text;
    detailLikeCount.textContent = selectedWorry.likes;
    
    // Reset like button style (just in case)
    btnLikeWorry.classList.remove("liked");
    btnLikeWorry.innerHTML = `<i class="fa-solid fa-heart"></i> 공감하기 (<span id="detail-like-count">${selectedWorry.likes}</span>)`;
    
    modalWorryDetail.classList.remove("hidden");
}

// Close Worry Detail
function closeWorryDetail() {
    modalWorryDetail.classList.add("hidden");
    selectedWorryIndex = -1;
    
    // 9. Go back to ornament space and start again (refreshes random worries)
    setupGardenTree();
}

// Handle Empathy / Like Click
function handleWorryLike(e) {
    if (selectedWorryIndex === -1) return;
    
    const selectedWorry = activeTreeWorries[selectedWorryIndex];
    if (!selectedWorry) return;
    
    // Increment likes
    selectedWorry.likes += 1;
    detailLikeCount.textContent = selectedWorry.likes;
    
    // Find the original worry object in primary worries list and update there as well
    const originalWorry = worries.find(w => w.id === selectedWorry.id);
    if (originalWorry) {
        originalWorry.likes = selectedWorry.likes;
        localStorage.setItem("gomin_garden_worries", JSON.stringify(worries));
    }
    
    // Animate Empathy Button
    btnLikeWorry.innerHTML = `<i class="fa-solid fa-heart"></i> 공감 완료! (<span id="detail-like-count">${selectedWorry.likes}</span>)`;
    
    // Trigger floating heart effects
    createFloatingHearts(e.clientX, e.clientY);
}

// Empathy Particle Effects
function createFloatingHearts(clickX, clickY) {
    const heartColors = ["#f78fb3", "#ff4757", "#ff6b81", "#ff7f50"];
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const heart = document.createElement("div");
        heart.classList.add("floating-heart");
        heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
        
        // Random color
        heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
        
        // Initial Position at the click or slightly offsets
        const offsetLeft = clickX + (Math.random() * 60 - 30);
        const offsetTop = clickY + (Math.random() * 40 - 20);
        
        heart.style.left = `${offsetLeft}px`;
        heart.style.top = `${offsetTop}px`;
        
        // Speed scaling and sideways drift
        const duration = Math.random() * 0.6 + 0.8; // 0.8s to 1.4s
        const drift = Math.random() * 80 - 40; // horizontal drift px
        
        heart.style.animationDuration = `${duration}s`;
        heart.style.setProperty("--drift-x", `${drift}px`);
        
        // Inject custom keyframes for drift dynamic styles
        const customAnimationName = `heart-float-${Date.now()}-${i}`;
        const keyframes = `
            @keyframes ${customAnimationName} {
                0% {
                    transform: translateY(0) scale(0.5) rotate(0deg);
                    opacity: 1;
                }
                40% {
                    transform: translateY(-40px) scale(1.3) rotate(${Math.random() * 30 - 15}deg);
                }
                100% {
                    transform: translateY(-160px) translate(${drift}px) scale(0.8) rotate(${Math.random() * 60 - 30}deg);
                    opacity: 0;
                }
            }
        `;
        
        const styleSheet = document.createElement("style");
        styleSheet.textContent = keyframes;
        document.head.appendChild(styleSheet);
        
        heart.style.animationName = customAnimationName;
        
        heartsContainer.appendChild(heart);
        
        // Remove after animation finishes
        setTimeout(() => {
            heart.remove();
            styleSheet.remove();
        }, duration * 1000);
    }
}

// Open Exit Comfort Input Modal
function openComfortInputModal() {
    modalComfortInput.classList.remove("hidden");
    inputComfort.focus();
}

// Skip Comfort Input
function skipComfortInput() {
    modalComfortInput.classList.add("hidden");
    inputComfort.value = "";
    charCountComfort.textContent = "0";
    
    // Proceed directly to Farewell Screen
    displayFairyComfort2();
}

// Submit Comfort Word Logic
function handleComfortSubmit() {
    const text = inputComfort.value.trim();
    if (!text) {
        alert("위로의 한마디를 적어주시거나 건너뛰기(X)를 눌러주세요.");
        return;
    }
    
    // Add to comforts list
    comforts.push(text);
    localStorage.setItem("gomin_garden_comforts", JSON.stringify(comforts));
    
    // Reset modal inputs
    inputComfort.value = "";
    charCountComfort.textContent = "0";
    modalComfortInput.classList.add("hidden");
    
    // Proceed to Farewell Screen
    displayFairyComfort2();
}

// Display Fairy Farewell Screen
function displayFairyComfort2() {
    showRandomComfortFarewell();
    transitionScreen(screenGarden, screenFairyComfort2);
}

// Display Random Comfort in Farewell Speech Bubble (interactive)
function showRandomComfortFarewell() {
    // Add subtle text swap fade animation
    comfortText2.style.opacity = 0;
    
    setTimeout(() => {
        const randomComfort = getRandomComfort();
        comfortText2.textContent = randomComfort;
        comfortText2.style.opacity = 1;
        
        // Trigger a tiny pulse animation on the bubble itself
        farewellBubble.style.transform = "scale(1.02)";
        setTimeout(() => {
            farewellBubble.style.transform = "scale(1)";
        }, 150);
    }, 150);
}

// Reset and restart the garden program
function restartGardenProgram() {
    // Clean up variables/text inputs
    inputWorry.value = "";
    charCount.textContent = "0";
    inputComfort.value = "";
    charCountComfort.textContent = "0";
    selectedWorryIndex = -1;
    
    // Move back to screenWelcome
    transitionScreen(screenEnding, screenWelcome);
    
    // Trigger auto-popup again after 800ms
    setTimeout(() => {
        if (screenWelcome.classList.contains("active")) {
            openWorryInputModal();
        }
    }, 800);
}
