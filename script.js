let choices = document.querySelectorAll(".choice");
let message = document.querySelector(".msg");
let u_score = 0;
let c_score = 0;
function getValue(){
    let options = ["rock","paper","scissors"]
    let idx = Math.floor(Math.random()*3)
    return options[idx];
}
function playGame(u_choice){
    let userWin = false;
    let c_choice = getValue();
    if (u_choice === c_choice) {
        message.style.backgroundColor = "#081b31";
        message.innerHTML = `It's a draw! Both chose ${u_choice}`;
        return; 
    }
    else if(u_choice ==='rock' && c_choice ==='scissors'
        || u_choice ==='paper' && c_choice ==='rock'
        || u_choice ==='scissors' && c_choice ==='paper'
    ){
        userWin = true
    }
    if(userWin){
        u_score++;
        document.getElementById("uscore").innerHTML = u_score;
        message.style.backgroundColor = "green";
        message.innerHTML = `Your ${u_choice} beats ${c_choice}`;

    }
    else {
        c_score++;
        document.getElementById("cscore").innerHTML = c_score;
        message.style.backgroundColor = "red";
        message.innerHTML = `${c_choice} beats ${u_choice}`;
    }
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let u_choice = choice.getAttribute("id");
        playGame(u_choice);
    });
});