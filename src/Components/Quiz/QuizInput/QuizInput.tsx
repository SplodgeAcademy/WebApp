import React, { useEffect, useRef } from 'react';

import './quizInput.css';
import { checkInputAnswer, resetInput } from '../../../Helpers/quizHelpers';


interface QuizInputProps {
    answer: string,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>,
    index: number
}


const QuizInput = (props: QuizInputProps) => {

    // Ref for the answer input element
    const answerRef = useRef<HTMLInputElement>(null);

    // Reset the stylings when next question is opened
    useEffect(() => {
        if (answerRef.current) {
            resetInput(answerRef.current);
        }
    }, [props.index]);

    // Check if answer is correct
    const handleCheck = (e: React.FormEvent<HTMLFormElement>):void => {
        e.preventDefault();
        if (answerRef.current) {
            checkInputAnswer(answerRef.current, props.lock, props.answer, props.setLock, props.setScore)
        }
    };


    return (
        <>
            <form  action="" onSubmit={handleCheck}>
                {/* Answer Input */}
                <input ref={answerRef} className='quiz-input' type="text"/>

                {/* Hidden submit button */}
                <button type='submit' className='input-btn'></button>
            </form>
        </>
    )
}

export default QuizInput;
