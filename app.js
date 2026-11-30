const EMOTIONS = {
  sad: { name: "슬픔", color: "#38BDF8" },
  love: { name: "사랑·헌신", color: "#F43F5E" },
  longing: { name: "그리움", color: "#A855F7" },
  hate: { name: "원망·미움", color: "#EF4444" },
  peace: { name: "평온·달관", color: "#10B981" },
  joy: { name: "기쁨·환희", color: "#F59E0B" },
  anger: { name: "분노", color: "#DC2626" },
  fear: { name: "공포·불안", color: "#64748B" }
};

const LEXICON = {
  sad: ['슬프', '눈물', '설움', '이별', '울다', '죽어도', '서름', '통곡'],
  love: ['사랑', '님', '그대', '가슴', '붉은', '순결', '피'],
  longing: ['그리움', '못잊어', '홀로', '생각', '기다림', '고향', '아득히'],
  hate: ['역겨', '가실 때', '서럽', '얄미운', '원망', '증오'],
  peace: ['고이', '사뿐히', '그냥', '고요', '자연', '달관', '청산'],
  joy: ['기쁨', '환희', '봄', '꽃', '빛', '찬란한', '즐거운'],
  anger: ['분노', '칼', '피', '불', '분하다', '저항', '부르짖'],
  fear: ['두렵', '어둠', '춥다', '떨다', '밤', '그늘', '공포']
};

const POEMS = [
  {
    id: "sanghwa",
    title: "빼앗긴 들에도 봄은 오는가",
    poet: "이상화",
    year: "1926",
    text: "지금은 남의 땅 - 빼앗긴 들에도 봄은 오는가?\n나는 온몸에 햇살을 받고\n푸른 하늘 푸른들이 맞닿은 곳으로\n가르마 같은 논길을 따라 꿈속을 가듯 걸어만 간다.",
    interp: "국권 상실의 비극적 현실 속에서도 국토에 대한 애정과 광복에 대한 소망을 노래한 시입니다."
  },
  {
    id: "simhun",
    title: "그날이 오면",
    poet: "심훈",
    year: "1930",
    text: "그날이 오면 그날이 오면은\n삼각산이 일어나 더덩실 춤이라도 추고\n한강 물이 뒤집혀 용트림칠 그날이\n이 목숨이 끊기기 전에 오기만 할진댄",
    interp: "조국 광복의 날에 대한 간절한 염원과 격정적인 저항 의지를 담은 시입니다."
  },
  {
    id: "leejanghee",
    title: "봄은 고양이로다",
    poet: "이장희",
    year: "1924",
    text: "꽃가루와 같이 부드러운 고양이의 털에\n봄의 향기가 묵어 있도다\n금방울과 같이 고요한 고양이의 눈에\n미친 봄의 불길이 흐르도다",
    interp: "고양이의 감각적 이미지에 봄의 정취를 투영하여 섬세하게 표현한 작품입니다."
  },
  {
    id: "byeon",
    title: "논개",
    poet: "변영로",
    year: "1923",
    text: "거룩한 분노는\n종교보다도 깊고\n불붙는 열정은\n사랑보다도 강하다\n아 강낭콩 꽃보다도 더 푸른 그 물결 위에\n양귀비 꽃보다도 더 붉은 그 마음 흘러라",
    interp: "논개의 숭고한 애국심과 희생 정신을 강렬한 어조로 노래했습니다."
  },
  {
    id: "leesang",
    title: "거울",
    poet: "이상",
    year: "1934",
    text: "거울속에는소리가없소\n저렇게까지조용한세상은참없을것이오\n거울속에도내게귀가있소\n내말을못알아듣는딱한귀가두개나있소",
    interp: "거울을 매개로 한 현대인의 자아 분열과 고독감을 다루었습니다."
  },
  {
    id: "sanyuhwa",
    title: "산유화",
    poet: "김소월",
    year: "1924",
    text: "산에는 꽃 피네\n꽃이 피네\n갈 봄 여름 없이\n꽃이 피네\n산에\n산에\n피는 꽃은\n저만치 혼자서 피어 있네",
    interp: "존재의 고독과 자연의 순리를 절제된 언어로 표현한 대표 서정시입니다."
  },
  {
    id: "jahwasang",
    title: "자화상",
    poet: "윤동주",
    year: "1939",
    text: "산모퉁이를 돌아 논가를 외딴 우물을 홀로 찾아가선 가만히 들여다봅니다.\n우물 속에는 달이 밝고 구름이 흐르고 하늘이 펼치고 파파란 바람이 불고 가을이 있습니다.",
    interp: "우물 속에 비친 자신의 모습을 통해 부끄러움과 자아 화해를 고찰한 시입니다."
  }
];

let currentPoem = POEMS[0];
let radarChart = null;
let flowChart = null;

document.addEventListener("DOMContentLoaded", () => {
  initSelect();
  analyzeAndRender(currentPoem);
  document.getElementById("btn-analyze").addEventListener("click", handleCustomInput);
});

function initSelect() {
  const selectEl = document.getElementById("poem-select");
  selectEl.innerHTML = POEMS.map(
    p => `<option value="${p.id}">${p.title} (${p.poet})</option>`
  ).join('');

  selectEl.addEventListener("change", (e) => {
    const poem = POEMS.find(p => p.id === e.target.value);
    if (poem) {
      currentPoem = poem;
      analyzeAndRender(poem);
    }
  });
}

function analyzeText(text) {
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  const counts = { sad: 0, love: 0, longing: 0, hate: 0, peace: 0, joy: 0, anger: 0, fear: 0 };
  const lineFlow = [];

  lines.forEach(line => {
    const lineCount = { sad: 0, love: 0, longing: 0, hate: 0, peace: 0, joy: 0, anger: 0, fear: 0 };
    Object.keys(LEXICON).forEach(emo => {
      LEXICON[emo].forEach(word => {
        if (line.includes(word)) {
          lineCount[emo]++;
          counts[emo]++;
        }
      });
    });
    lineFlow.push(lineCount);
  });

  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  const ratios = {};
  Object.keys(counts).forEach(k => {
    ratios[k] = Math.round((counts[k] / total) * 100);
  });

  const dominant = Object.keys(ratios).reduce((a, b) => (ratios[a] > ratios[b] ? a : b));
  return { counts, ratios, dominant, lineFlow };
}

function analyzeAndRender(poem) {
  const res = analyzeText(poem.text);

  document.getElementById("poem-title").innerText = poem.title;
  document.getElementById("poem-meta").innerText = `${poem.poet} · ${poem.year}년`;
  document.getElementById("poem-body").innerText = poem.text;
  document.getElementById("poem-interp").innerText = poem.interp;

  const dom = EMOTIONS[res.dominant];
  document.getElementById("dominant-emotion").innerHTML =
    `주요 정서: <span style="color:${dom.color}">${dom.name} (${res.ratios[res.dominant]}%)</span>`;

  document.getElementById("emotion-ratios").innerHTML = Object.keys(EMOTIONS)
    .map(k => `<div>${EMOTIONS[k].name}: ${res.ratios[k]}%</div>`)
    .join('');

  renderCharts(res);
  renderRecommendations(poem);
}

function renderCharts(res) {
  const labels = Object.keys(EMOTIONS).map(k => EMOTIONS[k].name);
  const dataVals = Object.keys(EMOTIONS).map(k => res.ratios[k]);

  if (radarChart) radarChart.destroy();
  radarChart = new Chart(document.getElementById("radarChart"), {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        label: '정서 비율 (%)',
        data: dataVals,
        backgroundColor: 'rgba(56, 189, 248, 0.2)',
        borderColor: '#38BDF8'
      }]
    },
    options: {
      scales: {
        r: {
          grid: { color: '#334155' },
          ticks: { display: false }
        }
      },
      plugins: { legend: { display: false } }
    }
  });

  if (flowChart) flowChart.destroy();
  flowChart = new Chart(document.getElementById("flowChart"), {
    type: 'bar',
    data: {
      labels: res.lineFlow.map((_, i) => `${i + 1}행`),
      datasets: [{
        label: '감정 키워드 수',
        data: res.lineFlow.map(l => Object.values(l).reduce((a, b) => a + b, 0)),
        backgroundColor: '#F43F5E'
      }]
    },
    options: {
      scales: {
        x: { grid: { color: '#334155' } },
        y: { grid: { color: '#334155' }, ticks: { stepSize: 1 } }
      },
      plugins: { legend: { display: false } }
    }
  });
}

function renderRecommendations(current) {
  const recs = POEMS.filter(p => p.id !== current.id).slice(0, 3);
  document.getElementById("recommendations").innerHTML = recs
    .map(r => `
      <div class="rec-item" onclick="selectPoemById('${r.id}')">
        <strong>${r.title}</strong>
        <div>${r.poet}</div>
      </div>
    `)
    .join('');
}

function selectPoemById(id) {
  const poem = POEMS.find(p => p.id === id);
  if (poem) {
    currentPoem = poem;
    document.getElementById("poem-select").value = id;
    analyzeAndRender(poem);
  }
}

function handleCustomInput() {
  const title = document.getElementById("custom-title").value || "사용자 분석 시";
  const text = document.getElementById("custom-text").value;

  if (!text.trim()) {
    alert("시 본문을 입력해 주세요.");
    return;
  }

  const customPoem = {
    id: "custom",
    title,
    poet: "직접 입력",
    year: "2026",
    text,
    interp: "직접 입력하신 시의 감정 분석 결과입니다."
  };

  analyzeAndRender(customPoem);
}
