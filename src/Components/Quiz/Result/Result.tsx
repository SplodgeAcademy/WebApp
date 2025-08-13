import './result.css';



interface ResultProps {
    score: number,
    quantity: number,
    handleReset: () => void
};



const Result = (props: ResultProps) => {


    return (
        <>
            {/* Score */}
            <h2 className="result-score">You scored {props.score} out of {props.quantity} questions.</h2>

            {/* Reset button */}
            <button onClick={props.handleReset} className="reset-btn">Reset</button>
        </>
    )
};

export default Result;
