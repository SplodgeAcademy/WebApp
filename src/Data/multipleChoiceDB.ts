import { MultipleChoiceIF } from "../Interfaces/QuizIFs";


const MultipleChoice1: MultipleChoiceIF = {
    questionType: 1,
    question: "It concerns family history, __________ than the national or world history studied at school.",
    a: "Instead",
    b: "Rather",
    c: "Except",
    d: "Sooner",
    answerOption: 2,
    answer: "Rather"
};

const MultipleChoice2: MultipleChoiceIF = {
    questionType: 1,
    question: "Tracing your family history can also __________ in learning about your roots and your identity.",
    a: "Cause",
    b: "Mean",
    c: "Result",
    d: "Lead",
    answerOption: 3,
    answer: "Result"
};

const MultipleChoice3: MultipleChoiceIF = {
    questionType: 1,
    question: "The internet enables millions of people worldwide to __________ information about their family history.",
    a: "Accomplish",
    b: "Access",
    c: "Approach",
    d: "Admit",
    answerOption: 2,
    answer: "Access"
};

const MultipleChoice4: MultipleChoiceIF = {
    questionType: 1,
    question: "However, the vast majority of people who __________ in the survey discovered they were better off than their ancestors.",
    a: "Attended",
    b: "Participated",
    c: "Included",
    d: "Associated",
    answerOption: 2,
    answer: "Participated"
};

const MultipleChoice5: MultipleChoiceIF = {
    questionType: 1,
    question: "People who research their family history often __________ that it's a fascinating hobby.",
    a: "Describe",
    b: "Define",
    c: "Remark",
    d: "Regard",
    answerOption: 3,
    answer: "Remark"
};

export const multipleChoiceDB: MultipleChoiceIF[] = [
    MultipleChoice1,
    MultipleChoice2,
    MultipleChoice3,
    MultipleChoice4,
    MultipleChoice5
];