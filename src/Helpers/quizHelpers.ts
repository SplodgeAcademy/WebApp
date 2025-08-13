export const  nextQuestion = (
    lock: boolean,
    index: number,
    setResult: React.Dispatch<React.SetStateAction<boolean>>,
    setIndex: React.Dispatch<React.SetStateAction<number>>,
    setLock: React.Dispatch<React.SetStateAction<boolean>>
):void => {

    // Check question has been answered
    if (lock) {
        // Check if on the final question in quiz
        if (index === 4) {
            // Show result component
            setResult(true);
        } else {
            // Open next question by updating index
            setIndex(++index);
            // Unlock input and options
            setLock(false);
        }
    }
};






export const resetQuiz = (
    setIndex: React.Dispatch<React.SetStateAction<number>>,
    setScore: React.Dispatch<React.SetStateAction<number>>,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setResult: React.Dispatch<React.SetStateAction<boolean>>
):void => {

    // Reset index
    setIndex(0);
    // Reset score
    setScore(0);
    // Unlock input and options
    setLock(false);
    // Hide result component
    setResult(false);
};






export const checkInputAnswer = (
    answerRef: HTMLInputElement,
    lock: boolean,
    answer: string,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
):void => {

    // Check if question has been answered
    if(!lock) {
        // Check if answer is correct
        if (answer === answerRef?.value) {
            // Add correct answer stylings to input
            (answerRef as HTMLElement).classList.add("correct");
            // Lock input and options
            setLock(true);
            // Update the score
            setScore(prev => prev+1);

        } else {
            // Add wrong answer stylings to input
            (answerRef as HTMLElement).classList.add("wrong");
            // Lock input and options
            setLock(true);
        }
    }
};




export const checkOptionAnswer = (
    option: EventTarget,
    optionArray: React.RefObject<HTMLLIElement | null> [],
    lock: boolean,
    optionSelected: number,
    answer: number,
    setLock: React.Dispatch<React.SetStateAction<boolean>>,
    setScore: React.Dispatch<React.SetStateAction<number>>
):void => {

    // Check if question has been answered
    if (!lock) {
        // Check if answer is correct
        if (optionSelected === answer) {
            // Add correct answer stylings to option
            (option as HTMLElement).classList.add("correct");
            // Lock input and options
            setLock(true);
            // Update the score
            setScore(prev => prev+1);

        } else {
            // Add wrong answer stylings to option
            (option as HTMLElement).classList.add("wrong");
            // Lock input and options
            setLock(true);
            // Add correct answer stylings to option containing correct answer
            optionArray[answer-1].current?.classList.add("correct");
        }
    }
};





export const resetInput = (
    answerRef: HTMLInputElement,
):void => {

    // Focus on the input element
    answerRef.focus();
    // Remove correct styling from input
    (answerRef as HTMLElement).classList.remove("correct");
    // Remove wrong styling from input
    (answerRef as HTMLElement).classList.remove("wrong");
    // Reset value from input ref
    answerRef.value = "";
};






export const resetOptions = (
    optionArray: React.RefObject<HTMLLIElement | null> []
) => {

    optionArray.map(option => {
        // Remove wrong styling from input
        option.current?.classList.remove("wrong");
        // Remove correct styling from option
        option.current?.classList.remove("correct");
        return null;
    })
};