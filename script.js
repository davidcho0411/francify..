// ====== State & Data ======
const state = {
    user: null,
    currentScenario: null,
    difficulty: 'beginner',
    stats: {
        conversations: 0,
        learningTimeMin: 0,
        score: 0,
        mistakes: []
    }
};

// Grammar rules (Mock)
const grammarRules = [
    {
        pattern: /je veux/i,
        correction: "Je voudrais",
        explanation: "Utilisez le conditionnel 'Je voudrais' pour être plus poli au lieu de 'Je veux' (I want).",
        example: "Je voudrais un café, s'il vous plaît."
    },
    {
        pattern: /je suis un(e)? etudiant(e)?/i,
        correction: "Je suis étudiant(e)",
        explanation: "En français, on n'utilise pas l'article (un/une) pour les professions ou statuts à moins de préciser avec un adjectif.",
        example: "Je suis étudiant en informatique."
    },
    {
        pattern: /je a /i,
        correction: "J'ai ",
        explanation: "Le verbe 'avoir' à la première personne est 'J'ai'.",
        example: "J'ai 20 ans."
    }
];

// Mock AI Responses based on Scenario
const mockResponses = {
    cafe: {
        beginner: [
            "Bonjour ! Que désirez-vous ?",
            "Très bien. Avec ceci ?",
            "Ça fera 4 euros, s'il vous plaît.",
            "Sur place ou à emporter ?",
            "Voici votre monnaie. Bonne journée !"
        ],
        intermediate: [
            "Bonjour monsieur/madame. Qu'est-ce que je vous sers aujourd'hui ?",
            "Parfait. Vous voulez un croissant ou un pain au chocolat avec votre boisson ?",
            "Désolé, nous n'avons plus de croissants. Un pain aux raisins vous conviendrait-il ?",
            "Très bien. Installez-vous, je vous l'apporte dans un instant.",
            "Souhaitez-vous le ticket de caisse avec ça ?"
        ],
        advanced: [
            "Bonjour ! Bienvenue. Prenez votre temps pour regarder la carte. Avez-vous déjà une idée de ce qui vous ferait plaisir ce matin ?",
            "Excellente idée. Je vous prépare ça tout de suite. Est-ce que vous aimeriez essayer notre nouvelle pâtisserie maison pour accompagner votre boisson ?",
            "Je comprends tout à fait. Ce sera donc tout pour vous. Souhaitez-vous que je réchauffe un peu votre viennoiserie ?",
            "L'addition s'élève à 6 euros 50. Préférez-vous régler par carte ou en espèces ?",
            "Merci beaucoup ! Je vous souhaite une excellente journée et à très bientôt, j'espère !"
        ]
    },
    restaurant: {
        beginner: [
            "Bonsoir ! Vous êtes combien ?",
            "Voici la carte. Avez-vous choisi ?",
            "Et comme boisson ?",
            "C'était bon ?",
            "Voici l'addition."
        ],
        intermediate: [
            "Bonsoir, avez-vous réservé une table ?",
            "Je vous recommande le plat du jour, c'est du bœuf bourguignon.",
            "Quelle cuisson pour la viande ? Saignante, à point ou bien cuite ?",
            "Désirez-vous un dessert ou un café pour terminer ?",
            "Je vous apporte l'addition tout de suite."
        ],
        advanced: [
            "Bonsoir et bienvenue au Petit Bouchon ! Avez-vous une réservation à votre nom ou souhaitez-vous que je vous trouve une table de libre ?",
            "Si vous n'êtes pas encore décidés, je peux vous suggérer la spécialité du chef, qui est absolument délicieuse ce soir.",
            "C'est un excellent choix. Pour accompagner votre plat, puis-je vous proposer notre carte des vins ? Nous avons un excellent Bordeaux qui s'accorderait parfaitement.",
            "J'espère que votre repas a été à la hauteur de vos attentes. Souhaitez-vous consulter la carte des desserts, ou préférez-vous un digestif ?",
            "Je vous remercie de votre visite. Je vous dépose l'addition sur la table, vous pouvez régler au comptoir quand vous serez prêts."
        ]
    },
    airport: {
        beginner: [
            "Bonjour. Votre passeport et votre billet, s'il vous plaît.",
            "Avez-vous des bagages à enregistrer ?",
            "Combien de valises avez-vous ?",
            "Placez votre sac sur la balance.",
            "Voici votre carte d'embarquement. Bon voyage !"
        ],
        intermediate: [
            "Bonjour. Pourriez-vous me présenter votre passeport et votre confirmation de vol ?",
            "Avez-vous fait vos bagages vous-même et avez-vous des liquides de plus de 100ml dans votre bagage cabine ?",
            "Votre valise dépasse un peu le poids autorisé, mais je vais la laisser passer pour cette fois.",
            "Votre porte d'embarquement est la B12. L'embarquement commence à 14h30.",
            "Passez par le contrôle de sécurité sur votre droite, s'il vous plaît."
        ],
        advanced: [
            "Bonjour. Je vous prie de bien vouloir me confier votre passeport ainsi que votre document de voyage, s'il vous plaît.",
            "Avant de procéder à l'enregistrement, puis-je vous demander de confirmer que vous ne transportez aucun article prohibé ou dangereux dans vos bagages ?",
            "Je constate que le vol est assez chargé aujourd'hui. Aimeriez-vous que je vérifie s'il reste des places avec plus d'espace pour les jambes moyennant un supplément ?",
            "Tout est en ordre. Votre vol partira de la porte d'embarquement B12, située dans le terminal 2. Prévoyez une vingtaine de minutes pour passer les contrôles de sécurité.",
            "Je vous souhaite un excellent vol avec notre compagnie. Si vous avez besoin d'assistance supplémentaire, n'hésitez pas."
        ]
    },
    hotel: {
        beginner: [
            "Bonjour, bienvenue à l'hôtel.",
            "Avez-vous une réservation ?",
            "Puis-je avoir votre nom et une pièce d'identité ?",
            "Voici votre clé.",
            "Votre chambre est au troisième étage."
        ],
        intermediate: [
            "Bonjour monsieur/madame. Comment puis-je vous aider aujourd'hui ?",
            "Je vois votre réservation pour trois nuits. Le petit-déjeuner est inclus et servi de 7h à 10h.",
            "Pouvez-vous remplir cette fiche et signer en bas, s'il vous plaît ?",
            "L'ascenseur se trouve juste au bout du couloir à gauche.",
            "Si vous avez besoin de quoi que ce soit, la réception est ouverte 24h/24."
        ],
        advanced: [
            "Bonjour et bienvenue à l'Hôtel des Arts. Avez-vous fait un bon voyage jusqu'ici ?",
            "J'ai bien trouvé votre réservation dans notre système. Nous vous avons préparé une belle chambre avec vue sur la cour intérieure pour plus de tranquillité.",
            "Pour les formalités de check-in, j'aurais simplement besoin d'une pièce d'identité ainsi que d'une carte de crédit pour la caution, qui ne sera bien sûr pas débitée.",
            "Votre chambre est la 305. Notre personnel se chargera de monter vos bagages d'ici quelques minutes. Le petit-déjeuner sous forme de buffet est dressé chaque matin dans la salle voûtée au sous-sol.",
            "N'hésitez surtout pas à faire appel à notre conciergerie si vous souhaitez que nous vous réservions une table au restaurant ou une visite guidée de la ville. Bon séjour !"
        ]
    },
    university: {
        beginner: [
            "Bonjour. C'est le bureau des inscriptions ?",
            "Avez-vous votre carte d'étudiant ?",
            "Quel est votre nom de famille ?",
            "D'accord, le cours commence à 10h.",
            "La bibliothèque est à côté."
        ],
        intermediate: [
            "Bonjour. Comment puis-je vous renseigner concernant votre inscription ?",
            "Il manque un document dans votre dossier. Avez-vous apporté votre attestation de bourse ?",
            "Vos cours magistraux auront lieu dans l'amphithéâtre B, et les travaux dirigés dans le bâtiment C.",
            "N'oubliez pas que vous devez valider votre inscription pédagogique en ligne avant la fin de la semaine.",
            "Si vous cherchez la cafétéria, elle se trouve au rez-de-chaussée, juste après le hall principal."
        ],
        advanced: [
            "Bonjour. Bienvenue au secrétariat de la faculté des lettres. Vous venez pour finaliser votre dossier d'inscription administrative ?",
            "Laissez-moi vérifier votre dossier sur notre plateforme. Il semblerait que vous n'ayez pas encore fourni votre certificat de responsabilité civile pour l'année en cours.",
            "Pour le choix de vos options, vous avez jusqu'au 15 septembre pour vous décider. Je vous conseille d'assister aux premiers cours pour voir ce qui vous intéresse le plus.",
            "Votre emploi du temps définitif sera disponible sur l'intranet de l'université d'ici vendredi. Assurez-vous d'avoir bien activé vos identifiants de connexion.",
            "Sachez que l'université propose de nombreuses associations étudiantes et des activités sportives si vous souhaitez vous y inscrire. Vous trouverez toutes les informations sur les panneaux d'affichage."
        ]
    },
    interview: {
        beginner: [
            "Bonjour, asseyez-vous je vous en prie.",
            "Pouvez-vous vous présenter ?",
            "Pourquoi voulez-vous ce travail ?",
            "Quelles sont vos qualités ?",
            "Avez-vous des questions ?"
        ],
        intermediate: [
            "Bonjour. Merci d'être venu aujourd'hui pour cet entretien. Avez-vous trouvé nos locaux facilement ?",
            "Pourriez-vous me résumer votre parcours professionnel et vos expériences précédentes ?",
            "Pourquoi avez-vous choisi de postuler chez nous plutôt que chez un de nos concurrents ?",
            "Où vous voyez-vous dans cinq ans en termes de développement de carrière ?",
            "Quelles sont, selon vous, vos principales faiblesses et comment y faites-vous face ?"
        ],
        advanced: [
            "Bonjour, je suis le directeur des ressources humaines. Je vous remercie du temps que vous nous accordez aujourd'hui. Installez-vous confortablement.",
            "J'ai lu votre CV avec beaucoup d'attention et votre profil me semble particulièrement intéressant. Pourrions-nous approfondir votre dernière expérience en gestion de projet ?",
            "Notre entreprise est en pleine transformation digitale. Comment pensez-vous pouvoir contribuer à cette dynamique avec vos compétences actuelles ?",
            "Donnez-moi un exemple d'une situation difficile que vous avez rencontrée avec un collègue ou un client, et expliquez-moi comment vous l'avez gérée.",
            "Avant de conclure, aimeriez-vous aborder un point particulier que nous n'aurions pas évoqué, ou avez-vous des questions sur les prochaines étapes du processus de recrutement ?"
        ]
    },
    travel: {
        beginner: [
            "Excusez-moi, je cherche la gare.",
            "Continuez tout droit.",
            "Tournez à gauche après le feu.",
            "C'est à environ 10 minutes à pied.",
            "De rien, bonne journée !"
        ],
        intermediate: [
            "Pardon de vous déranger. Savez-vous où se trouve la station de métro la plus proche ?",
            "Pour aller au musée du Louvre, prenez la ligne 1 en direction de La Défense et descendez à l'arrêt Palais Royal.",
            "Si vous marchez jusqu'au bout de cette rue, vous verrez la place. C'est juste derrière la cathédrale.",
            "Faites attention, il y a des travaux sur le pont, il vaut mieux prendre la rue parallèle pour éviter les détours.",
            "Vous avez l'air perdu, voulez-vous que je vous montre le chemin sur votre plan ?"
        ],
        advanced: [
            "Bonjour ! Je vois que vous cherchez votre chemin. Puis-je vous aider à vous repérer dans le quartier ?",
            "Pour vous rendre au château, le plus simple est de longer la rivière jusqu'au deuxième pont. Traversez-le, puis prenez la rue pavée qui monte sur votre droite.",
            "Attention, le billet que vous venez d'acheter n'est valable que pour le réseau de bus intra-muros. Si vous souhaitez vous rendre en banlieue, il faudra prendre un ticket différent au guichet.",
            "Si vous avez un peu de temps devant vous, je vous recommande vivement de passer par les petits jardins botaniques qui sont sur la route, c'est un endroit magnifique et méconnu des touristes.",
            "Je vous en prie, c'est tout naturel. Profitez bien de votre séjour et n'hésitez pas à goûter les spécialités de la région dans la petite boulangerie au coin de la rue !"
        ]
    },
    // Default fallback
    default: {
        beginner: [
            "Bonjour ! Comment puis-je vous aider ?",
            "Je ne comprends pas bien.",
            "Pouvez-vous répéter ?"
        ],
        intermediate: [
            "Excusez-moi, pourriez-vous reformuler votre question ?",
            "Je suis là pour vous aider, n'hésitez pas à me dire ce dont vous avez besoin.",
            "D'accord, je prends note de votre demande."
        ],
        advanced: [
            "Je vous écoute attentivement. Pourriez-vous m'apporter quelques précisions supplémentaires afin que je puisse vous répondre au mieux ?",
            "C'est un point très intéressant. Laissez-moi vérifier les informations dont je dispose avant de vous répondre.",
            "Je suis désolé, il semblerait que je ne sois pas en mesure de traiter cette requête dans l'immédiat. Souhaitez-vous explorer un autre sujet ?"
        ]
    }
};

// DOM Elements
const screens = {
    login: document.getElementById('login-screen'),
    scenario: document.getElementById('scenario-screen'),
    chat: document.getElementById('chat-screen'),
    stats: document.getElementById('stats-screen')
};

const header = document.getElementById('main-header');
const loginForm = document.getElementById('login-form');
const navScenarios = document.getElementById('nav-scenarios');
const navStats = document.getElementById('nav-stats');
const navLogout = document.getElementById('nav-logout');

// ====== Initialization ======
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    if (state.user) {
        showScreen('scenario');
    } else {
        showScreen('login');
    }
    setupEventListeners();
});

function loadState() {
    const saved = localStorage.getItem('francify_state');
    if (saved) {
        const parsed = JSON.parse(saved);
        state.user = parsed.user;
        state.stats = parsed.stats || state.stats;
    }
}

function saveState() {
    localStorage.setItem('francify_state', JSON.stringify(state));
}

// ====== Navigation ======
function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active', 'hidden'));
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
    
    screens[screenName].classList.remove('hidden');
    
    // Trigger animations
    void screens[screenName].offsetWidth;
    screens[screenName].classList.add('active');

    if (screenName === 'login') {
        header.classList.add('hidden');
    } else {
        header.classList.remove('hidden');
        updateNavButtons(screenName);
    }

    if (screenName === 'stats') {
        renderStats();
    }
}

function updateNavButtons(activeScreen) {
    navScenarios.classList.remove('active');
    navStats.classList.remove('active');
    
    if (activeScreen === 'scenario' || activeScreen === 'chat') {
        navScenarios.classList.add('active');
    } else if (activeScreen === 'stats') {
        navStats.classList.add('active');
    }
}

// ====== Event Listeners ======
function setupEventListeners() {
    // Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        state.user = { email };
        saveState();
        showScreen('scenario');
    });

    // Navigation
    navScenarios.addEventListener('click', () => showScreen('scenario'));
    navStats.addEventListener('click', () => showScreen('stats'));
    navLogout.addEventListener('click', () => {
        state.user = null;
        saveState();
        showScreen('login');
    });

    // Scenario Selection
    document.querySelectorAll('.scenario-card').forEach(card => {
        card.addEventListener('click', () => {
            state.currentScenario = card.dataset.scenario;
            state.difficulty = document.getElementById('difficulty-select').value;
            
            // UI Updates for chat
            document.getElementById('current-scenario-title').innerText = card.querySelector('h3').innerText;
            
            // Translate difficulty for badge
            let diffBadge = 'Débutant';
            if (state.difficulty === 'intermediate') diffBadge = 'Intermédiaire';
            if (state.difficulty === 'advanced') diffBadge = 'Avancé';
            document.getElementById('current-difficulty-badge').innerText = diffBadge;
            
            initChat();
            showScreen('chat');
        });
    });

    // Chat
    document.getElementById('back-to-scenarios').addEventListener('click', () => {
        // Increment stats on leaving
        state.stats.conversations += 1;
        state.stats.learningTimeMin += 5; // mock 5 min per session
        saveState();
        showScreen('scenario');
    });

    document.getElementById('btn-send').addEventListener('click', handleSendMessage);
    document.getElementById('chat-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });

    document.getElementById('close-feedback').addEventListener('click', () => {
        document.getElementById('grammar-feedback').classList.add('hidden');
    });

    // Voice
    document.getElementById('btn-mic').addEventListener('click', toggleVoiceRecognition);
}

// ====== Chat Logic ======
let chatHistory = [];
let aiTurnIndex = 0;

function initChat() {
    document.getElementById('chat-messages').innerHTML = '';
    chatHistory = [];
    aiTurnIndex = 0;
    document.getElementById('grammar-feedback').classList.add('hidden');
    document.getElementById('chat-input').value = '';
    
    // AI starts
    setTimeout(() => {
        const greeting = getMockAiResponse();
        appendMessage(greeting, 'ai');
    }, 500);
}

function handleSendMessage() {
    const inputEl = document.getElementById('chat-input');
    const msg = inputEl.value.trim();
    if (!msg) return;

    // User message
    appendMessage(msg, 'user');
    inputEl.value = '';

    // Check Grammar
    checkGrammar(msg);

    // AI Response (Mock API Call)
    setTimeout(() => {
        // --- OPENAI API INTEGRATION PLACEHOLDER ---
        /*
        To use real OpenAI API via a backend proxy:
        fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                scenario: state.currentScenario, 
                difficulty: state.difficulty,
                message: msg,
                history: chatHistory 
            })
        })
        .then(res => res.json())
        .then(data => appendMessage(data.reply, 'ai'))
        .catch(err => console.error(err));
        */
        
        // MVP: Use mock response
        const aiResponse = getMockAiResponse();
        appendMessage(aiResponse, 'ai');
    }, 1000);
}

function appendMessage(text, sender) {
    const chatMsgs = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.classList.add('message', sender);
    div.innerText = text;
    chatMsgs.appendChild(div);
    
    // Auto scroll to bottom
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
    
    chatHistory.push({ role: sender, content: text });
    
    if (sender === 'user') {
        state.stats.score += 10;
        saveState();
    }
}

function getMockAiResponse() {
    const scenarioData = mockResponses[state.currentScenario] || mockResponses.default;
    const diffData = scenarioData[state.difficulty] || scenarioData['beginner'] || mockResponses.default;
    
    const response = diffData[aiTurnIndex % diffData.length];
    aiTurnIndex++;
    return response || "Désolé, je ne comprends pas. (Mock fallback)";
}

// ====== Grammar Checker ======
function checkGrammar(text) {
    for (const rule of grammarRules) {
        if (rule.pattern.test(text)) {
            // Show Feedback Modal
            const fb = document.getElementById('grammar-feedback');
            document.getElementById('fb-original').innerText = text;
            document.getElementById('fb-suggestion').innerText = rule.correction;
            document.getElementById('fb-explanation').innerText = rule.explanation;
            
            fb.classList.remove('hidden');
            
            // Save mistake
            state.stats.mistakes.unshift({
                original: text,
                correction: rule.correction,
                explanation: rule.explanation,
                date: new Date().toISOString()
            });
            // Keep only recent 10
            if(state.stats.mistakes.length > 10) state.stats.mistakes.pop();
            saveState();
            
            // Auto hide after 8 seconds
            setTimeout(() => {
                if(!fb.classList.contains('hidden')) {
                    fb.classList.add('hidden');
                }
            }, 8000);
            
            break; // Only show one rule at a time
        }
    }
}

// ====== Web Speech API (Voice) ======
let recognition;
let isRecording = false;

function toggleVoiceRecognition() {
    const micBtn = document.getElementById('btn-mic');
    const inputEl = document.getElementById('chat-input');
    
    if (isRecording) {
        if(recognition) recognition.stop();
        return;
    }

    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert("Votre navigateur ne supporte pas la reconnaissance vocale. (Your browser doesn't support speech recognition).");
        return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRec();
    recognition.lang = 'fr-FR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = function() {
        isRecording = true;
        micBtn.classList.add('recording');
        inputEl.placeholder = "Écoute en cours... (Listening...)";
    };

    recognition.onresult = function(event) {
        const speechResult = event.results[0][0].transcript;
        inputEl.value = speechResult;
        // Optionally auto-send: handleSendMessage();
    };

    recognition.onspeechend = function() {
        recognition.stop();
    };

    recognition.onend = function() {
        isRecording = false;
        micBtn.classList.remove('recording');
        inputEl.placeholder = "Tapez votre message en français...";
    };

    recognition.onerror = function(event) {
        console.error("Speech recognition error:", event.error);
        isRecording = false;
        micBtn.classList.remove('recording');
        inputEl.placeholder = "Erreur de micro. Réessayez.";
    };

    recognition.start();
}

// ====== Stats UI ======
function renderStats() {
    document.getElementById('stat-conv-count').innerText = state.stats.conversations;
    document.getElementById('stat-time').innerText = `${state.stats.learningTimeMin} min`;
    document.getElementById('stat-score').innerText = state.stats.score;

    // Render Mistakes
    const mistakesList = document.getElementById('mistakes-list');
    mistakesList.innerHTML = '';
    
    if (state.stats.mistakes.length === 0) {
        mistakesList.innerHTML = '<li><p>Aucune erreur ! (No mistakes yet!)</p></li>';
    } else {
        state.stats.mistakes.forEach(m => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div><span class="err-orig"><i class="fa-solid fa-xmark"></i> ${m.original}</span></div>
                <div><span class="err-corr"><i class="fa-solid fa-check"></i> ${m.correction}</span></div>
                <div style="font-size: 0.85rem; color: #7f8c8d; margin-top: 4px;">${m.explanation}</div>
            `;
            mistakesList.appendChild(li);
        });
    }

    // Mock Weekly Chart (CSS based)
    const chart = document.getElementById('weekly-chart');
    chart.innerHTML = '';
    const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    // Generate some mock data for the week, with the last day slightly dynamic based on score
    const mockData = [20, 45, 10, 80, 50, 0, Math.min(100, (state.stats.score % 50) + 20)];
    
    days.forEach((day, index) => {
        const height = mockData[index];
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${height}%`;
        bar.innerHTML = `<span>${day}</span>`;
        chart.appendChild(bar);
    });
}
