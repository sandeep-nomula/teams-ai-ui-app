export interface Question {
    id: string;
    text: string;
    timestamp: Date;
}

export interface Answer {
    questionId: string;
    text: string;
    confidence: number;
}

export interface AIResponse {
    answers: Answer[];
    question: Question;
}

export interface QAPair {
    question: string;
    answer: string;
}