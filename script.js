let currentSlideIndex = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;


function updateSlideDisplay() {
	slides.forEach((slide, index) => {
		if (index === currentSlideIndex) {
			slide.classList.remove("hidden");
			slide.classList.add("active", "slide-enter");
		} else {
			slide.classList.add("hidden");
			slide.classList.remove("active", "slide-enter");
		}
	});

	// Initialize quiz when reaching slide 8
	if (currentSlideIndex === 8) {
		setTimeout(() => {
			displayQuestion();
		}, 100);
	}

	// Atualizar contador
	document.getElementById("currentSlide").textContent = currentSlideIndex + 1;
	document.getElementById("totalSlides").textContent = totalSlides;

	// Atualizar barra de progresso
	const progress = ((currentSlideIndex + 1) / totalSlides) * 100;
	document.getElementById("progressBar").style.width = `${progress}%`;

	// Atualizar botões
	const prevBtn = document.getElementById("prevBtn");
	const nextBtn = document.getElementById("nextBtn");

	prevBtn.disabled = currentSlideIndex === 0;
	nextBtn.disabled = currentSlideIndex === totalSlides - 1;

	if (currentSlideIndex === 0) {
		prevBtn.classList.add("opacity-50", "cursor-not-allowed");
	} else {
		prevBtn.classList.remove("opacity-50", "cursor-not-allowed");
	}

	if (currentSlideIndex === totalSlides - 1) {
		nextBtn.classList.add("opacity-50", "cursor-not-allowed");
	} else {
		nextBtn.classList.remove("opacity-50", "cursor-not-allowed");
	}
}

function changeSlide(direction) {
	const newIndex = currentSlideIndex + direction;

	if (newIndex >= 0 && newIndex < totalSlides) {
		currentSlideIndex = newIndex;
		updateSlideDisplay();
	}
}

// Navegação por teclado
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
		e.preventDefault();
		changeSlide(-1);
	} else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
		e.preventDefault();
		changeSlide(1);
	}
});

// Navegação por swipe (mobile)
let startX = 0;
let startY = 0;

document.addEventListener("touchstart", (e) => {
	startX = e.touches[0].clientX;
	startY = e.touches[0].clientY;
});

document.addEventListener("touchend", (e) => {
	if (!startX || !startY) return;

	const endX = e.changedTouches[0].clientX;
	const endY = e.changedTouches[0].clientY;

	const diffX = startX - endX;
	const diffY = startY - endY;

	if (Math.abs(diffX) > Math.abs(diffY)) {
		if (Math.abs(diffX) > 50) {
			if (diffX > 0) {
				changeSlide(1); // Swipe left - próximo slide
			} else {
				changeSlide(-1); // Swipe right - slide anterior
			}
		}
	}

	startX = 0;
	startY = 0;
});

// Quiz Data
const quizQuestions = [
	{
		question:
			"Qual é a principal diferença entre arrays indexados e associativos em PHP?",
		options: [
			"Arrays indexados usam números, associativos usam strings como chaves",
			"Arrays indexados são mais rápidos que associativos",
			"Arrays associativos não podem conter números",
			"Não há diferença, são sinônimos",
			"Arrays indexados só podem ter 10 elementos",
		],
		correct: 0,
		explanation:
			"Arrays indexados usam índices numéricos automáticos (0, 1, 2...), enquanto arrays associativos usam chaves nomeadas (strings) definidas pelo programador.",
	},
	{
		question:
			"Como você acessa o terceiro elemento de um array indexado chamado $frutas?",
		options: [
			"$frutas[3]",
			"$frutas[2]",
			"$frutas(2)",
			"frutas[2]",
			"$frutas->2",
		],
		correct: 1,
		explanation:
			"Arrays em PHP começam no índice 0, então o terceiro elemento está na posição 2: $frutas[2].",
	},
	{
		question: "Qual função retorna o número de elementos em um array?",
		options: ["length()", "size()", "count()", "elements()", "total()"],
		correct: 2,
		explanation:
			"A função count() retorna o número de elementos em um array PHP.",
	},
	{
		question: "Como você cria um array associativo em PHP?",
		options: [
			"$array = [1, 2, 3];",
			"$array = ['nome' => 'João', 'idade' => 25];",
			"$array = (nome: 'João', idade: 25);",
			"$array = {nome: 'João', idade: 25};",
			"$array = array(1 => 'João', 2 => 25);",
		],
		correct: 1,
		explanation:
			"Arrays associativos usam a sintaxe ['chave' => 'valor'] para definir pares chave-valor.",
	},
	{
		question: "Qual é a melhor forma de percorrer um array associativo?",
		options: [
			"for loop",
			"while loop",
			"foreach loop",
			"do-while loop",
			"switch statement",
		],
		correct: 2,
		explanation:
			"O foreach é a forma mais elegante e segura de percorrer arrays em PHP, especialmente associativos.",
	},
	{
		question: "Como você adiciona um elemento ao final de um array?",
		options: [
			"$array.push('elemento');",
			"$array[] = 'elemento';",
			"$array->add('elemento');",
			"$array += 'elemento';",
			"add($array, 'elemento');",
		],
		correct: 1,
		explanation:
			"A sintaxe $array[] = 'elemento' adiciona um novo elemento ao final do array.",
	},
	{
		question: "Qual função verifica se um valor existe em um array?",
		options: [
			"array_exists()",
			"in_array()",
			"array_search()",
			"isset()",
			"array_find()",
		],
		correct: 1,
		explanation:
			"A função in_array() verifica se um valor específico existe no array.",
	},
	{
		question: "Como você acessa um elemento em um array multidimensional?",
		options: [
			"$array[0,1]",
			"$array[0][1]",
			"$array(0)(1)",
			"$array->0->1",
			"$array.0.1",
		],
		correct: 1,
		explanation:
			"Arrays multidimensionais usam múltiplos colchetes: $array[índice1][índice2].",
	},
	{
		question: "Qual função remove um elemento de um array?",
		options: ["delete()", "remove()", "unset()", "array_delete()", "clear()"],
		correct: 2,
		explanation: "A função unset() remove um elemento específico do array.",
	},
	{
		question: "Como você combina dois arrays em PHP?",
		options: [
			"$array1 + $array2",
			"array_merge($array1, $array2)",
			"$array1.concat($array2)",
			"merge($array1, $array2)",
			"$array1 & $array2",
		],
		correct: 1,
		explanation:
			"A função array_merge() combina dois ou mais arrays em um único array.",
	},
];

// Quiz State
let currentQuestionIndex = 0;
let userAnswers = [];
let quizScore = 0;

function displayQuestion() {
	const question = quizQuestions[currentQuestionIndex];
	const container = document.getElementById("questionContainer");

	container.innerHTML = `
          <div class="bg-white/50 rounded-2xl p-8 border border-gray-200/50">
              <div class="mb-6">
                  <h4 class="text-xl font-semibold text-gray-800 mb-4">
                      ${currentQuestionIndex + 1}. ${question.question}
                  </h4>
              </div>
              
              <div class="space-y-3">
                  ${question.options
										.map(
											(option, index) => `
                      <label class="flex items-center p-4 bg-white/60 hover:bg-pastel-blue/30 rounded-xl cursor-pointer transition-all duration-300 border border-transparent hover:border-accent-blue/30">
                          <input type="radio" name="question${currentQuestionIndex}" value="${index}" class="mr-4 w-4 h-4 text-accent-blue">
                          <span class="text-gray-700">${String.fromCharCode(
														65 + index,
													)}. ${option}</span>
                      </label>
                  `,
										)
										.join("")}
              </div>
          </div>
      `;

	// Update question counter
	document.getElementById("questionCounter").textContent = `Questão ${
		currentQuestionIndex + 1
	} de ${quizQuestions.length}`;

	// Update progress
	const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
	document.getElementById("quizProgress").style.width = `${progress}%`;

	// Update navigation buttons
	const prevBtn = document.getElementById("quizPrevBtn");
	const nextBtn = document.getElementById("quizNextBtn");

	prevBtn.disabled = currentQuestionIndex === 0;
	nextBtn.disabled = false;

	if (currentQuestionIndex === quizQuestions.length - 1) {
		nextBtn.textContent = "Finalizar Quiz";
		nextBtn.onclick = finishQuiz;
	} else {
		nextBtn.textContent = "Próxima →";
		nextBtn.onclick = nextQuestion;
	}

	// Restore previous answer if exists
	if (userAnswers[currentQuestionIndex] !== undefined) {
		const radio = container.querySelector(
			`input[value="${userAnswers[currentQuestionIndex]}"]`,
		);
		if (radio) radio.checked = true;
	}
}

function nextQuestion() {
	// Save current answer
	const selectedAnswer = document.querySelector(
		`input[name="question${currentQuestionIndex}"]:checked`,
	);
	if (selectedAnswer) {
		userAnswers[currentQuestionIndex] = parseInt(selectedAnswer.value);
	}

	if (currentQuestionIndex < quizQuestions.length - 1) {
		currentQuestionIndex++;
		displayQuestion();
	}
}

function previousQuestion() {
	if (currentQuestionIndex > 0) {
		currentQuestionIndex--;
		displayQuestion();
	}
}

function finishQuiz() {
	// Save last answer
	const selectedAnswer = document.querySelector(
		`input[name="question${currentQuestionIndex}"]:checked`,
	);
	if (selectedAnswer) {
		userAnswers[currentQuestionIndex] = parseInt(selectedAnswer.value, 10);
	}

	// Calculate score
	quizScore = 0;
	for (let i = 0; i < quizQuestions.length; i++) {
		if (userAnswers[i] === quizQuestions[i].correct) {
			quizScore++;
		}
	}

	// Show results
	showQuizResults();
}

function showQuizResults() {
	document.getElementById("quizContainer").classList.add("hidden");
	document.getElementById("quizResults").classList.remove("hidden");

	const percentage = (quizScore / quizQuestions.length) * 100;
	const wrongAnswers = quizQuestions.length - quizScore;

	// Update result display
	document.getElementById("finalScore").textContent =
		`${quizScore}/${quizQuestions.length}`;
	document.getElementById("correctAnswers").textContent = quizScore;
	document.getElementById("wrongAnswers").textContent = wrongAnswers;

	// Update result message based on performance
	const resultTitle = document.getElementById("resultTitle");
	const resultMessage = document.getElementById("resultMessage");
	const resultIcon = document.getElementById("resultIcon");
	const resultEmoji = document.getElementById("resultEmoji");

	if (percentage >= 90) {
		resultTitle.textContent = "Excelente!";
		resultMessage.textContent =
			"Você domina completamente os conceitos de Arrays em PHP!";
		resultIcon.className =
			"w-20 h-20 bg-gradient-to-br from-accent-green to-accent-blue rounded-2xl mx-auto mb-6 flex items-center justify-center";
		resultEmoji.textContent = "🏆";
	} else if (percentage >= 70) {
		resultTitle.textContent = "Muito Bom!";
		resultMessage.textContent =
			"Você tem um bom entendimento dos arrays. Continue praticando!";
		resultIcon.className =
			"w-20 h-20 bg-gradient-to-br from-accent-blue to-accent-purple rounded-2xl mx-auto mb-6 flex items-center justify-center";
		resultEmoji.textContent = "🎉";
	} else if (percentage >= 50) {
		resultTitle.textContent = "Bom Trabalho!";
		resultMessage.textContent =
			"Você está no caminho certo. Revise os conceitos e tente novamente!";
		resultIcon.className =
			"w-20 h-20 bg-gradient-to-br from-accent-yellow to-accent-orange rounded-2xl mx-auto mb-6 flex items-center justify-center";
		resultEmoji.textContent = "👍";
	} else {
		resultTitle.textContent = "Continue Estudando!";
		resultMessage.textContent =
			"Revise o material e pratique mais. Você consegue!";
		resultIcon.className =
			"w-20 h-20 bg-gradient-to-br from-accent-orange to-accent-pink rounded-2xl mx-auto mb-6 flex items-center justify-center";
		resultEmoji.textContent = "📚";
	}
}

function restartQuiz() {
	currentQuestionIndex = 0;
	userAnswers = [];
	quizScore = 0;

	document.getElementById("quizContainer").classList.remove("hidden");
	document.getElementById("quizResults").classList.add("hidden");
	document.getElementById("quizScore").textContent = "0/10";

	displayQuestion();
}

// Initialize quiz when slide 8 is reached
function initializeQuiz() {
	if (currentSlideIndex === 8) {
		displayQuestion();
	}
}

// Inicializar
updateSlideDisplay();

// Adicionar efeitos hover aos cards interativos
document.querySelectorAll(".interactive-card").forEach((card) => {
	card.addEventListener("mouseenter", () => {
		card.style.transform = "translateY(-4px)";
		card.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.1)";
	});

	card.addEventListener("mouseleave", () => {
		card.style.transform = "translateY(0)";
		card.style.boxShadow = "none";
	});
});
