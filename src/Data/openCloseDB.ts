import { OpenClozeIF } from "../Interfaces/QuizIFs";


const OpenCloze1: OpenClozeIF = {
    questionType: 2,
    question: "I work __________ a motorbike stunt rider - that is, I do tricks on my motorbike at shows.",
    answer: "as"
};

const OpenCloze2: OpenClozeIF = {
    questionType: 2,
    question: "The Le Mans race track in France was __________ I first saw some guys doing motorbike stunts.",
    answer: "where"
};

const OpenCloze3: OpenClozeIF = {
    questionType: 2,
    question: "I have a degree __________ mechanical engineering.",
    answer: "in"
};

const OpenCloze4: OpenClozeIF = {
    questionType: 2,
    question: "I never feel in __________ kind of danger because I'm very experienced.",
    answer: "any"
};

const OpenCloze5: OpenClozeIF = {
    questionType: 2,
    question: "Columbus didn't succeed __________ finding the Spice Islands.",
    answer: "in"
};


export const openClozeDB: OpenClozeIF[] = [
    OpenCloze1,
    OpenCloze2,
    OpenCloze3,
    OpenCloze4,
    OpenCloze5
];