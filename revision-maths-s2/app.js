const tabs = document.querySelectorAll("[data-tab]");
const panels = document.querySelectorAll("[data-panel]");
const progressItems = document.querySelectorAll("[data-progress-item]");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");

const coursePages = [109, 110, 111, 112, 113, 114, 115];
let pageIndex = 0;

const questions = [
  {
    text: "Quand faut-il commencer par une division euclidienne?",
    choices: [
      "Quand deg A ≥ deg B",
      "Quand le dénominateur contient x²",
      "Uniquement quand Δ < 0",
      "Jamais en fractions rationnelles"
    ],
    answer: 0,
    feedback: "Oui: on isole d'abord la partie entière Q(x), puis on décompose R(x)/B(x)."
  },
  {
    text: "Pour un pôle simple p, comment calcule-t-on le résidu α?",
    choices: [
      "α = [(x - p)F(x)] en x = p",
      "α = F(0)",
      "α = lim F(x) quand x tend vers 0",
      "α = Δ"
    ],
    answer: 0,
    feedback: "C'est le raccourci principal: on enlève le facteur du pôle puis on remplace."
  },
  {
    text: "Quelle forme correspond à un pôle double (x + 1)²?",
    choices: [
      "a/(x + 1) + b/(x + 1)²",
      "a/(x + 1) seulement",
      "(ax + b)/(x + 1)² seulement",
      "a(x + 1) + b"
    ],
    answer: 0,
    feedback: "Un facteur linéaire répété d'ordre 2 donne les deux puissances: 1 et 2."
  },
  {
    text: "Si Δ < 0 pour ax² + bx + c, que fait-on dans une décomposition réelle?",
    choices: [
      "On garde le facteur du second degré",
      "On le remplace par deux pôles réels",
      "On supprime ce facteur",
      "On fait uniquement F(0)"
    ],
    answer: 0,
    feedback: "Dans R, le second degré est irréductible: son élément simple a un numérateur de degré 1."
  },
  {
    text: "Quelle forme écrire pour 1/[(x - 2)(x² + x + 1)] si Δ du second degré est négatif?",
    choices: [
      "a/(x - 2) + (bx + c)/(x² + x + 1)",
      "a/(x - 2) + b/(x² + x + 1)",
      "a/(x - 2) + b/(x + 1)",
      "(ax² + bx + c)/(x² + x + 1)"
    ],
    answer: 0,
    feedback: "Le numérateur au-dessus du second degré doit être bx + c."
  },
  {
    text: "Dans les exemples du cours, pourquoi utilise-t-on souvent F(0)?",
    choices: [
      "Pour obtenir une équation simple sur les coefficients restants",
      "Parce que tous les pôles valent 0",
      "Pour calculer le discriminant",
      "Pour éviter de factoriser le dénominateur"
    ],
    answer: 0,
    feedback: "Une valeur particulière facile complète les équations obtenues par résidu et limite."
  },
  {
    text: "Quel est le quotient de la division de x³ + 2x + 1 par x² + 3x + 2?",
    choices: [
      "x - 3",
      "x + 3",
      "x² - 3",
      "9x + 7"
    ],
    answer: 0,
    feedback: "Le quotient est x - 3 et le reste est 9x + 7."
  },
  {
    text: "Quelle est la factorisation de x² - 1?",
    choices: [
      "(x - 1)(x + 1)",
      "(x - 1)²",
      "(x + 1)²",
      "Il ne se factorise pas dans R"
    ],
    answer: 0,
    feedback: "C'est l'identité remarquable a² - b² = (a - b)(a + b)."
  },
  {
    text: "Dans 1/[(x + 1)(x + 2)], quel est le coefficient devant 1/(x + 1)?",
    choices: [
      "1",
      "-1",
      "2",
      "-2"
    ],
    answer: 0,
    feedback: "a = [(x + 1)F(x)]x=-1 = 1/(-1 + 2) = 1."
  },
  {
    text: "Dans 6/[x(x - 1)(x + 2)], quel est le coefficient devant 1/x?",
    choices: [
      "-3",
      "2",
      "1",
      "3"
    ],
    answer: 0,
    feedback: "On enlève x puis on remplace x par 0: 6/[(-1)(2)] = -3."
  },
  {
    text: "Pour H(x) = (x³ + 3x² + 1)/(x² - 1), quelle est la partie entière?",
    choices: [
      "x + 3",
      "x - 3",
      "x² - 1",
      "x + 4"
    ],
    answer: 0,
    feedback: "La division donne H(x) = x + 3 + (x + 4)/(x² - 1)."
  },
  {
    text: "Quel discriminant pour x² + 3x + 2?",
    choices: [
      "1",
      "-1",
      "5",
      "-8"
    ],
    answer: 0,
    feedback: "Δ = 3² - 4×1×2 = 9 - 8 = 1, donc le polynôme se factorise."
  },
  {
    text: "Quel discriminant pour x² + 2x + 3?",
    choices: [
      "-8",
      "8",
      "-2",
      "4"
    ],
    answer: 0,
    feedback: "Δ = 2² - 4×1×3 = 4 - 12 = -8, donc facteur de seconde espèce."
  },
  {
    text: "Quelle forme écrire pour (2x - 1)/[x²(x - 3)]?",
    choices: [
      "a/(x - 3) + b/x + c/x²",
      "a/x + b/(x - 3) seulement",
      "(ax + b)/x² + c/(x - 3)",
      "a/(x² - 3x)"
    ],
    answer: 0,
    feedback: "Le facteur x² est un pôle double: il faut les termes 1/x et 1/x²."
  },
  {
    text: "Pour (x + 1)/[(x - 2)(2x² + x + 1)], quel est le coefficient devant 1/(x - 2)?",
    choices: [
      "3/11",
      "-3/11",
      "6/11",
      "-4/11"
    ],
    answer: 0,
    feedback: "a = [(x - 2)G(x)]x=2 = 3/(8 + 2 + 1) = 3/11."
  },
  {
    text: "Dans une forme (ax + b)/(x² + 2x + 3), pourquoi le numérateur n'est-il pas constant?",
    choices: [
      "Parce que le dénominateur est de degré 2",
      "Parce que le dénominateur vaut 0",
      "Parce que le numérateur initial est toujours de degré 2",
      "Parce que Δ est positif"
    ],
    answer: 0,
    feedback: "Pour un facteur irréductible de degré 2, le numérateur associé est de degré strictement inférieur: degré 1 max."
  },
  {
    text: "Quelle affirmation est vraie si Δ < 0 pour un polynôme du second degré réel?",
    choices: [
      "Il n'a pas de racines réelles",
      "Il a deux racines réelles distinctes",
      "Il a une racine réelle double",
      "Il vaut toujours 0"
    ],
    answer: 0,
    feedback: "Δ < 0 signifie pas de racines réelles, donc pas de factorisation en deux facteurs linéaires réels."
  },
  {
    text: "Après une division A = BQ + R, quelle condition doit vérifier R?",
    choices: [
      "deg R < deg B",
      "deg R > deg B",
      "R doit être nul",
      "R doit être constant"
    ],
    answer: 0,
    feedback: "C'est la condition de fin de la division euclidienne: le reste a un degré strictement plus petit."
  },
  {
    text: "Quelle est la première chose à faire avec (x² + 3x + 2) au dénominateur?",
    choices: [
      "Tester le discriminant et factoriser si possible",
      "Écrire directement (ax + b)/(x² + 3x + 2)",
      "Faire F(0)",
      "Calculer une limite"
    ],
    answer: 0,
    feedback: "Ici Δ = 1, donc x² + 3x + 2 = (x + 1)(x + 2): ce sont deux pôles simples."
  }
];

let currentQuestion = 0;
const answers = new Array(questions.length).fill(null);

function updateProgress() {
  const checked = document.querySelectorAll("[data-progress-item].checked").length;
  const total = progressItems.length;
  const percent = total === 0 ? 0 : Math.round((checked / total) * 100);
  progressText.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;

    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    panels.forEach((panel) => panel.classList.toggle("active", panel.id === target));
  });
});

document.querySelectorAll(".mini-check").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest("[data-progress-item]");
    card.classList.toggle("checked");
    button.textContent = card.classList.contains("checked") ? "Vu" : "Marquer vu";
    updateProgress();
  });
});

document.querySelectorAll(".reveal").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = document.querySelector(`#${button.dataset.answer}`);
    const card = button.closest("[data-progress-item]");
    answer.classList.toggle("visible");
    card.classList.add("checked");
    button.textContent = answer.classList.contains("visible") ? "Masquer" : "Voir la méthode";
    updateProgress();
  });
});

function renderPage() {
  const image = document.querySelector("#courseImage");
  const label = document.querySelector("#pageLabel");
  const page = coursePages[pageIndex];
  image.src = `assets/course-pages/page-${page}.png`;
  image.alt = `Page ${page} du cours de mathématiques S2`;
  label.textContent = `Cours page ${page}`;
}

document.querySelector("#prevPage").addEventListener("click", () => {
  pageIndex = (pageIndex - 1 + coursePages.length) % coursePages.length;
  renderPage();
});

document.querySelector("#nextPage").addEventListener("click", () => {
  pageIndex = (pageIndex + 1) % coursePages.length;
  renderPage();
});

function renderQuiz() {
  const question = questions[currentQuestion];
  document.querySelector("#questionCounter").textContent = `Question ${currentQuestion + 1}/${questions.length}`;
  document.querySelector("#scoreText").textContent = `Score ${answers.filter((value, index) => value === questions[index].answer).length}`;
  document.querySelector("#questionText").textContent = question.text;
  document.querySelector("#feedback").textContent = answers[currentQuestion] === null ? "" : question.feedback;

  const choices = document.querySelector("#choices");
  choices.innerHTML = "";

  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.textContent = choice;

    if (answers[currentQuestion] !== null) {
      if (index === question.answer) button.classList.add("correct");
      if (index === answers[currentQuestion] && index !== question.answer) button.classList.add("wrong");
    }

    button.addEventListener("click", () => {
      answers[currentQuestion] = index;
      renderQuiz();
    });

    choices.appendChild(button);
  });
}

document.querySelector("#prevQuestion").addEventListener("click", () => {
  currentQuestion = (currentQuestion - 1 + questions.length) % questions.length;
  renderQuiz();
});

document.querySelector("#nextQuestion").addEventListener("click", () => {
  currentQuestion = (currentQuestion + 1) % questions.length;
  renderQuiz();
});

document.querySelector("#resetQuiz").addEventListener("click", () => {
  answers.fill(null);
  currentQuestion = 0;
  renderQuiz();
});

document.querySelector("#resetPractice").addEventListener("click", () => {
  document.querySelectorAll(".answer.visible").forEach((answer) => answer.classList.remove("visible"));
  document.querySelectorAll(".exercise-card.checked").forEach((card) => card.classList.remove("checked"));
  document.querySelectorAll(".reveal").forEach((button) => {
    button.textContent = "Voir la méthode";
  });
  updateProgress();
});

renderPage();
renderQuiz();
updateProgress();
