
import './wordFormation.css';
import { WordFormationIF } from '../../../Interfaces/QuizIFs';
import QuizInput from '../QuizInput/QuizInput';



interface WordFormationProps {
    index: number,
    question: WordFormationIF,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};


const WordFormation = (props: WordFormationProps) => {

    

    return (
        <>
            {/* Question */}
            <h2 className="wf-question">{props.index + 1}. {props.question.question}</h2>

            {/* Keyword */}
            <h1 className="wf-keyword">{props.question.keyword}</h1>

            {/* Answer Input */}
            <QuizInput
                answer={props.question.answer}
                lock={props.lock}
                setLock={props.setLock}
                setScore={props.setScore}
                index={props.index}
            />  
        </>
    )
};

export default WordFormation;
