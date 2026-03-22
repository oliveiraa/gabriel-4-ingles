// ==================== NAVIGATION ====================
function showSection(sectionId) {
    ['study', 'practice', 'exam'].forEach(function(id) {
        document.getElementById(id).classList.add('hidden');
        document.getElementById('nav-' + id).classList.remove('active');
    });
    document.getElementById(sectionId).classList.remove('hidden');
    document.getElementById('nav-' + sectionId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== STUDY SECTION ====================
document.addEventListener('DOMContentLoaded', function() {
    renderStudyContent();
    renderScoreStars();
    loadQuestion();
    startMatchGame('countries');
});

function createEl(tag, className, textContent) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent) el.textContent = textContent;
    return el;
}

function renderStudyContent() {
    // Countries - Flashcards
    var countriesList = document.getElementById('countries-list');
    studyContent.vocabulary.countries.forEach(function(c) {
        var card = document.createElement('div');
        card.className = 'flashcard';
        card.onclick = function() { card.classList.toggle('flipped'); };

        var inner = createEl('div', 'flashcard-inner');
        inner.style.minHeight = '70px';

        // Front
        var front = createEl('div', 'flashcard-front bg-white rounded-lg shadow-sm border border-blue-100 p-3 flex items-center gap-2');
        var flagSpan = createEl('span', 'text-2xl', c.icon);
        var nameSpan = createEl('span', 'font-bold text-gray-700 text-sm', c.country);
        front.appendChild(flagSpan);
        front.appendChild(nameSpan);

        // Back
        var back = createEl('div', 'flashcard-back bg-blue-100 rounded-lg shadow-sm border border-blue-300 p-3 flex items-center justify-center');
        var natSpan = createEl('span', 'font-bold text-blue-700 text-sm', c.nationality + ' ' + c.icon);
        back.appendChild(natSpan);

        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);
        countriesList.appendChild(card);
    });

    // Hobbies - Flashcards
    var hobbiesList = document.getElementById('hobbies-list');
    studyContent.vocabulary.hobbies.forEach(function(h) {
        var card = document.createElement('div');
        card.className = 'flashcard';
        card.onclick = function() { card.classList.toggle('flipped'); };

        var inner = createEl('div', 'flashcard-inner');
        inner.style.minHeight = '70px';

        var front = createEl('div', 'flashcard-front bg-white rounded-lg shadow-sm border border-orange-100 p-3 flex items-center justify-center');
        front.appendChild(createEl('span', 'text-3xl', h.icon));

        var back = createEl('div', 'flashcard-back bg-orange-100 rounded-lg shadow-sm border border-orange-300 p-3 flex items-center justify-center');
        back.appendChild(createEl('span', 'font-bold text-orange-700 text-sm capitalize', h.name));

        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);
        hobbiesList.appendChild(card);
    });

    // Family
    var familyList = document.getElementById('family-list');
    var familyIcons = {
        mother: '\u{1F469}', father: '\u{1F468}',
        parents: '\u{1F468}\u200D\u{1F469}\u200D\u{1F466}',
        brother: '\u{1F466}', sister: '\u{1F467}',
        son: '\u{1F466}', daughter: '\u{1F467}',
        grandma: '\u{1F475}', grandpa: '\u{1F474}',
        grandparents: '\u{1F474}\u{1F475}',
        aunt: '\u{1F469}', uncle: '\u{1F468}', cousin: '\u{1F9D2}'
    };
    studyContent.vocabulary.family.forEach(function(f) {
        var span = document.createElement('span');
        span.className = 'bg-white px-4 py-2 rounded-full shadow-sm border-2 border-purple-100 font-bold text-purple-700 capitalize card-lift text-sm flex items-center gap-2';
        var iconEl = createEl('span', 'text-lg', familyIcons[f] || '\u{1F464}');
        var textEl = document.createTextNode(' ' + f);
        span.appendChild(iconEl);
        span.appendChild(textEl);
        familyList.appendChild(span);
    });

    // Grammar - Possessive Adjectives
    var grammarPossessive = document.getElementById('grammar-possessive');
    studyContent.grammar.possessiveAdjectives.forEach(function(g) {
        var div = createEl('div', 'bg-white rounded-lg p-2 border border-pink-100 text-sm');
        var line1 = document.createElement('div');
        var pronoun = createEl('span', 'font-bold text-gray-700', g.pronoun);
        var arrow = createEl('span', 'text-pink-400 mx-1', ' \u2192 ');
        var adj = createEl('span', 'font-bold text-pink-600', g.adjective);
        line1.appendChild(pronoun);
        line1.appendChild(arrow);
        line1.appendChild(adj);
        var example = createEl('p', 'text-gray-400 text-xs italic mt-1', g.example);
        div.appendChild(line1);
        div.appendChild(example);
        grammarPossessive.appendChild(div);
    });

    // Grammar - Origin
    var grammarOrigin = document.getElementById('grammar-origin');
    studyContent.grammar.verbToBeOrigin.forEach(function(g) {
        var li = createEl('li', 'text-gray-600 bg-white rounded-lg p-2 border border-pink-50 text-sm', g);
        grammarOrigin.appendChild(li);
    });

    // Grammar - Likes
    var grammarLikes = document.getElementById('grammar-likes');
    studyContent.grammar.likesDislikes.forEach(function(g) {
        var li = createEl('li', 'text-gray-600 bg-white rounded-lg p-2 border border-pink-50 text-sm', g);
        grammarLikes.appendChild(li);
    });

    // Grammar - And/But
    var grammarAndBut = document.getElementById('grammar-andbut');
    studyContent.grammar.andBut.forEach(function(g) {
        var li = createEl('li', 'text-gray-600 bg-white rounded-lg p-2 border border-pink-50 text-sm', g);
        grammarAndBut.appendChild(li);
    });
}

// ==================== MATCHING GAME ====================
var matchState = {
    type: 'countries',
    selectedLeft: null,
    selectedRight: null,
    matched: {},
    score: 0,
    total: 0,
    pairs: []
};

function startMatchGame(type) {
    matchState.type = type;
    matchState.selectedLeft = null;
    matchState.selectedRight = null;
    matchState.matched = {};
    matchState.score = 0;

    // Update game tab buttons
    document.querySelectorAll('.game-tab').forEach(function(btn) {
        btn.classList.remove('ring-2', 'ring-offset-2', 'ring-blue-400');
    });
    var activeBtn = document.getElementById('game-btn-' + type);
    if (activeBtn) activeBtn.classList.add('ring-2', 'ring-offset-2', 'ring-blue-400');

    var pairs;
    if (type === 'countries') {
        pairs = studyContent.vocabulary.countries.map(function(c) {
            return { left: c.icon + ' ' + c.country, right: c.nationality, id: c.country };
        });
    } else {
        pairs = studyContent.vocabulary.hobbies.map(function(h) {
            return { left: h.icon, right: h.name, id: h.name };
        });
    }

    matchState.pairs = pairs;
    matchState.total = pairs.length;

    document.getElementById('match-score').textContent = '0';
    document.getElementById('match-total').textContent = pairs.length;
    document.getElementById('match-complete').classList.add('hidden');
    document.getElementById('match-game-area').classList.remove('hidden');
    document.getElementById('match-header').classList.remove('hidden');

    var leftOrder = shuffle(pairs.slice());
    var rightOrder = shuffle(pairs.slice());

    var leftCol = document.getElementById('match-left');
    var rightCol = document.getElementById('match-right');
    leftCol.textContent = '';
    rightCol.textContent = '';

    leftOrder.forEach(function(p) {
        var div = createEl('div', 'match-item bg-white border-2 border-blue-200 rounded-lg p-3 text-center font-bold text-sm', p.left);
        div.dataset.id = p.id;
        div.dataset.side = 'left';
        div.onclick = function() { selectMatchItem(div, 'left'); };
        leftCol.appendChild(div);
    });

    rightOrder.forEach(function(p) {
        var div = createEl('div', 'match-item bg-white border-2 border-orange-200 rounded-lg p-3 text-center font-bold text-sm capitalize', p.right);
        div.dataset.id = p.id;
        div.dataset.side = 'right';
        div.onclick = function() { selectMatchItem(div, 'right'); };
        rightCol.appendChild(div);
    });
}

function selectMatchItem(el, side) {
    if (el.classList.contains('matched')) return;

    document.querySelectorAll('.match-item[data-side="' + side + '"]').forEach(function(e) {
        e.classList.remove('selected');
    });

    el.classList.add('selected');

    if (side === 'left') matchState.selectedLeft = el;
    else matchState.selectedRight = el;

    if (matchState.selectedLeft && matchState.selectedRight) {
        checkMatch();
    }
}

function checkMatch() {
    var left = matchState.selectedLeft;
    var right = matchState.selectedRight;
    var isMatch = left.dataset.id === right.dataset.id;

    if (isMatch) {
        left.classList.remove('selected');
        right.classList.remove('selected');
        left.classList.add('matched');
        right.classList.add('matched');
        matchState.matched[left.dataset.id] = true;
        matchState.score++;
        document.getElementById('match-score').textContent = matchState.score;

        if (matchState.score === matchState.total) {
            setTimeout(function() {
                document.getElementById('match-game-area').classList.add('hidden');
                document.getElementById('match-header').classList.add('hidden');
                document.getElementById('match-complete').classList.remove('hidden');
                launchConfetti();
            }, 400);
        }
    } else {
        left.classList.add('shake');
        right.classList.add('shake');
        left.classList.remove('selected');
        right.classList.remove('selected');
        setTimeout(function() {
            left.classList.remove('shake');
            right.classList.remove('shake');
        }, 500);
    }

    matchState.selectedLeft = null;
    matchState.selectedRight = null;
}

function resetMatchGame() {
    startMatchGame(matchState.type);
}

function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;
}

// ==================== EXAM SECTION ====================
var currentQuestionIndex = 0;
var isSubmitting = false;
var score = 0;
var results = [];

function renderScoreStars() {
    var container = document.getElementById('score-stars');
    container.textContent = '';
    var totalStars = 5;
    var earned = Math.round((score / examQuestions.length) * totalStars);
    for (var i = 0; i < totalStars; i++) {
        var star = document.createElement('i');
        star.className = 'fa-solid fa-star text-2xl star-icon ' + (i < earned ? 'earned' : 'empty');
        container.appendChild(star);
    }
}

function updateProgressBar() {
    var pct = (currentQuestionIndex / examQuestions.length) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';
    document.getElementById('progress-label').textContent = currentQuestionIndex;
}

function loadQuestion() {
    if (currentQuestionIndex >= examQuestions.length) {
        showResults();
        return;
    }

    var q = examQuestions[currentQuestionIndex];
    document.getElementById('current-question-num').innerText = currentQuestionIndex + 1;
    document.getElementById('topic-badge').innerText = q.topic;
    document.getElementById('question-text').innerText = q.question;
    document.getElementById('hint-text').innerText = 'Hint: ' + q.hint;

    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').disabled = false;
    document.getElementById('submit-btn').classList.remove('hidden');
    document.getElementById('feedback-area').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
    document.getElementById('inline-error').classList.add('hidden');

    updateProgressBar();
    document.getElementById('answer-input').focus();
}

async function submitAnswer() {
    if (isSubmitting) return;

    var answerInput = document.getElementById('answer-input');
    var answer = answerInput.value.trim();

    if (!answer) {
        var errorEl = document.getElementById('inline-error');
        errorEl.classList.remove('hidden');
        answerInput.classList.add('shake', 'border-amber-400');
        setTimeout(function() {
            answerInput.classList.remove('shake', 'border-amber-400');
        }, 600);
        return;
    }

    document.getElementById('inline-error').classList.add('hidden');

    isSubmitting = true;
    var submitBtn = document.getElementById('submit-btn');
    var originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Checking...';
    submitBtn.disabled = true;
    answerInput.disabled = true;

    var q = examQuestions[currentQuestionIndex];

    try {
        var response = await fetch('/api/evaluate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                question: q.question,
                answer: answer,
                topic: q.topic
            })
        });

        if (!response.ok) throw new Error('Network error');

        var data = await response.json();

        results.push({
            question: q.question,
            topic: q.topic,
            isCorrect: data.isCorrect,
            answer: answer
        });

        if (data.isCorrect) score++;
        renderScoreStars();
        showFeedback(data.isCorrect, data.feedback);

    } catch (error) {
        console.error(error);
        showFeedback(false, 'Oops! Something went wrong. Ask your dad to check the connection!');
    } finally {
        isSubmitting = false;
        submitBtn.textContent = 'Check Answer';
        submitBtn.classList.add('hidden');
        submitBtn.disabled = false;
    }
}

function showFeedback(isCorrect, feedbackText) {
    var feedbackArea = document.getElementById('feedback-area');
    var feedbackIcon = document.getElementById('feedback-icon');
    var feedbackTextEl = document.getElementById('feedback-text');
    var nextBtn = document.getElementById('next-btn');

    feedbackArea.classList.remove('hidden', 'bg-green-50', 'text-green-800', 'bg-amber-50', 'text-amber-800', 'border-green-200', 'border-amber-200');

    if (isCorrect) {
        feedbackArea.classList.add('bg-green-50', 'text-green-800', 'border-2', 'border-green-200');
        feedbackIcon.innerText = '\u{1F31F}';
        feedbackArea.classList.add('pulse-correct');
        setTimeout(function() { feedbackArea.classList.remove('pulse-correct'); }, 800);
        launchConfetti();
    } else {
        feedbackArea.classList.add('bg-amber-50', 'text-amber-800', 'border-2', 'border-amber-200');
        feedbackIcon.innerText = '\u{1F4AA}';
    }

    feedbackTextEl.innerText = feedbackText;
    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

function showResults() {
    document.getElementById('exam-container').classList.add('hidden');
    document.getElementById('results-screen').classList.remove('hidden');

    document.getElementById('progress-bar').style.width = '100%';
    document.getElementById('progress-label').textContent = '15';

    document.getElementById('final-score').textContent = score;

    // Final stars
    var finalStars = document.getElementById('final-stars');
    finalStars.textContent = '';
    var totalStars = 5;
    var earned = Math.round((score / examQuestions.length) * totalStars);
    for (var i = 0; i < totalStars; i++) {
        var star = document.createElement('i');
        star.className = 'fa-solid fa-star text-3xl star-icon ' + (i < earned ? 'earned' : 'empty');
        star.style.animationDelay = (i * 0.15) + 's';
        finalStars.appendChild(star);
    }

    // Topic breakdown
    var topicBreakdown = document.getElementById('topic-breakdown');
    topicBreakdown.textContent = '';
    var topicScores = {};
    results.forEach(function(r) {
        if (!topicScores[r.topic]) topicScores[r.topic] = { correct: 0, total: 0 };
        topicScores[r.topic].total++;
        if (r.isCorrect) topicScores[r.topic].correct++;
    });

    Object.keys(topicScores).forEach(function(topic) {
        var data = topicScores[topic];
        var pct = Math.round((data.correct / data.total) * 100);
        var barColor = pct >= 80 ? 'bg-emerald-400' : pct >= 50 ? 'bg-amber-400' : 'bg-rose-300';

        var row = createEl('div', 'flex items-center gap-3');

        var label = createEl('span', 'text-xs font-bold text-gray-500 w-36 truncate text-right', topic);

        var barContainer = createEl('div', 'flex-1 bg-gray-200 rounded-full h-2.5 overflow-hidden');
        var barFill = createEl('div', barColor + ' h-full rounded-full progress-fill');
        barFill.style.width = '0%';
        barContainer.appendChild(barFill);

        var scoreLabel = createEl('span', 'text-xs font-bold text-gray-500 w-10', data.correct + '/' + data.total);

        row.appendChild(label);
        row.appendChild(barContainer);
        row.appendChild(scoreLabel);
        topicBreakdown.appendChild(row);

        setTimeout(function() {
            barFill.style.width = pct + '%';
        }, 100);
    });

    launchConfetti();
}

function resetExam() {
    currentQuestionIndex = 0;
    score = 0;
    results = [];
    document.getElementById('results-screen').classList.add('hidden');
    document.getElementById('exam-container').classList.remove('hidden');
    renderScoreStars();
    loadQuestion();
}

// ==================== CONFETTI ====================
function launchConfetti() {
    var colors = ['#f43f5e', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899'];
    var shapes = ['\u25CF', '\u25A0', '\u25B2', '\u2605', '\u2666'];

    for (var i = 0; i < 30; i++) {
        var confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.fontSize = (Math.random() * 14 + 10) + 'px';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.animationDelay = (Math.random() * 0.5) + 's';
        document.body.appendChild(confetti);

        (function(el) {
            setTimeout(function() { el.remove(); }, 4500);
        })(confetti);
    }
}

// ==================== KEYBOARD SUPPORT ====================
document.getElementById('answer-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        var submitBtn = document.getElementById('submit-btn');
        if (!submitBtn.classList.contains('hidden')) {
            submitAnswer();
        } else {
            var nextBtn = document.getElementById('next-btn');
            if (!nextBtn.classList.contains('hidden')) {
                nextQuestion();
            }
        }
    }
});

document.getElementById('answer-input').addEventListener('input', function() {
    document.getElementById('inline-error').classList.add('hidden');
});
