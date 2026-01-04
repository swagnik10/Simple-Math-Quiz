const questionEl = document.getElementById("question");
const questionFormEl = document.getElementById("questionForm");
const scoreEl = document.getElementById("score");
let storedAnswer;

// if (localStorage.getItem("scoreEarn") === null) {
//     localStorage.setItem("scoreEarn", 0);
// }

let score = +localStorage.getItem("scoreEarn");
// generate random number
const randomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};


const generateQuestion = () => {
    const firstRandomNumber = randomNumber(1, 10);
    const secondRandomNumber = randomNumber(1, 10);
    //4 type of questions
    const questionType = randomNumber(1,4);
    let question ;
    let answer;
    let firstNumber,seconNumber;

    if(firstRandomNumber < secondRandomNumber && questionType > 2)
    {
        firstNumber = secondRandomNumber;
        seconNumber = firstRandomNumber;
    }
    else
    {
        firstNumber = firstRandomNumber;
        seconNumber = secondRandomNumber;
    }

    switch(questionType)
    {
        case 1:
            question = `Q. What is ${firstNumber} multiply with ${seconNumber}`;
            answer = firstNumber * seconNumber;
            break;
        case 2:
            question = `Q. What is ${firstNumber} add to ${seconNumber}`;
            answer = firstNumber + seconNumber;
            break;
        case 3:
            question = `Q. What is ${firstNumber} substarct from ${seconNumber}`;
            answer = firstNumber - seconNumber;
            break;
        case 4:
            question = `Q. What is ${firstNumber} divide by ${seconNumber}`;
            answer = Math.floor(firstNumber / seconNumber);
            break;
        default:
            question = `Q. What is ${firstNumber} multiply with ${seconNumber}`;
            answer = firstNumber * seconNumber;
            break;

    }
    // const question = `Q. What is ${firstRandomNumber} multiply with ${secondRandomNumber}`;
    // const answer = firstRandomNumber * secondRandomNumber;
    return {question, answer};
}

const showQuestion = () => {
    const {question, answer} = generateQuestion();
    questionEl.innerText = question;
    scoreEl.innerText = score;
    storedAnswer = answer;
}
showQuestion();

const checkAnswer = (event) => {
    event.preventDefault();
    const formData = new FormData(questionFormEl);
    const userAnswer = +formData.get("answer");
    /* for debugging
        console.log(formData.get("answer"));
        console.log(formData);
        // for (const entry of formData.entries()) {
        // console.log(entry);
        //}
        // console.log(Object.fromEntries(formData));
    */
    if(userAnswer === storedAnswer){
        score += 1;

        Toastify({
        text: `You are correct and your score is ${score}`,
        className: "info",
        gravity: "bottom",
        position: "center",
        style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
        }
        }).showToast();

    }
    else{
        score -= 1;

        Toastify({
        text: `You are wrong and your score is ${score}`,
        className: "info",
        gravity: "bottom",
        position: "center",
        style: {
            background: "linear-gradient(to right, #e33217, #ff001e)",
        }
        }).showToast();
    }
    localStorage.setItem("scoreEarn", score);
    scoreEl.innerText = score;
    
    event.target.reset();
    showQuestion();
}

