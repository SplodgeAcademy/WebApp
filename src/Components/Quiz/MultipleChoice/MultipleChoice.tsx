
import './multipleChoice.css';
import { MultipleChoiceIF } from '../../../Interfaces/QuizIFs';
import QuizOptions from '../QuizOptions/QuizOptions';




interface MultipleChoiceProps {
    index: number,
    question: MultipleChoiceIF,
    lock: boolean,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
};




const MultipleChoice = (props: MultipleChoiceProps) => {


  

    return (
        <>
            {/* Question */}
            <h2 className="mc-question">{props.index + 1}. {props.question.question}</h2>

            {/* Multiple choice options */}
            <QuizOptions
                index={props.index}
                options={[props.question.a, props.question.b, props.question.c, props.question.d]}
                lock={props.lock}
                setLock={props.setLock}
                answerOption={props.question.answerOption}
                setScore={props.setScore}
            />
        </>
    )
};

export default MultipleChoice;
