import React, { useEffect, useRef } from 'react'

import './openCloze.css';
import { OpenClozeIF } from '../../../Interfaces/QuizIFs';



interface OpenClozeProps {
    index: number,
    question: OpenClozeIF,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};

const OpenCloze = (props: OpenClozeProps) => {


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
            <h2 className="oc-question">{props.index + 1}. {props.question.question}</h2>

            <form  action="" onSubmit={checkAnswer}>
                <input ref={answerRef} className='oc-input' type="text"/>
                <button type='submit' className='input-btn'></button>
            </form>    
        </>
    )
}

export default OpenCloze;
