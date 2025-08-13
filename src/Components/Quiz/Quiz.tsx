import { useState } from 'react';

import './quiz.css';
import Result from './Result/Result';
import MultipleChoice from './MultipleChoice/MultipleChoice';
import OpenCloze from './OpenCloze/OpenCloze';
import WordFormation from './WordFormation/WordFormation';
import KeywordTransformation from './KeywordTransformation/KeywordTransformation';

import { QuizIF } from '../../Interfaces/QuizIFs';
import { multipleChoiceDB } from '../../Data/multipleChoiceDB';
import { openClozeDB } from '../../Data/openCloseDB';
import { wordFormationDB } from '../../Data/wordFormationDB';
import { keywordTransformationDB } from '../../Data/keywordTransformationDB';
import { nextQuestion, resetQuiz } from '../../Helpers/quizHelpers';


const QuizDB: QuizIF = {
    type: "Open Cloze",
    subType: "Mix",
    MCQuestions: multipleChoiceDB,
    OCQuestions: openClozeDB,
    WFQuestions: wordFormationDB,
    KTQuestions: keywordTransformationDB
};


const Quiz = () => {

    // Stores which question from quiz is active
    let [index, setIndex] = useState(0);
    // Type of current quiz
    let [quizType] = useState(QuizDB.type)
    // Locks the options and input until next question
    let [lock, setLock] = useState(false);
    // Keeps track of correct questions
    let [score, setScore] = useState(0);
    // Toggles result and question components
    let [result, setResult] = useState(false);


    // Handles opening next question
    const handleNext = ():void => {
        nextQuestion(lock, index, setResult, setIndex, setLock);
    };

    // Handles reseting quiz
    const handleReset = ():void => {
        resetQuiz(setIndex, setScore, setLock, setResult)
    };


    return (
        <>
            <div className="quiz-container">
                {/* Tyoe of current quiz */}
                <h1 className="quiz-title">{QuizDB.type}</h1>
                <hr className='title-hr' />

                {result ? 
                    <>
                        {/* Result Component */}
                        <Result 
                            score={score} 
                            quantity={5} 
                            handleReset={handleReset} 
                        />
                    </> 
                
                : 
                    <>
                        {/* Multiple Choice */}
                        {quizType === "Multiple Choice" && 
                            <MultipleChoice
                                index={index}
                                question={QuizDB.MCQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        {/* Open Cloze */}
                        {quizType === "Open Cloze" && 
                            <OpenCloze
                                index={index}
                                question={QuizDB.OCQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        {/* Word Formation */}
                        {quizType === "Word Formation" && 
                            <WordFormation
                                index={index}
                                question={QuizDB.WFQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        {/* Keyword Transformation */}
                        {quizType === "Keyword Transformation" && 
                            <KeywordTransformation
                                index={index}
                                question={QuizDB.KTQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        {/* Next question button */}
                        <button onClick={handleNext} className="next-btn">Next</button>

                        {/* Index of current question */}
                        <div className="quiz-index">{index+1} of 5 questions</div>
                    </>
                }
            </div>
        </>
    )
};

export default Quiz;
