import { useEffect, useMemo, useRef } from 'react';

import './multipleChoice.css';
import { MultipleChoiceIF } from '../../../Interfaces/QuizIFs';




interface MultipleChoiceProps {
    index: number,
    question: MultipleChoiceIF,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};




const MultipleChoice = (props: MultipleChoiceProps) => {


    let optionA = useRef<HTMLLIElement>(null);
    let optionB = useRef<HTMLLIElement>(null);
    let optionC = useRef<HTMLLIElement>(null);
    let optionD = useRef<HTMLLIElement>(null);

    const optionArray = useMemo(() => {
        return [optionA, optionB, optionC, optionD];;
    }, []);



    useEffect(() => {
        optionArray.map(option => {
            option.current?.classList.remove("wrong");
            option.current?.classList.remove("correct");
            return null;
        })
    }, [props.index, optionArray]);


    const checkAnswer = (e:React.MouseEvent, answer:number):void => {
        if (!props.lock) {
            if (props.question.answerOption === answer) {
                (e.target as HTMLElement).classList.add("correct");
                props.setLock(true);
                props.setScore(prev => prev+1);
            } else {
                (e.target as HTMLElement).classList.add("wrong");
                props.setLock(true);
                optionArray[props.question.answerOption-1].current?.classList.add("correct");
            }
        }
    };


    return (
        <>
            <h2 className="mc-question">{props.index + 1}. {props.question.question}</h2>

            <ul className="mc-options">
                <li ref={optionA} onClick={(e) => {checkAnswer(e, 1)}} className="mc-option">{props.question.a}</li> 
                <li ref={optionB} onClick={(e) => {checkAnswer(e, 2)}} className="mc-option">{props.question.b}</li>
                <li ref={optionC} onClick={(e) => {checkAnswer(e, 3)}} className="mc-option">{props.question.c}</li>
                <li ref={optionD} onClick={(e) => {checkAnswer(e, 4)}} className="mc-option">{props.question.d}</li>
            </ul>
        </>
    )
};

export default MultipleChoice;
