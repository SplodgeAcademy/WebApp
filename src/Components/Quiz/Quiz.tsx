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


const QuizDB: QuizIF = {
    type: "Keyword Transformation",
    subType: "Mix",
    MCQuestions: multipleChoiceDB,
    OCQuestions: openClozeDB,
    WFQuestions: wordFormationDB,
    KTQuestions: keywordTransformationDB
};


const Quiz = () => {


    let [index, setIndex] = useState(0);
    let [quizType] = useState(QuizDB.type)
    let [lock, setLock] = useState(false);
    let [score, setScore] = useState(0);
    let [result, setResult] = useState(false);



    const nextQuestion = ():void => {
        if (lock) {
            if (index === 4) {
                setResult(true);
            } else {
                setIndex(++index);
                setLock(false);
            }
        }
    };


    const resetQuiz = ():void => {
        setIndex(0);
        setScore(0);
        setLock(false);
        setResult(false);
    }


    return (
        <>
            <div className="quiz-container">
                <h1 className="quiz-title">{QuizDB.type}</h1>
                <hr className='title-hr' />

                {result ? 
                    <>
                        <Result 
                            score={score} 
                            quantity={5} 
                            resetQuiz={resetQuiz} 
                        />
                    </> 
                
                : 
                    <>
                        {quizType === "Multiple Choice" && 
                            <MultipleChoice
                                index={index}
                                question={QuizDB.MCQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        {quizType === "Open Cloze" && 
                            <OpenCloze
                                index={index}
                                question={QuizDB.OCQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        {quizType === "Word Formation" && 
                            <WordFormation
                                index={index}
                                question={QuizDB.WFQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        {quizType === "Keyword Transformation" && 
                            <KeywordTransformation
                                index={index}
                                question={QuizDB.KTQuestions[index]}
                                lock={lock}
                                setLock={setLock}
                                setScore={setScore}
                            />
                        }

                        <button onClick={nextQuestion} className="next-btn">Next</button>

                        <div className="quiz-index">{index+1} of 5 questions</div>
                    </>
                }
            </div>
        </>
    )
};

export default Quiz;
