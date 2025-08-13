import React, { useEffect, useRef } from 'react';

import './wordFormation.css';
import { WordFormationIF } from '../../../Interfaces/QuizIFs';



interface WordFormationProps {
    index: number,
    question: WordFormationIF,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};


const WordFormation = (props: WordFormationProps) => {

    const answerRef = useRef<HTMLInputElement>(null);
    

    useEffect(() => {
        if (answerRef.current) {
            (answerRef.current as HTMLElement).classList.remove("correct");
            (answerRef.current as HTMLElement).classList.remove("wrong");
            answerRef.current.value = "";
        }
    }, [props.index]);
    
    
    const checkAnswer = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    
        if(answerRef.current && !props.lock) {
            if (props.question.answer === answerRef.current.value) {
                (answerRef.current as HTMLElement).classList.add("correct");
                props.setLock(true);
                props.setScore(prev => prev+1);
            } else {
                (answerRef.current as HTMLElement).classList.add("wrong");
                props.setLock(true);
            }
        }
    };


    return (
        <>
            <h2 className="wf-question">{props.index + 1}. {props.question.question}</h2>

            <h1 className="wf-keyword">{props.question.keyword}</h1>

            <form  action="" onSubmit={checkAnswer}>
                <input ref={answerRef} className='wf-input' type="text"/>
                <button type='submit' className='input-btn'></button>
            </form>    
        </>
    )
};

export default WordFormation;
