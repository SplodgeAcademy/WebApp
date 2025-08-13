import React, { useEffect, useMemo, useRef } from 'react'

import './quizOptions.css';
import { checkOptionAnswer, resetOptions } from '../../../Helpers/quizHelpers';


interface QuizOptionsProps {
    index: number,
    options: string [],
    lock: boolean,
    answerOption: number,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};


const QuizOptions = (props: QuizOptionsProps) => {

    // Refs for the multiple choice option elements
    let optionA = useRef<HTMLLIElement>(null);
    let optionB = useRef<HTMLLIElement>(null);
    let optionC = useRef<HTMLLIElement>(null);
    let optionD = useRef<HTMLLIElement>(null);
    
    // Array to hold the multiple choice option elements
    const optionArray = useMemo(() => {
        return [optionA, optionB, optionC, optionD];;
    }, []);


    // Reset the stylings when next question is opened
    useEffect(() => {
        resetOptions(optionArray);
    }, [props.index, optionArray]);


    // Check if answer is correct
    const checkAnswer = (e:React.MouseEvent, optionSelected:number):void => {
        checkOptionAnswer(e.target, optionArray, props.lock, optionSelected, props.answerOption, props.setLock, props.setScore);
    };


    return (
        <> 
            {/* Multiple Choice Options */}
            <ul className="quiz-options">
                <li ref={optionA} onClick={(e) => {checkAnswer(e, 1)}} className="quiz-option">{props.options[0]}</li> 
                <li ref={optionB} onClick={(e) => {checkAnswer(e, 2)}} className="quiz-option">{props.options[1]}</li>
                <li ref={optionC} onClick={(e) => {checkAnswer(e, 3)}} className="quiz-option">{props.options[2]}</li>
                <li ref={optionD} onClick={(e) => {checkAnswer(e, 4)}} className="quiz-option">{props.options[3]}</li>
            </ul>
        </>
    )
};


export default QuizOptions;
