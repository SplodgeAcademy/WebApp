
import './keywordTransformation.css';
import { KeywordTransformationIF } from '../../../Interfaces/QuizIFs';
import QuizInput from '../QuizInput/QuizInput';



interface KeywordTransformationProps {
    index: number,
    question: KeywordTransformationIF,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};




const KeywordTransformation = (props: KeywordTransformationProps) => {



    return (
        <>
            {/* Question */}
            <h2 className="kt-question">{props.index + 1}. {props.question.question}</h2>
            <hr className='kt-hr' />

            {/* Prompt for answer */}
            <h2 className="kt-prompt">{props.question.prompt}</h2>

            {/* Keyword */}
            <h1 className="kt-keyword">{props.question.keyword}</h1>

            {/* Answer input */}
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

export default KeywordTransformation;
