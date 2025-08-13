import { KeywordTransformationIF } from "../Interfaces/QuizIFs";


const KeywordTransformation1: KeywordTransformationIF = {
    questionType: 4,
    question: "Joan was in favour of visiting the museum.",
    answer: "a good idea to go",
    keyword: "Idea",
    prompt: "Joan thought it would be ______________ to the museum."
};

const KeywordTransformation2: KeywordTransformationIF = {
    questionType: 4,
    question: "Arthur has the talent to become a concert pianist.",
    answer: "talented that he",
    keyword: "That",
    prompt: "Arthur is so ______________ could become a concert pianist."
};

const KeywordTransformation3: KeywordTransformationIF = {
    questionType: 4,
    question: "'Do you know when the match starts, Sally?' asked Mary.",
    answer: "if she knew what",
    keyword: "If",
    prompt: "Mary asked Sally ______________ time the match started."
};

const KeywordTransformation4: KeywordTransformationIF = {
    questionType: 4,
    question: "Everyone says that the band is planning to go on a world tour next year.",
    answer: "is said to be",
    keyword: "Said",
    prompt: "The band ______________ planning to go on a world tour next year."
};

const KeywordTransformation5: KeywordTransformationIF = {
    questionType: 4,
    question: "I'd prefer not to cancel the meeting.",
    answer: "not call off",
    keyword: "Call",
    prompt: "I'd rather ______________ the meeting."
};


export const keywordTransformationDB: KeywordTransformationIF[] = [
    KeywordTransformation1,
    KeywordTransformation2,
    KeywordTransformation3,
    KeywordTransformation4,
    KeywordTransformation5
];