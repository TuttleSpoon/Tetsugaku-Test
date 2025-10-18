const questions = [
  {
    question: "Q1. あなたの思考はどこから出発しますか？",
    choices: [
      { text: "世界に問いを立て、対話しながら考える", scores: { "ソクラテス・プラトン": 15 } },
      { text: "疑うことから始める。何も信じないところから", scores: { "デカルト": 10, "ギリシア懐疑派": 15 } },
      { text: "感覚的な経験から始まる", scores: { "ヒューム": 15, "ベルクソン": 10, "アリストテレス": 10, "サルトル": 10, "ニーチェ": 5, "ハイデガー": 10 } },
      { text: "根本原理を前提に論理的に構築していく", scores: { "ライプニッツ": 15, "ヘーゲル": 10, "カント": 10, "スピノザ": 10, "アクィナス": 10 } },
      { text: "言葉を分析し理解すること", scores: { "ヴィトゲンシュタイン": 20 } }
    ]
  },
  {
    question: "Q2. あなたにとって「真理」とは？",
    choices: [
      { text: "理性によって普遍的に到達できるもの", scores: { "カント": 10, "ソクラテス・プラトン": 10, "アリストテレス": 10, "デカルト": 10, "スピノザ": 10, "ライプニッツ": 10, "アクィナス": 10 } },
      { text: "変化し続けるプロセス", scores: { "ヘーゲル": 10, "ベルクソン": 5 } },
      { text: "主観的な立場から構築されるもの", scores: { "サルトル": 10, "ハイデガー": 10 } },
      { text: "真理など存在し得ない（知り得ない）", scores: { "ヴィトゲンシュタイン": 10, "ギリシア懐疑派": 15, "ヒューム": 15, "ニーチェ": 10 } }
    ]
  },
  {
    question: "Q3. 自由についてどう考えますか？",
    choices: [
      { text: "人は本質的に自由である", scores: { "サルトル": 10, "ニーチェ": 10, "ベルクソン": 10 } },
      { text: "社会や制度の中に自由がある", scores: { "カント": 10, "ヘーゲル": 10 } },
      { text: "自由など幻想ではないかと思う", scores: { "ヴィトゲンシュタイン": 10, "スピノザ": 10 } }
    ]
  },
  {
    question: "Q4. 時間の感覚に一番近いのは？",
    choices: [
      { text: "過去→現在→未来という直線的なもの", scores: { "ライプニッツ": 15, "カント": 5 } },
      { text: "永遠に続いていくもの", scores: { "ソクラテス・プラトン": 5, "ニーチェ": 10 } },
      { text: "常に進歩していくもの", scores: { "ヘーゲル": 15 } },
      { text: "常に移ろい変化し続ける流れ", scores: { "ベルクソン": 15, "ヒューム": 10 } },
      { text: "実は「今」しかない", scores: { "サルトル": 10, "デカルト": 10 } }
    ]
  },
  {
    question: "Q5. あなたの価値観に最も近いのは？",
    choices: [
      { text: "知恵を追い求めることに価値がある", scores: { "ソクラテス・プラトン": 10, "アリストテレス": 5 } },
      { text: "個として力強く生きること", scores: { "ニーチェ": 20 } },
      { text: "自分自身で選択し、責任を負うこと", scores: { "サルトル": 10, "ハイデガー": 10 } },
      { text: "疑いを持ちつつ、柔らかく構えること", scores: { "ギリシア懐疑派": 20, "ヒューム": 10 } }
    ]
  },
  {
    question: "Q6. 言葉についてどう思う？",
    choices: [
      { text: "真理を表すための道具である", scores: { "カント": 10, "スピノザ": 10, "ライプニッツ": 10, "アリストテレス": 10, "ハイデガー": 10 } },
      { text: "世界を形づくる構造そのもの", scores: { "ヴィトゲンシュタイン": 20 } },
      { text: "不完全で、誤解と曖昧さに満ちている", scores: { "ギリシア懐疑派": 10, "ベルクソン": 5 } }
    ]
  },
  {
    question: "Q7. どういう世界観がしっくりくる？",
    choices: [
      { text: "理性と秩序で構築された世界", scores: { "カント": 10, "デカルト": 15, "ソクラテス・プラトン": 10, "アリストテレス": 10, "ライプニッツ": 10, "スピノザ": 10 } },
      { text: "意志や力が根底で働く世界", scores: { "ニーチェ": 15, "ヘーゲル": 10, "ベルクソン": 10 } },
      { text: "神が創造した世界", scores: { "アクィナス": 30 } },
      { text: "そもそも世界には確かな意味がない", scores: { "ギリシア懐疑派": 20, "ヴィトゲンシュタイン": 10, "ヒューム": 10, "サルトル": 10, "ハイデガー": 10 } }
    ]
  },
  {
    question: "Q8. 信頼しているのは？",
    choices: [
      { text: "理性", scores: { "デカルト": 10, "カント": 10, "ソクラテス・プラトン": 10, "スピノザ": 10, "ライプニッツ": 10, "ヘーゲル": 5, "アクィナス": 10 } },
      { text: "経験", scores: { "サルトル": 5, "ヒューム": 10, "ベルクソン": 10, "ハイデガー": 10 } }
    ]
  },
  {
    question: "Q9. 得意なのは？",
    choices: [
      { text: "自己の掘り下げ", scores: { "デカルト": 15, "ニーチェ": 10, "サルトル": 10, "ベルクソン": 10 } },
      { text: "世界の探究", scores: { "アリストテレス": 5, "ライプニッツ": 10, "ヘーゲル": 10, "ハイデガー": 20 } }
    ]
  },
  {
    question: "Q10. 重要なのは？",
    choices: [
      { text: "普遍的法則", scores: { "カント": 10, "ソクラテス・プラトン": 10, "スピノザ": 10, "ライプニッツ": 10, "アクィナス": 10, "デカルト": 10, "ヘーゲル": 10 } },
      { text: "個別具体的事象", scores: { "サルトル": 5, "ギリシア懐疑派": 10, "ベルクソン": 5, "ヒューム": 10 } }
    ]
  },
  {
    question: "Q11. 人間の本質は？（三つまで選択可）",
    choices: [
      { text: "理性", scores: { "ソクラテス・プラトン": 10, "デカルト": 10, "カント": 10, "ライプニッツ": 5, "アクィナス": 10, "スピノザ": 10, "アリストテレス": 10 } },
      { text: "感情", scores: { "ニーチェ": 5, "ヒューム": 10 } },
      { text: "道徳性", scores: { "カント": 5, "アクィナス": 10, "アリストテレス": 10 } },
      { text: "創造性", scores: { "ベルクソン": 10, "サルトル": 10, "ニーチェ": 5 } },
      { text: "社会", scores: { "ヘーゲル": 10, "アリストテレス": 5 } }
    ],
    multiple: true
  },
  {
    question: "Q12. 興味や関心があるのは？（五つまで選択可）",
    choices: [
      { text: "存在とは何か", scores: { "スピノザ": 5, "ハイデガー": 20, "ベルクソン": 5 } },
      { text: "人間の認識の仕組み", scores: { "デカルト": 10, "カント": 5, "ヒューム": 10, "ヴィトゲンシュタイン": 10 } },
      { text: "どう生きるべきか", scores: { "ソクラテス・プラトン": 10, "アリストテレス": 10, "ニーチェ": 10, "サルトル": 10, "スピノザ": 10, "アクィナス": 10, "カント": 5 } },
      { text: "社会・政治・歴史", scores: { "ソクラテス・プラトン": 10, "アリストテレス": 10, "ヘーゲル": 10, "ギリシア懐疑派": 10, "ベルクソン": 5 } },
      { text: "言語や論理", scores: { "アリストテレス": 5, "ヴィトゲンシュタイン": 20, "ライプニッツ": 5, "スピノザ": 5 } }
    ],
    multiple: true
  }
];
let currentQuestion = 0;
let scores = {}; // 各哲学者の累計スコア

const questionText = document.getElementById("questionText");
const choicesContainer = document.getElementById("choicesContainer");
const nextBtn = document.getElementById("nextBtn");

function showQuestion() {
  const q = questions[currentQuestion];
  questionText.textContent = q.question;
  choicesContainer.innerHTML = "";

  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice.text;
    btn.addEventListener("click", () => selectChoice(choice.scores));
    choicesContainer.appendChild(btn);
  });
}

function selectChoice(choiceScores) {
  for (const philosopher in choiceScores) {
    if (!scores[philosopher]) scores[philosopher] = 0;
    scores[philosopher] += choiceScores[philosopher];
  }
  nextBtn.click();
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    localStorage.setItem("quizScores", JSON.stringify(scores));
    window.location.href = "result.html"; // 結果ページに遷移
  }
});

// 最初の質問を表示
showQuestion();