import { WordFormationIF } from "../Interfaces/QuizIFs";


const WordFormation1: WordFormationIF = {
    questionType: 3,
    question: "Garlic, a member of the Liliacaea family which also includes onions, is __________ used in cooking all around the world.",
    answer: "commonly",
    keyword: "Common"
};

const WordFormation2: WordFormationIF = {
    questionType: 3,
    question: "China is currently the largest __________ of garlic.",
    answer: "producer",
    keyword: "Product"
};

const WordFormation3: WordFormationIF = {
    questionType: 3,
    question: "The forefather of antibiotic medicine, Louis Pasteur, claimed garlic was as __________ as penicillin in treating infections.",
    answer: "effective",
    keyword: "Effect"
};

const WordFormation4: WordFormationIF = {
    questionType: 3,
    question: "Modern-day __________ have proved that garlic can indeed kill bacteria and even some viruses.",
    answer: "sientists",
    keyword: "Science"
};

const WordFormation5: WordFormationIF = {
    questionType: 3,
    question: "In addition, some doctors believe that garlic can reduce blood __________.",
    answer: "pressure",
    keyword: "Press"
};


export const wordFormationDB: WordFormationIF[] = [
    WordFormation1,
    WordFormation2,
    WordFormation3,
    WordFormation4,
    WordFormation5
];