// AI Chat Service — local simulation (replace with backend API in production)

class FIRChatBot {
  constructor() {
    this.reset();
  }

  reset() {
    this.collectedInfo = {};
    this.conversationHistory = [];
    this.questionIndex = 0;
    this.isComplete = false;
    this.language = "te-IN";
  }

  setLanguage(lang) {
    this.language = lang;
  }

  _getQuestions() {
    const isTelugu = this.language === "te-IN";
    return [
      {
        key: "complainantName",
        question: isTelugu
          ? "నమస్కారం! నేను మీకు FIR ఫైల్ చేయడంలో సహాయం చేస్తాను. దయచేసి మీ పూర్తి పేరు చెప్పండి."
          : "Hello! I'm here to help you file an FIR. I'll guide you through the process step by step. Could you please tell me your full name?",
      },
      {
        key: "complainantAddress",
        question: isTelugu
          ? "ధన్యవాదాలు. దయచేసి మీ పూర్తి చిరునామా చెప్పండి."
          : "Thank you. Could you please provide your complete address?",
      },
      {
        key: "complainantPhone",
        question: isTelugu
          ? "మీ ఫోన్ నంబర్ చెప్పండి."
          : "What is your phone number?",
      },
      {
        key: "incidentDate",
        question: isTelugu
          ? "సంఘటన ఎప్పుడు జరిగింది? తేదీ చెప్పండి."
          : "When did the incident happen? Please provide the date.",
      },
      {
        key: "incidentTime",
        question: isTelugu
          ? "సంఘటన ఏ సమయంలో జరిగింది?"
          : "What time did the incident occur?",
      },
      {
        key: "incidentLocation",
        question: isTelugu
          ? "సంఘటన ఎక్కడ జరిగింది? పూర్తి ప్రదేశం చెప్పండి."
          : "Where did the incident take place? Please provide the full location.",
      },
      {
        key: "incidentDescription",
        question: isTelugu
          ? "ఏమి జరిగిందో వివరంగా చెప్పండి. మీ సమయం తీసుకోండి."
          : "Please describe in detail what happened. Take your time.",
      },
      {
        key: "accusedDescription",
        question: isTelugu
          ? "నిందితుడి గురించి తెలిస్తే వివరాలు చెప్పండి. తెలియకపోతే 'తెలియదు' అని చెప్పండి."
          : "Can you describe the accused? If unknown, say 'unknown'.",
      },
      {
        key: "witnessDetails",
        question: isTelugu
          ? "సాక్షులు ఉంటే వారి వివరాలు చెప్పండి. లేకపోతే 'లేరు' అని చెప్పండి."
          : "Were there any witnesses? If none, say 'none'.",
      },
      {
        key: "evidenceDetails",
        question: isTelugu
          ? "ఏదైనా సాక్ష్యాలు ఉన్నాయా? ఫోటోలు, వీడియోలు, డాక్యుమెంట్లు? లేకపోతే 'లేవు' అని చెప్పండి."
          : "Do you have any evidence? Photos, videos, documents? If none, say 'none'.",
      },
    ];
  }

  getGreeting() {
    const questions = this._getQuestions();
    const q = questions[0].question;
    this.questionIndex = 1;
    this.conversationHistory.push({ role: "assistant", content: q });
    return { message: q, firReport: null, isComplete: false };
  }

  getNextResponse(userMessage) {
    this.conversationHistory.push({ role: "user", content: userMessage });

    const questions = this._getQuestions();

    // Store previous answer
    if (this.questionIndex > 0 && this.questionIndex <= questions.length) {
      const prevQ = questions[this.questionIndex - 1];
      this.collectedInfo[prevQ.key] = userMessage;
    }

    // All done?
    if (this.questionIndex >= questions.length) {
      this.isComplete = true;
      return this._generateFIR();
    }

    const nextQ = questions[this.questionIndex];
    this.questionIndex++;
    this.conversationHistory.push({ role: "assistant", content: nextQ.question });

    return { message: nextQ.question, firReport: null, isComplete: false };
  }

  _generateFIR() {
    const now = new Date();
    const firNumber = `FIR-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`;

    const report = {
      firNumber,
      filingDate: now.toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }),
      filingTime: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      ...this.collectedInfo,
    };

    const isTelugu = this.language === "te-IN";
    const msg = isTelugu
      ? "అన్ని వివరాలు అందించినందుకు ధన్యవాదాలు. మీ FIR రిపోర్ట్ సిద్ధంగా ఉంది. దయచేసి సరిచూసుకోండి."
      : "Thank you for providing all the details. Your FIR report is ready. Please review it below.";

    this.conversationHistory.push({ role: "assistant", content: msg });
    return { message: msg, firReport: report, isComplete: true };
  }
}

export const chatBot = new FIRChatBot();
export default FIRChatBot;
