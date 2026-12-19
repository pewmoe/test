// ==========================================
// 1. GLOBAL STATE & ENGINE INITIALIZATION
// ==========================================
let activeBank = []; 
let reviewMode = false;

// Persist active subject across reloads, default to 'ortho'
let currentSubjectKey = localStorage.getItem("lastSubjectKey") || 'ortho';

// Dynamic mistake tracking per subject
let wrongQuestions = []; 

// Streak Engine Setup
let currentStreak = localStorage.getItem("currentStreak") ? parseInt(localStorage.getItem("currentStreak"), 10) : 0;
let bestStreak = localStorage.getItem("bestStreak") ? parseInt(localStorage.getItem("bestStreak"), 10) : 0;

// Dynamic Score Counters
let correctCount = 0;
let wrongCount = 0;

let scoreboardTimer = null;

// ==========================================
// 2. FLAVOR TEXT & MESSAGES
// ==========================================
const correctMessages = [
    "🔥 Untouchable! Keep it going!",
    "⚡ Absolute genius mode activated!",
    "👑 His Eternal Majesty approves!",
    "🔮 HECK YEAH BUDDY.",
    "🎯 On target! Don't drop it now!",
    "🦷 Beautiful. Absolutely beautiful.",
    "🏆 The examiner nods with respect.",
    "⚡ Orthodontic knowledge detected.",
    "📚 You actually studied. Weird.",
    "🔥 The streak grows stronger.",
    "😎 Certified academic weapon.",
    "🎯 Direct hit.",
    "🦷 That molar is now perfectly aligned with reality.",
    "👑 His Eternal Majesty briefly stood up and nodded.",
    "🏰 Kingdom of Correctness grants you temporary citizenship... temporary being the key word here 😑",
    "🔥 You have unlocked: “Competent Student” status.",
    "🔥 keep up the awesome work !",
    "I dont like giving complements.",
     "🌟 Spot on! Your hard work is paying off!",
    "🦷 Nailed it! Future patients are in great hands.",
    "💛 Amazing job! Keep that momentum going!",
    "👑 His Eternal Majesty beams with pride!",
    "📚 Look at you mastering this material!",
    "✨ Clean, confident, and completely correct!",
    "🎯 Bullseye! You really know your stuff!",
    "🌱 Every right answer builds your clinical confidence!",
    "🏆 Examiner-level precision right there!",
    "☀️ Brilliant work! Keep shining!",
    "🦷 That answer is as solid as a well-placed dental crown!",
    "💪 You're flexing those brain muscles!",
    "🎉 Correct! Your streak is looking impressive!",
    "🧠 Smart choice! Your knowledge is growing!",
    "🌟 Keep it up! You're on a roll!",
    "🏅 Gold star for that answer!",
    "📈 Your accuracy graph is trending upwards!",
    "🦷 That was a perfect extraction of the correct answer!",
    "👑 His Eternal Majesty has granted you a royal nod of approval.",
    "🔥 You're on fire! Keep those correct answers coming!",
    "🎯 Precision and accuracy! Well done!",
    "🦷 That answer is as flawless as a well-polished tooth!",
    "💛 Your dedication to learning is shining through!",
    "📚 Excellent work! Your knowledge is expanding!",
    "✨ Keep up the great work! You're doing amazing!",
    "🏆 You're a champion of correct answers!",
    "🧠 Your brain is firing on all cylinders!",
    "🌟 Outstanding! Your streak will be impressive!",
    "🦷 That answer is as strong as a dental implant with great osteointegration!",
    "💪 You're showing great mental strength!",
    "🎉 Fantastic! Your streak is growing!",
    "🧠 Brilliant choice! Your understanding is deepening!",
    "🌟 Keep going! You're making excellent progress!",
    "🏅 You're earning accolades for your knowledge!",
    "📈 Your learning curve is steep and impressive!",
    "🦷 That answer is as precise as a dental procedure!",
    "👑 His Eternal Majesty has bestowed upon you a crown of correctness.",
];

const wrongMessages = [
    "Study hard or everyone is disappointed... 💔",
    "git gud",
    "F in the chat for that streak. (⁠┛⁠◉⁠Д⁠◉⁠)⁠┛⁠彡⁠┻⁠━⁠┻",
    "Ouch. Time to hit the books again.",
    "The panic cramming is failing! Focus!",
    "☠️ The patient has left the country.",
    "🚑 Three professors were injured reviewing that answer.",
    "📉 Your grade graph is being studied by economists.",
    "🪦 A promising streak died today.",
    "🦷 Even the extracted tooth is disappointed.",
    "📢 Emergency faculty meeting scheduled.",
    "🤨 The examiner has questions.",
    "💀 Dentists united has filed a restraining order.",
    "📉 Your answer just caused a statistically significant drop in global intelligence.",
    "🦷 the dental community requests you stop guessing.",
    "🧷 ortho Brackets are now loosening in protest.",
    "WHYYYYYYYYYYYYYY",
    " Graduation delayed due to… this.",
    "maybe go pray and try again ?",
    "HAHA wrong.",
    "🙂 Please reflect on your life choices.",
    "🙂 The correct answer is currently crying in the corner.",
    "Your answer is why dentists AND patients have trust issues.",
    "🏰 His Eternal Majesty has sealed your paper in a vault labeled: “Do Not Revive.”",
    "try sudo apt pkill self,",
    "you 2010 honda civic",
    "I like how you never let facts get in the way of your opinion.",
    "it's brave to speak without thinking",
    "the acoustics in your head MUST be incredible.",
    "As expected by someone who probably holds the pen with a fist.",
    "there's a tree out there that's actively producing O2 for you.. GO APOLOGISE TO IT.",
    "you should take an IQ test and print the results on your forehead so people won't be mad at you",
    "👑 His Eternal Majesty looked at your answer, sighed deeply, and lowered the national flag to half-mast.",
    " NASA have confirmed that answer created a new constellation of disappointment.",
    "👑 The kingdom has declared seven days of academic mourning.",
    "Historians will refer to this answer as 'The Incident.'",
    "👑 A royal investigation has been launched to determine how this happened.",
    "WHAT IN GOD'S NAME WERE YOU THINKING YOU PLAGUE-RIDDEN RAT",
    "The dental board is going to use your exam as a bad example.",
    "Did you study or did you just stare at the textbook and hope for osmosis?",
    "I've seen patients with better clinical judgement than this.",
    "gorss",
    "The examiner has requested a moment of silence for your answer.",
    "Your answer has been cited in a scholarly article titled 'What Not to Do in Dentistry.'",
    "👑 His Eternal Majesty has revoked your honorary dental license.",
    "The dental community is collectively facepalming at your answer.",
    "Your answer has been added to the 'Hall of Shame' in the dental archives.",
    "The dental ethics committee is reviewing your answer for potential malpractice.",
    "Your answer has been used as a cautionary tale in dental schools worldwide.",
    "👑 His Eternal Majesty has sent a formal letter of disappointment to your family.",
    "The dental board has issued a public statement condemning your answer.",
    "Your answer has been featured in a dental horror story podcast.",
    "The dental community is considering a petition to ban you from future exams.",
    "Your answer has been used as an example of what not to do in dental ethics classes.",
    "👑 His Eternal Majesty has requested a personal meeting to discuss your answer.",
    "The dental community is holding a memorial service for the lost potential of your answer.",
    "Your answer has been cited in a research paper on the decline of clinical reasoning skills.",
    "The dental ethics committee is considering revoking your right to practice dentistry.",
    "Your answer has been used as a case study in dental malpractice seminars.",
    "The dental community is considering a public apology from you for your answer.",
    "Your answer has been featured in a dental comedy show as a cautionary tale.",
    "The dental board is considering implementing a new rule to prevent answers like yours in the future.",
    "Your answer has been used as an example of poor clinical judgment in dental ethics textbooks.",
    "The dental community is considering a public shaming ceremony for your answer.",
];

function randomCorrectMessage() {
    return correctMessages[Math.floor(Math.random() * correctMessages.length)];
}

// Wholesome mode: kind replacements for the wrong-answer messages above.
const wholesomeWrongMessages = [
    "Not this one, but you're learning with every question. 💛",
    "Mistakes are just practice in disguise. 🌱",
    "That one's tricky! Now you'll remember it. 🧠",
    "Every dentist has gotten this one wrong before. You're in good company. 🦷",
    "Almost! Take a breath and keep going. 🌸",
    "You've got this. One question at a time. 💪",
    "Wrong answers are how the right ones stick. ✨",
    "Don't worry, it's in your Review Mistakes list so you can come back to it. 📕",
    "Your future patients are lucky to have someone who keeps trying. 🦷",
    "Progress isn't a straight line, and that's okay. 🌈",
    "A small stumble. The next one's yours! 🍀",
    "Be proud of yourself for showing up and studying today. 🌟",
    "That's one you'll nail next time. 🎯",
    "Learning takes time. You're doing better than you think. ☀️",
    "Hey, it's fine. Water, stretch, and back at it! 💧",
    "Even the examiner started out not knowing this. 📚",
    "His Eternal Majesty is not disappointed. He is proud of your effort. 👑",
    "You're one step closer to understanding this one. 🪜",
    "you got this! just keep going, you're doing great. 💛",
    "Remember, every expert was once a beginner. 🌱",
    "Mistakes are proof that you're trying. Keep it up! 💛",
    "Learning is a journey, and you're on the right path. 🌟",
    "Every wrong answer is a step towards mastery. Keep going! 🦷",
    "You're building knowledge brick by brick. This one was just a small gap. 🧱",
    "It's okay to get it wrong. The important part is that you keep learning. 📖",
    "Your dedication to learning is what matters most. Keep at it! 💛",
    "This question was tough, but you're tougher! 💪",
    "Don't be discouraged. Each mistake is a lesson learned. 🌸",
    "You're doing amazing. Keep pushing forward! 🌟",
    "Every challenge you face is making you a better dentist. 🦷",
    "Keep your head up! You're learning and growing every day. ☀️",
    "This is just a small bump on your road to success. Keep going! 🛤️",
    "Your effort and persistence are what will make you great. 💛",
    "Remember, it's not about being perfect, it's about progress. 🌱",
    "You're capable of more than you know. Keep striving! 💪",
    "Each question you tackle is a step closer to your goal. 🏁",
    "Don't give up! Your hard work will pay off in the end. 🌟",
    "Keep learning, keep growing, and keep smiling! 😄",
    "You're doing better than you think. Every answer counts! 💛",
    "Mistakes are just stepping stones on the path to mastery. Keep going! 🦷",
    "You're on the right track. Keep it up! 🌟"
];

let wholesomeMode = localStorage.getItem("wholesomeMode") === "true";

function randomWrongMessage() {
    const pool = wholesomeMode ? wholesomeWrongMessages : wrongMessages;
    return pool[Math.floor(Math.random() * pool.length)];
}

function updateWholesomeBtn() {
    const btn = document.getElementById('wholesome-btn');
    if (btn) btn.innerText = wholesomeMode ? "💛 Wholesome: On" : "💛 Wholesome: Off";
}

function toggleWholesome() {
    wholesomeMode = !wholesomeMode;
    localStorage.setItem("wholesomeMode", wholesomeMode);
    updateWholesomeBtn();
}

updateWholesomeBtn();

// ==========================================
// 3. MISTAKE ENGINE (PER-SUBJECT STORAGE)
// ==========================================
function loadWrongQuestions() {
    wrongQuestions = JSON.parse(localStorage.getItem(`wrongQuestions_${currentSubjectKey}`)) || [];
    updateReviewButton();
}

function saveWrongQuestions() {
    localStorage.setItem(`wrongQuestions_${currentSubjectKey}`, JSON.stringify(wrongQuestions));
    updateReviewButton();
}

function updateReviewButton() {
    const btn = document.getElementById("review-btn");
    if (btn) {
        btn.innerText = `📕 Review Mistakes (${wrongQuestions.length})`;
    }
}

// ==========================================
// 4. UI & STREAK UPDATES
// ==========================================
function updateStreakUI() {
    const curElem = document.getElementById("currentStreak");
    const bestElem = document.getElementById("bestStreak");
    if (curElem) curElem.innerText = currentStreak;
    if (bestElem) bestElem.innerText = bestStreak;
}
// Keep track of the active scoreboard timeout globally in engine.js
let scoreboardTimeoutId = null;

function triggerScoreboardUpdate() {
  const scoreboard = document.querySelector('.scoreboard');
  if (!scoreboard) return;

  // 1. Clear any pending timeout from previous rapid clicks and shit
  if (scoreboardTimeoutId) {
    clearTimeout(scoreboardTimeoutId);
  }

  // 2. Restart the CSS keyframe animation cleanly
  scoreboard.classList.remove('is-visible');
  
  // Force a DOM reflow (triggers CSS engine to recognize animation restart)
  void scoreboard.offsetWidth;

  // 3. Re-add class to trigger animation from 0% again
  scoreboard.classList.add('is-visible');

  // 4. Set new cleanup timeout
  scoreboardTimeoutId = setTimeout(() => {
    scoreboard.classList.remove('is-visible');
    scoreboardTimeoutId = null;
  }, 7000);
}
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('theme-btn');
    
    body.classList.toggle('light-mode');
    
    if (btn) {
        btn.innerText = body.classList.contains('light-mode') ? "Dark Mode" : "Light Mode";
    }
}

// Helper to reliably extract choice key (e.g. "A", "B", "C")
function getChoiceLetter(optStr) {
    if (!optStr) return '';
    const clean = optStr.replace(/<[^>]*>/g, '').trim();
    return clean.charAt(0).toUpperCase();
}

// ==========================================
// 5. QUIZ RENDER & CHOICE CHECKING
// ==========================================
function renderQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;
    
    container.innerHTML = ''; 
    let questionNumber = 1; 

    const sourceArray = reviewMode
        ? wrongQuestionsss
        : (activeBank.length > 0 ? activeBank : (typeof questions !== 'undefined' ? questions : []));

    if (reviewMode && sourceArray.length === 0) {
        container.innerHTML = `<div class="question-card" style="text-align:center;"><h3>🎉 All mistakes cleared for this subject!</h3></div>`;
        return;
    }

    sourceArray.forEach((q, index) => {
        if (q.type === "separator") {
            const sep = document.createElement('div');
            sep.className = 'subject-separator';
            sep.id = `section-${index}`; 
            sep.innerHTML = `<span>${q.emoji || ''} ${q.title}</span>`;
            container.appendChild(sep);
            return;
        }

        const card = document.createElement('div');
        card.className = 'question-card';
        
        const optionsHTML = q.options.map((opt) => {
            const letter = getChoiceLetter(opt);
            return `<li class="option" onclick="checkUserChoice(this, '${letter}', '${q.answer}', ${index})">${opt}</li>`;
        }).join('');

        card.innerHTML = `
            <div class="question-text">${questionNumber}. ${q.text}</div>
            <ul class="options" id="options-${index}">${optionsHTML}</ul>
            <button onclick="toggleAnswer(${index})">Reveal Correct Answer</button>
            <div id="ans-${index}" class="answer-box">Correct Answer: <strong>${q.answer}</strong></div>
        `;
        container.appendChild(card);
        questionNumber++; 
    });
}

function checkUserChoice(element, selected, correct, qIndex) {
    const parentList = document.getElementById(`options-${qIndex}`);
    if (!parentList || parentList.classList.contains('disabled')) return;

    const sourceArray = reviewMode 
        ? wrongQuestions 
        : (activeBank.length > 0 ? activeBank : (typeof questions !== 'undefined' ? questions : []));
    
    const question = sourceArray[qIndex];

    if (selected === correct) {
        element.classList.add('correct');
        correctCount++;
        const correctElem = document.getElementById('score-correct');
        if (correctElem) correctElem.innerText = correctCount;
        localStorage.setItem(`${currentSubjectKey}_correct`, correctCount);

        // STREAK WIN LOGIC
        currentStreak++;
        if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
            localStorage.setItem("bestStreak", bestStreak);
        }
        localStorage.setItem("currentStreak", currentStreak);
        
        const streakMsgElem = document.getElementById("streakMessage");
        if (streakMsgElem) streakMsgElem.textContent = randomCorrectMessage();
        
        // REMOVE FROM MISTAKES ON CORRECT ANSWER
        if (question) {
            const prevLength = wrongQuestions.length;
            wrongQuestions = wrongQuestions.filter(q => q.text !== question.text);
            if (wrongQuestions.length !== prevLength) {
                saveWrongQuestions();
            }
        }

        if (reviewMode) {
            updateStreakUI();
            triggerScoreboardUpdate();
            setTimeout(() => {
                renderQuiz();
            }, 500);
            return;
        }

    } else {
        element.classList.add('wrong');

        // ADD TO MISTAKES IF INCORRECT
        if (question && !wrongQuestions.some(q => q.text === question.text)) {
            wrongQuestions.push(question);
            saveWrongQuestions();
        }

        wrongCount++;
        const wrongElem = document.getElementById('score-wrong');
        if (wrongElem) wrongElem.innerText = wrongCount;
        localStorage.setItem(`${currentSubjectKey}_wrong`, wrongCount);
        
        // Auto-highlight correct choice
        Array.from(parentList.children).forEach(li => {
            if (getChoiceLetter(li.innerText) === correct) {
                li.classList.add('correct');
            }
        });

        // STREAK LOSS LOGIC
        const lostStreak = currentStreak;
        currentStreak = 0;
        localStorage.setItem("currentStreak", currentStreak);
        
        const streakMsgElem = document.getElementById("streakMessage");
        if (streakMsgElem) {
            streakMsgElem.textContent = `${wholesomeMode ? '💛' : '💔'} Streak ${wholesomeMode ? 'ended at' : 'Lost:'} ${lostStreak} | ${randomWrongMessage()}`;
        }
    }
    
    updateStreakUI();
    triggerScoreboardUpdate();

    parentList.classList.add('disabled');
    const ansBox = document.getElementById(`ans-${qIndex}`);
    if (ansBox) ansBox.style.display = 'block';
}

function toggleAnswer(id) {
    const ans = document.getElementById(`ans-${id}`);
    if (ans) {
        ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
    }
}

function showRandomQuestion() {
    reviewMode = false; // Exit review mode state
    const sourceArray = activeBank.length > 0 ? activeBank : (typeof questions !== 'undefined' ? questions : []);
    
    const validIndices = sourceArray
        .map((q, idx) => (q.type !== "separator" ? idx : null))
        .filter(idx => idx !== null);

    if (validIndices.length === 0) return;

    const randomIndex = validIndices[Math.floor(Math.random() * validIndices.length)];
    const randomQuestion = sourceArray[randomIndex];

    const container = document.getElementById('quiz-container');
    if (!container) return;
    
    container.innerHTML = ''; 
    
    const card = document.createElement('div');
    card.className = 'question-card';
    
    const optionsHTML = randomQuestion.options.map((opt) => {
        const letter = getChoiceLetter(opt);
        return `<li class="option" onclick="checkUserChoice(this, '${letter}', '${randomQuestion.answer}', ${randomIndex})">${opt}</li>`;
    }).join('');

    card.innerHTML = `
        <div class="question-text">🎲 Random Challenge: ${randomQuestion.text}</div>
        <ul class="options" id="options-${randomIndex}">${optionsHTML}</ul>
        <button onclick="toggleAnswer(${randomIndex})">Reveal Correct Answer</button>
        <button onclick="renderQuiz()" style="margin-left: 10px; background: #333;">Back to Full List</button>
        <div class="answer-box" id="ans-${randomIndex}">
            Correct Answer: <strong>${randomQuestion.answer}</strong>
        </div>
    `;
    container.appendChild(card);
}

// ==========================================
// 6. SUBJECT & REVIEW MODE LOGIC
// ==========================================
function startSubject(subjectChoice) {
    currentSubjectKey = subjectChoice;
    localStorage.setItem("lastSubjectKey", currentSubjectKey);
    
    loadWrongQuestions();

    correctCount = parseInt(localStorage.getItem(`${currentSubjectKey}_correct`), 10) || 0;
    wrongCount = parseInt(localStorage.getItem(`${currentSubjectKey}_wrong`), 10) || 0;
    
    const scoreCorrect = document.getElementById('score-correct');
    const scoreWrong = document.getElementById('score-wrong');
    if (scoreCorrect) scoreCorrect.innerText = correctCount;
    if (scoreWrong) scoreWrong.innerText = wrongCount;

    const introScreen = document.getElementById('intro-screen');
    const quizScreen = document.getElementById('quiz-screen');
    if (introScreen) introScreen.classList.add('hidden');
    if (quizScreen) quizScreen.classList.remove('hidden');

    const titleElem = document.getElementById('quiz-title');

    if (subjectChoice === 'ortho') {
        activeBank = typeof orthoBank !== 'undefined' ? orthoBank : [];
        if (titleElem) titleElem.innerText = "Orthodontics Ministerial Questions";
    } 
    else if (subjectChoice === 'surgery') {
        activeBank = typeof surgeryBank !== 'undefined' ? surgeryBank : [];
        if (titleElem) titleElem.innerText = "Oral Surgery Ministerial Questions";
    }
    else if (subjectChoice === 'prostho') {
        activeBank = typeof prosBank !== 'undefined' ? prosBank : [];
        if (titleElem) titleElem.innerText = "Prosthodontics Ministerial Questions";
    }
    else if (subjectChoice === "conservative") {
        activeBank = typeof consBank !== 'undefined' ? consBank : [];
        if (titleElem) titleElem.innerText = "Conservative Ministerial Questions";
    }
  else if (subjectChoice === "os5th") {
    activeBank = typeof os5thBank !== 'undefined' ? os5thBank : [];
    if (titleElem) titleElem.innerText = "Oral Surgery 5th Year Ministerial Questions";
}

 else if (subjectChoice === "ortho5th") {
    activeBank = typeof ortho5thBank !== 'undefined' ? ortho5thBank : [];
    if (titleElem) titleElem.innerText = "Orthodontics 5th Year Ministerial Questions";
}

 else if (subjectChoice === 'place') {
        activeBank = typeof ortho5thBank !== 'undefined' ? ortho5thBank : [];
        if (titleElem) titleElem.innerText = "Placeholder";
    }
else if (subjectChoice === "pros5th") {
    activeBank = typeof pros5thBank !== 'undefined' ? pros5thBank : [];
    if (titleElem) titleElem.innerText = "Prosthodontics 5th Year Ministerial Questions";
}
    
    

    reviewMode = false;
    renderQuiz();
    populateNav();
}

function startReviewMode() {
    loadWrongQuestions();
    if (wrongQuestions.length === 0) {
        alert("🎉 No saved mistakes for this subject!");
        return;
    }
    reviewMode = true;
    renderQuiz();
}

// ==========================================
// 7. RESULTS & NAV ENGINE
// ==========================================
function calculateLivePercentage() {
    let correct = parseInt(document.getElementById('score-correct')?.innerText, 10) || 0;
    let wrong = parseInt(document.getElementById('score-wrong')?.innerText, 10) || 0;
    let solved = correct + wrong;

    let resultsBox = document.getElementById("results-display");
    if (!resultsBox) {
        resultsBox = document.createElement('div');
        resultsBox.id = "results-display";
        resultsBox.className = "question-card"; 
        resultsBox.style.textAlign = "center";
        resultsBox.innerHTML = `<h3 id="stats-summary" style="color: #569cd6;"></h3><p id="flavor-text"></p>`;
        
        const container = document.getElementById('quiz-container');
        if (container) container.after(resultsBox);
    }

    let statsSummary = document.getElementById("stats-summary");
    let flavorText = document.getElementById("flavor-text");

    if (solved < 25) {
        statsSummary.innerText = "🔒 Results Locked";
        flavorText.innerText = `You have only solved ${solved} questions. You need to answer at least 25 questions to unlock your percentage! (${25 - solved} more to go).`;
        resultsBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    let percentage = (correct / solved) * 100;
    let roundedPercent = Math.round(percentage);
    statsSummary.innerText = `Accuracy: ${percentage.toFixed(1)}% (${correct}/${solved} correct)`;

    let message = "";
    if (roundedPercent >= 100) {
        message = "Go solve more questions, that down here ain't gonna cut it you geek ass nerd -_-.";
    } else if (roundedPercent === 99) {
        message = "You're an amazing student! You're getting full mark on the exam!";
    } else if (roundedPercent >= 90) {
        message = "You're an amazing student! Stellar work!";
    } else if (roundedPercent >= 80) {
        message = "Congratulations! You're awesome.";
    } else if (roundedPercent >= 70) {
        message = "Not bad, but keep pushing.";
    } else if (roundedPercent >= 60) {
        message = "At least you got more than half correct.";
    } else if (roundedPercent >= 50) {
        message = "You got half of these questions correct. Congratulations, but you can do better.";
    } else if (roundedPercent >= 40) {
        message = "You failed. Go study and try again stoopid. You got only 40% of the answers correct? really??!!";
    } else if (roundedPercent >= 30) {
        message = "Well, that's kind of disappointing bro. Like, only 30% really??";
    } else if (roundedPercent >= 20) {
        message = "Wow bro, you really need to study or there's no way you're passing that exam.. everyone is disappointed in you.";
    } else if (roundedPercent >= 10) {
        message = "You are a disappointment. Go study or at least learn some proper English.";
    } else {
        message = "💀 You are a disappointment to everyone who loves you. but seriously tho, Congratulations!! youre a moron.";
    }

    flavorText.innerText = message;
    resultsBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function populateNav() {
    const nav = document.getElementById('section-nav');
    if (!nav) return;
    
    nav.innerHTML = '<option value="">select lecture...</option>'; 
    
    const sourceArray = activeBank.length > 0 ? activeBank : (typeof questions !== 'undefined' ? questions : []);

    sourceArray.forEach((q, index) => {
        if (q.type === "separator") {
            const option = document.createElement('option');
            option.value = `section-${index}`;
            option.textContent = `${q.emoji || ''} ${q.title}`;
            nav.appendChild(option);
        }
    });

    const resultsOption = document.createElement('option');
    resultsOption.value = "trigger-results"; 
    resultsOption.textContent = "📊 CHECK YOUR SCORE";
    resultsOption.style.color = "#569cd6";
    resultsOption.style.fontWeight = "bold";
    nav.appendChild(resultsOption);
}

function navigateToSection(sectionId) {
    if (!sectionId) return;
    
    if (sectionId === "trigger-results") {
        calculateLivePercentage(); 
    } else {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

function resetQuizData() {
    localStorage.removeItem(`${currentSubjectKey}_correct`);
    localStorage.removeItem(`${currentSubjectKey}_wrong`);
    localStorage.removeItem(`wrongQuestions_${currentSubjectKey}`);
    localStorage.removeItem("currentStreak");
    location.reload(); 
}

// ==========================================
// 8. INITIALIZATION ON LOAD
// ==========================================
window.onload = () => {
    loadWrongQuestions();
    updateStreakUI();

    correctCount = parseInt(localStorage.getItem(`${currentSubjectKey}_correct`), 10) || 0;
    wrongCount = parseInt(localStorage.getItem(`${currentSubjectKey}_wrong`), 10) || 0;

    const scoreCorrect = document.getElementById('score-correct');
    const scoreWrong = document.getElementById('score-wrong');
    if (scoreCorrect) scoreCorrect.innerText = correctCount;
    if (scoreWrong) scoreWrong.innerText = wrongCount;
    
    const quizContainer = document.getElementById('quiz-container');
    if (quizContainer && !document.getElementById('check-results-btn-wrapper')) {
        const btnContainer = document.createElement('div');
        btnContainer.id = 'check-results-btn-wrapper';
        btnContainer.style.textAlign = "center";
        btnContainer.style.margin = "40px 0";
        btnContainer.innerHTML = `
            <button onclick="calculateLivePercentage()" 
                style=
                "padding:15px 35px;
                background:#0e639c;
                color:white;
                border:none;
                border-radius:4px;
                cursor:pointer;
                font-weight:bold;
                font-size:1.1rem;
                box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
                Check Results
            </button>`;
        quizContainer.after(btnContainer);
    }
};