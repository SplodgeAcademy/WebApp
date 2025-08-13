export interface QuizIF {
    type: string,
    subType?: string,
    MCQuestions: MultipleChoiceIF [],
    OCQuestions: OpenClozeIF [],
    WFQuestions: WordFormationIF [],
    KTQuestions: KeywordTransformationIF []
};


export interface MultipleChoiceIF {
    questionType: number,
    question: string,
    a: string,
    b: string,
    c: string,
    d: string,
    answerOption: number,
    answer: string
};


export interface OpenClozeIF {
    questionType: number,
    question: string,
    answer: string
};


export interface WordFormationIF {
    questionType: number,
    question: string,
    answer: string,
    keyword: string
};


export interface KeywordTransformationIF {
    questionType: number,
    question: string,
    answer: string,
    keyword: string,
    prompt: string
};
