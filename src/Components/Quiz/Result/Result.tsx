import './result.css';



interface ResultProps {
    score: number,
    quantity: number,
    resetQuiz: () => void
};



const Result = (props: ResultProps) => {


    return (
        <>
            <h2 className="result-score">You scored {props.score} out of {props.quantity} questions.</h2>

            <button onClick={props.resetQuiz} className="reset-btn">Reset</button>
        </>
    )
};

export default Result;
