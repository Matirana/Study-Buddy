/**
 * Study Buddy - Flashcards Page Localization Engine (i18n.js)
 */

const translations = {
    en: {
        brand: "Study Buddy",
        home: "Home",
        planner: "Planner",
        analytics: "Analytics",
        flashcards: "Flashcards",
        focus: "Focus Hub",
        library: "Library",
        peerSync: "Peer Sync",
        
        flashcardModuleBadge: "Intelligent Study Modules",
        flashcardsMainTitle: "Advanced Learning Suite",
        flashcardsMainDesc: "Switch between Flashcard Recall, AI Auto-Generator, and Exam Simulation mode.",
        tabFlashcards: "Flashcards",
        tabAiGenerator: "AI Generator",
        tabQuizMode: "Quiz Mode",
        
        catAll: "All Decks",
        catIt: "IT & Systems",
        catUi: "UI/UX Design",
        catCog: "Cognitive Science",
        
        deckMasteryLabel: "DECK MASTERY",
        cardQuestionBadge: "Question",
        cardAnswerBadge: "Answer & Explanation",
        clickRevealAnswer: "Click card to reveal answer",
        clickFlipBack: "Click card to flip back",
        
        btnRateHard: "Hard (1d)",
        btnRateGood: "Good (3d)",
        btnRateEasy: "Easy (7d)",
        btnPrev: "Prev",
        btnNewCard: "New Card",
        btnNext: "Next",
        
        studyGuideTitle: "Study Guide & Tips",
        selectedAllCat: "Selected: All Categories",
        studyGuideDesc: "Select a category tab above to view tailored formulas and active revision advice.",
        coreFocusArea: "Core Focus Area",
        coreFocusText: "Review flashcards daily in 15-minute intervals using active recall.",
        sm2Active: "SM-2 Repetition Active",
        xpEnabled: "XP Enabled",
        
        aiParserTitle: "AI Lecture Note Parser",
        aiParserDesc: "Paste your lecture notes, chapter summary, or research text below. Our AI assistant will instantly extract key Q&A flashcards for you.",
        targetCategoryLabel: "Target Category",
        pasteNotesLabel: "Paste Notes / Article Text",
        aiNotesPlaceholder: "e.g. The System Usability Scale (SUS) is a 10-item questionnaire giving a global view of subjective assessments of usability...",
        generateFlashcardsBtn: "Generate Flashcards",
        
        quizSimulatorTitle: "Knowledge Check Simulator",
        quizSimulatorDesc: "Test your mastery across your current flashcard deck with instant scoring and XP rewards.",
        startQuizBtn: "Start Quiz Session",
        timedModeBadge: "Timed Mode",
        quizCompletedTitle: "Quiz Completed!",
        tryAgainBtn: "Try Again",
        
        modalNewCardTitle: "Create New Flashcard",
        modalCatLabel: "Subject Category",
        modalQuestionLabel: "Question / Concept",
        modalQuestionPlaceholder: "e.g. What is System Usability Scale (SUS) ?",
        modalAnswerLabel: "Answer / Explanation",
        modalAnswerPlaceholder: "e.g. A 10-item scale giving global assessment of usability.",
        modalSaveBtn: "Save Flashcard",

        // Default Flashcard Questions & Answers Keys
        card1Q: "What is the industry average score for the System Usability Scale (SUS)?",
        card1A: "68 out of 100.",
        card2Q: "What frontend framework is used across Study Buddy?",
        card2A: "Bootstrap 5.3 with custom CSS variables.",
        card3Q: "What cognitive learning technique do flashcards support?",
        card3A: "Active Recall and Spaced Repetition."
    },
    
    bn: {
        brand: "স্টাডি বাডি",
        home: "হোম",
        planner: "প্ল্যানার",
        analytics: "অ্যানালিটিক্স",
        flashcards: "ফ্ল্যাশকার্ড",
        focus: "ফোকাস হাব",
        library: "লাইব্রেরি",
        peerSync: "পিয়ার সিঙ্ক",
        
        flashcardModuleBadge: "বুদ্ধিমান অধ্যয়ন মডিউল",
        flashcardsMainTitle: "উন্নত লার্নিং স্যুট",
        flashcardsMainDesc: "ফ্ল্যাশকার্ড রিকল, এআই অটো-জেনারেটর এবং পরীক্ষা সিমুলেশন মোডের মধ্যে স্যুইচ করুন।",
        tabFlashcards: "ফ্ল্যাশকার্ড",
        tabAiGenerator: "এআই জেনারেটর",
        tabQuizMode: "কুইজ মোড",
        
        catAll: "সকল ডেক",
        catIt: "আইটি এবং সিস্টেমস",
        catUi: "ইউআই/ইউএক্স ডিজাইন",
        catCog: "কগনিটিভ সায়েন্স",
        
        deckMasteryLabel: "ডেক মাস্টারি",
        cardQuestionBadge: "প্রশ্ন",
        cardAnswerBadge: "উত্তর ও ব্যাখ্যা",
        clickRevealAnswer: "উত্তর দেখতে কার্ডে ক্লিক করুন",
        clickFlipBack: "ফিরে যেতে কার্ডে ক্লিক করুন",
        
        btnRateHard: "কঠিন (১ দিন)",
        btnRateGood: "ভালো (৩ দিন)",
        btnRateEasy: "সহজ (৭ দিন)",
        btnPrev: "পূর্ববর্তী",
        btnNewCard: "নতুন কার্ড",
        btnNext: "পরবর্তী",
        
        studyGuideTitle: "অধ্যয়ন গাইড এবং টিপস",
        selectedAllCat: "নির্বাচিত: সমস্ত বিভাগ",
        studyGuideDesc: "উপযুক্ত সূত্র এবং সক্রিয় রিভিশন পরামর্শ দেখতে উপরে একটি বিভাগ ট্যাব নির্বাচন করুন।",
        coreFocusArea: "মূল ফোকাস এলাকা",
        coreFocusText: "সক্রিয় রিকল ব্যবহার করে ১৫ মিনিটের ব্যবধানে প্রতিদিন ফ্ল্যাশকার্ড পর্যালোচনা করুন।",
        sm2Active: "এসএম-২ রিপিটেশন সক্রিয়",
        xpEnabled: "এক্সপি সক্রিয়",
        
        aiParserTitle: "এআই লেকচার নোট পার্সার",
        aiParserDesc: "নিচে আপনার লেকচার নোট, অধ্যায়ের সারাংশ বা গবেষণা টেক্সট পেস্ট করুন। আমাদের এআই সহকারী তাৎক্ষণিকভাবে আপনার জন্য মূল প্রশ্ন-উত্তর ফ্ল্যাশকার্ড বের করে দেবে।",
        targetCategoryLabel: "লক্ষ্য বিভাগ",
        pasteNotesLabel: "নোট / নিবন্ধের পাঠ্য পেস্ট করুন",
        aiNotesPlaceholder: "যেমন: সিস্টেম ইউসু্যাবিলিটি স্কেল (SUS) হলো একটি ১০-আইটেমের প্রশ্নমালা...",
        generateFlashcardsBtn: "ফ্ল্যাশকার্ড তৈরি করুন",
        
        quizSimulatorTitle: "নলেজ চেক সিমুলেটর",
        quizSimulatorDesc: "তাৎক্ষণিক স্কোরিং এবং এক্সপি পুরষ্কার সহ আপনার বর্তমান ফ্ল্যাশকার্ড ডেকের উপর আপনার দক্ষতা পরীক্ষা করুন।",
        startQuizBtn: "কুইজ সেশন শুরু করুন",
        timedModeBadge: "নির্দিষ্ট সময়ের মোড",
        quizCompletedTitle: "কুইজ সম্পন্ন হয়েছে!",
        tryAgainBtn: "আবার চেষ্টা করুন",
        
        modalNewCardTitle: "নতুন ফ্ল্যাশকার্ড তৈরি করুন",
        modalCatLabel: "বিষয় বিভাগ",
        modalQuestionLabel: "প্রশ্ন / ধারণা",
        modalQuestionPlaceholder: "যেমন: সিস্টেম ইউসু্যাবিলিটি স্কেল (SUS) কী?",
        modalAnswerLabel: "উত্তর / ব্যাখ্যা",
        modalAnswerPlaceholder: "যেমন: ব্যবহারযোগ্যতার বৈশ্বিক মূল্যায়ন প্রদানকারী একটি ১০-আইটেম স্কেল।",
        modalSaveBtn: "ফ্ল্যাশকার্ড সংরক্ষণ করুন",

        card1Q: "সিস্টেম ইউসু্যাবিলিটি স্কেল (SUS)-এর জন্য শিল্প গড় স্কোর কত?",
        card1A: "১০০ এর মধ্যে ৬৮।",
        card2Q: "স্টাডি বাডিতে কোন ফ্রন্টএন্ড ফ্রেমওয়ার্ক ব্যবহার করা হয়েছে?",
        card2A: "কাস্টম সিএসএস ভেরিয়েবল সহ বুটস্ট্র্যাপ ৫.৩।",
        card3Q: "ফ্ল্যাশকার্ড কোন জ্ঞানীয় শেখার কৌশল সমর্থন করে?",
        card3A: "সক্রিয় রিকল এবং স্পেসড রিপিটেশন।"
    },
    
    ur: {
        brand: "اسڈی بڈی",
        home: "ہوم",
        planner: "پلینر",
        analytics: "تجزیات",
        flashcards: "فلیش کارڈز",
        focus: "فوکس حب",
        library: "لائبریری",
        peerSync: "پیر سنک",
        
        flashcardModuleBadge: "ذہین مطالعہ کے ماڈیولز",
        flashcardsMainTitle: "جدید لرننگ سوٹ",
        flashcardsMainDesc: "فلیش کارڈ ریکال، AI آٹو جنریٹر، اور امتحان کے موڈ کے درمیان سوئچ کریں۔",
        tabFlashcards: "فلیش کارڈز",
        tabAiGenerator: "AI جنریٹر",
        tabQuizMode: "کوئز موڈ",
        
        catAll: "تمام ڈیکس",
        catIt: "آئی ٹی اور سسٹمز",
        catUi: "UI/UX ڈیزائن",
        catCog: "کوگنیٹو سائنس",
        
        deckMasteryLabel: "ڈیک مہارت",
        cardQuestionBadge: "سوال",
        cardAnswerBadge: "جواب اور وضاحت",
        clickRevealAnswer: "جواب دیکھنے کے لیے کارڈ پر کلک کریں",
        clickFlipBack: "واپس پلٹنے کے لیے کارڈ پر کلک کریں",
        
        btnRateHard: "مشکل (1 دن)",
        btnRateGood: "اچھا (3 دن)",
        btnRateEasy: "آسان (7 دن)",
        btnPrev: "پچھلا",
        btnNewCard: "نیا کارڈ",
        btnNext: "اگلا",
        
        studyGuideTitle: "مطالعہ گائیڈ اور تجاویز",
        selectedAllCat: "منتخب کردہ: تمام زمرے",
        studyGuideDesc: "متعلقہ فارمولے اور تجاویز دیکھنے کے لیے اوپر کوئی زمرہ منتخب کریں۔",
        coreFocusArea: "بنیادی توجہ کا علاقہ",
        coreFocusText: "فعال یادداشت کا استعمال کرتے ہوئے روزانہ 15 منٹ کے وقفے میں فلیش کارڈز کا جائزہ لیں۔",
        sm2Active: "SM-2 تکرار فعال",
        xpEnabled: "XP فعال",
        
        aiParserTitle: "AI لیکچر نوٹ پارسر",
        aiParserDesc: "نیچے اپنے لیکچر نوٹس یا خلاصہ چسپاں کریں۔ ہمارا AI اسسٹنٹ آپ کے لیے فوری طور پر اہم سوال و جواب کے فلیش کارڈز تیار کر دے گا۔",
        targetCategoryLabel: "ہدف کا زمرہ",
        pasteNotesLabel: "نوٹس / مضمون کا متن چسپاں کریں",
        aiNotesPlaceholder: "مثال کے طور پر: سسٹم Usability Scale (SUS) ایک 10 آئٹم کا سوالنامہ ہے...",
        generateFlashcardsBtn: "فلیش کارڈز بنائیں",
        
        quizSimulatorTitle: "نالج چیک سمیلیٹر",
        quizSimulatorDesc: "فوری اسکورنگ اور XP انعامات کے ساتھ اپنے فلیش کارڈ ڈیک پر اپنی مہارت کی جانچ کریں۔",
        startQuizBtn: "کوئز سیشن شروع کریں",
        timedModeBadge: "ٹائمڈ موڈ",
        quizCompletedTitle: "کوئز مکمل ہو گیا!",
        tryAgainBtn: "دوبارہ کوشش کریں",
        
        modalNewCardTitle: "نیا فلیش کارڈ بنائیں",
        modalCatLabel: "موضوع کا زمرہ",
        modalQuestionLabel: "سوال / تصور",
        modalQuestionPlaceholder: "مثال کے طور پر: سسٹم Usability Scale (SUS) کیا ہے؟",
        modalAnswerLabel: "جواب / وضاحت",
        modalAnswerPlaceholder: "مثال کے طور پر: استعمال کی اہلیت کا عالمی جائزہ دینے والا ایک 10 آئٹم سکیل۔",
        modalSaveBtn: "فلیش کارڈ محفوظ کریں",

        card1Q: "سسٹم Usability Scale (SUS) کے لیے انڈسٹری کا اوسط اسکور کیا ہے؟",
        card1A: "100 میں سے 68۔",
        card2Q: "Study Buddy میں کون سا فرنٹ اینڈ فریم ورک استعمال ہوتا ہے؟",
        card2A: "کسٹم CSS ویری ایبلز کے ساتھ Bootstrap 5.3۔",
        card3Q: "فلیش کارڈز سیکھنے کی کون سی علمی تکنیک کی حمایت کرتے ہیں؟",
        card3A: "فعال یادداشت اور وقفہ دار تکرار۔"
    },
    
    es: {
        brand: "Study Buddy",
        home: "Inicio",
        planner: "Planificador",
        analytics: "Analítica",
        flashcards: "Tarjetas",
        focus: "Centro de Enfoque",
        library: "Biblioteca",
        peerSync: "Sincronización",
        
        flashcardModuleBadge: "Módulos de Estudio Inteligentes",
        flashcardsMainTitle: "Suite de Aprendizaje Avanzado",
        flashcardsMainDesc: "Alterna entre Recuperación de Tarjetas, Generador Automático de IA y Simulación de Exámenes.",
        tabFlashcards: "Tarjetas",
        tabAiGenerator: "Generador IA",
        tabQuizMode: "Modo Quiz",
        
        catAll: "Todas las Barajas",
        catIt: "TI y Sistemas",
        catUi: "Diseño UI/UX",
        catCog: "Ciencia Cognitiva",
        
        deckMasteryLabel: "DOMINIO DE LA BARAJA",
        cardQuestionBadge: "Pregunta",
        cardAnswerBadge: "Respuesta y Explicación",
        clickRevealAnswer: "Haz clic en la tarjeta para ver la respuesta",
        clickFlipBack: "Haz clic para voltear de nuevo",
        
        btnRateHard: "Difícil (1d)",
        btnRateGood: "Bueno (3d)",
        btnRateEasy: "Fácil (7d)",
        btnPrev: "Anterior",
        btnNewCard: "Nueva Tarjeta",
        btnNext: "Siguiente",
        
        studyGuideTitle: "Guía de Estudio y Consejos",
        selectedAllCat: "Seleccionado: Todas las Categorías",
        studyGuideDesc: "Selecciona una pestaña de categoría arriba para ver fórmulas adaptadas y consejos de revisión activa.",
        coreFocusArea: "Área de Enfoque Principal",
        coreFocusText: "Revisa las tarjetas diariamente en intervalos de 15 minutos usando recuperación activa.",
        sm2Active: "Repetición SM-2 Activa",
        xpEnabled: "XP Habilitado",
        
        aiParserTitle: "Analizador de Notas por IA",
        aiParserDesc: "Pega tus notas de clase o texto de investigación abajo. Nuestra IA extraerá instantáneamente tarjetas de preguntas clave.",
        targetCategoryLabel: "Categoría Destino",
        pasteNotesLabel: "Pegar Notas / Texto del Artículo",
        aiNotesPlaceholder: "ej. La Escala de Usabilidad del Sistema (SUS) es un cuestionario de 10 elementos...",
        generateFlashcardsBtn: "Generar Tarjetas",
        
        quizSimulatorTitle: "Simulador de Comprobación de Conocimientos",
        quizSimulatorDesc: "Pon a prueba tu dominio en tu baraja actual con puntuación instantánea y recompensas de XP.",
        startQuizBtn: "Iniciar Sesión de Quiz",
        timedModeBadge: "Modo Cronometrado",
        quizCompletedTitle: "¡Quiz Completado!",
        tryAgainBtn: "Intentar de Nuevo",
        
        modalNewCardTitle: "Crear Nueva Tarjeta",
        modalCatLabel: "Categoría de Materia",
        modalQuestionLabel: "Pregunta / Concepto",
        modalQuestionPlaceholder: "ej. ¿Qué es la Escala de Usabilidad del Sistema (SUS)?",
        modalAnswerLabel: "Respuesta / Explicación",
        modalAnswerPlaceholder: "ej. Una escala de 10 elementos que ofrece una visión global de la usabilidad.",
        modalSaveBtn: "Guardar Tarjeta",

        card1Q: "¿Cuál es la puntuación promedio de la industria para la Escala de Usabilidad del Sistema (SUS)?",
        card1A: "68 de 100.",
        card2Q: "¿Qué framework frontend se utiliza en Study Buddy?",
        card2A: "Bootstrap 5.3 con variables CSS personalizadas.",
        card3Q: "¿Qué técnica de aprendizaje cognitivo admiten las tarjetas?",
        card3A: "Recuperación activa y repetición espaciada."
    },
    
    zh: {
        brand: "Study Buddy",
        home: "首页",
        planner: "计划表",
        analytics: "数据分析",
        flashcards: "闪卡",
        focus: "专注中心",
        library: "资料库",
        peerSync: "同伴同步",
        
        flashcardModuleBadge: "智能学习模块",
        flashcardsMainTitle: "高级学习套件",
        flashcardsMainDesc: "在卡片回忆、AI自动生成器和考试模拟模式之间切换。",
        tabFlashcards: "闪卡",
        tabAiGenerator: "AI生成器",
        tabQuizMode: "测验模式",
        
        catAll: "所有牌组",
        catIt: "IT与系统",
        catUi: "UI/UX设计",
        catCog: "认知科学",
        
        deckMasteryLabel: "牌组掌握度",
        cardQuestionBadge: "问题",
        cardAnswerBadge: "答案与解析",
        clickRevealAnswer: "点击卡片显示答案",
        clickFlipBack: "点击卡片翻回",
        
        btnRateHard: "困难 (1天)",
        btnRateGood: "良好 (3天)",
        btnRateEasy: "简单 (7天)",
        btnPrev: "上一个",
        btnNewCard: "新卡片",
        btnNext: "下一个",
        
        studyGuideTitle: "学习指南与提示",
        selectedAllCat: "已选择: 所有分类",
        studyGuideDesc: "选择上方的分类标签以查看定制的公式和主动复习建议。",
        coreFocusArea: "核心专注区",
        coreFocusText: "使用主动回忆法，每天以15分钟为间隔复习闪卡。",
        sm2Active: "SM-2间隔重复已激活",
        xpEnabled: "已启用经验值(XP)",
        
        aiParserTitle: "AI课堂笔记解析器",
        aiParserDesc: "在下方粘贴您的课堂笔记、章节摘要或研究文本。我们的AI助手将为您即时提取核心问答闪卡。",
        targetCategoryLabel: "目标分类",
        pasteNotesLabel: "粘贴笔记 / 文章内容",
        aiNotesPlaceholder: "例如：系统可用性量表 (SUS) 是一个包含10个项目的问卷...",
        generateFlashcardsBtn: "生成闪卡",
        
        quizSimulatorTitle: "知识检验模拟器",
        quizSimulatorDesc: "通过实时评分和经验值奖励，测试您对当前闪卡牌组的掌握程度。",
        startQuizBtn: "开始测验",
        timedModeBadge: "计时模式",
        quizCompletedTitle: "测验完成！",
        tryAgainBtn: "再试一次",
        
        modalNewCardTitle: "创建新闪卡",
        modalCatLabel: "学科分类",
        modalQuestionLabel: "问题 / 概念",
        modalQuestionPlaceholder: "例如：什么是系统可用性量表 (SUS)？",
        modalAnswerLabel: "答案 / 解析",
        modalAnswerPlaceholder: "例如：提供可用性全局评估的10项量表。",
        modalSaveBtn: "保存闪卡",

        card1Q: "系统可用性量表 (SUS) 的行业平均得分是多少？",
        card1A: "满分100分中的68分。",
        card2Q: "Study Buddy 使用了什么前端框架？",
        card2A: "带有自定义 CSS 变量的 Bootstrap 5.3。",
        card3Q: "闪卡支持什么认知学习技术？",
        card3A: "主动回忆和间隔重复。"
    }
};

function setLanguage(lang) {
    localStorage.setItem('preferredLang', lang);
    applyTranslations(lang);
}

function t(key) {
    const currentLang = localStorage.getItem('preferredLang') || 'en';
    if (translations[currentLang] && translations[currentLang][key]) {
        return translations[currentLang][key];
    }
    return translations['en'][key] || key;
}

function applyTranslations(lang) {
    const langLabel = document.getElementById('currentLangLabel');
    if (langLabel) {
        langLabel.textContent = lang.toUpperCase();
    }

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const attr = element.getAttribute('data-i18n-attr');
        const translatedText = translations[lang] && translations[lang][key] ? translations[lang][key] : translations['en'][key];
        
        if (translatedText) {
            if (attr) {
                element.setAttribute(attr, translatedText);
            } else {
                element.textContent = translatedText;
            }
        }
    });

    if (lang === 'ur') {
        document.documentElement.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
    }

    // Refresh active flashcards & guides when language changes
    if (typeof renderCard === 'function') renderCard();
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLang') || 'en';
    applyTranslations(savedLang);
});