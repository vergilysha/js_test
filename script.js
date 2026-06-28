let wrong = 0;
let correct = 0;

let buttons = document.querySelectorAll("button");
let check_button = document.querySelectorAll(".end")

for (let button of buttons) {
    button.addEventListener("click", checkAnswer);
}

function checkAnswer() {
    if (this.classList.contains("correct")) {
        this.classList.add("correct_answer")
        correct++;
    } else if(this.classList.contains("end")){
        this.classList.add("End_answer")
    } else {
        this.classList.add("wrong_answer")
        wrong++;
    }


}
check_button[0].addEventListener("click", allanswer)

function allanswer(){
    alert("кількість вірних відповідей: " + correct +
    "\nкількість не вірних відповідей: " + wrong);
}
// вівторок 23 червня 16:00 я обригався\\