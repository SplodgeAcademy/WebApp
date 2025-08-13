
import './openCloze.css';
import { OpenClozeIF } from '../../../Interfaces/QuizIFs';
import QuizInput from '../QuizInput/QuizInput';



interface OpenClozeProps {
    index: number,
    question: OpenClozeIF,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};



const OpenCloze = (props: OpenClozeProps) => {    
    

    
    return (
        <>
            {/* Question */}
            <h2 className="oc-question">{props.index + 1}. {props.question.question}</h2>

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
}

export default OpenCloze;
