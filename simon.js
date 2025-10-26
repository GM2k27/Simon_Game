window.onload = () => {
    const heading = document.getElementById("head");
    heading.style.color = "purple";
};

let buttonColors = ["red", "blue", "green", "yellow"];

let gamePattern = [];
let userClickedPattern = [];
let level = 0;
let isAbleToPlay = false;

$(".play_button").click(() => {

    isAbleToPlay = true;
    $(".play_button").prop("disabled",true)

    $("p").text("Good luck!")
    $("h1").text("Simon Game")
    nextsequence();
})

$(".box").click(function () {
    if (isAbleToPlay) {
        let userChosenColor = $(this).attr("id");
        userClickedPattern.push(userChosenColor);

        checkAnswer(userClickedPattern.length);

        animatePress(userChosenColor);
        playSound(userChosenColor);
    }
})

function checkAnswer(curLen) {
    if (userClickedPattern[curLen - 1] === gamePattern[curLen - 1]) {
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(() => {
                userClickedPattern = [];
                nextsequence();
            }, 400);
        }
    }
    else {
        level = 0;
        $("h1").text("You Lost!")
        $("p").text("Oops!")

        setTimeout(() => {
            $("h1").text("Play again!")
            $("p").text("Good Luck!")
        }, 1000)
        userClickedPattern = [];
        gamePattern = [];

        $(".play_button").prop("disabled",false)
        isAbleToPlay = false;

    }
}

function nextsequence() {
    let randomNumber = Math.floor(Math.random() * 4);
    let randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    $("h1").text("Level " + level)
    level++;

    $("#" + randomChosenColor).addClass("flash");
    setTimeout(() => $("#" + randomChosenColor).removeClass("flash"), 500);
    playSound(randomChosenColor);
}

function playSound(name) {
    let audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

function animatePress(currentColor) {
    $("#" + currentColor).addClass("flash");
    setTimeout(() => $("#" + currentColor).removeClass("flash"), 500);
}


// note:getelementbytagname returns collection of array
