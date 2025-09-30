function desabilitarOptions(nomeQuestao){
    let options = document.getElementsByName(nomeQuestao);
    options.forEach(option  =>  {
        if (!option.checked){
            option.disabled = true;
        }
    })  
}

function playSound(){
    const clickSound = document.getElementById("selecionaSom");
    clickSound.play();
}

function submitQuiz(){
    let respostasCorretas = {
        q1: "A",
        q2: "E",
        q3: "D",
        q4: "B",
        q5: "C",
        q6: "C",
        q7: "B",
        q8: "C",
        q9: "B",
        q10: "B"
    }

    const form = document.getElementById("quiz-form");
    let score = 0;

    for (key in respostasCorretas){
        let respostaUsuario = form[key].value
        if (respostaUsuario === respostasCorretas[key]){
            score++;
        }
    }

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas`;

    if (score >= 7){
        const congratulations = document.getElementById("congratulations");
        congratulations.play();
    }
    else{
        const error = document.getElementById("error");
        error.play();
    }

    document.getElementById("resetButton").disabled = false;
    document.getElementById("submitQuizId").disabled = true;
}

function resetQuiz(){
    const form = document.getElementById("quiz-form");
    form.reset();
    
    let options = document.querySelectorAll('input[type="radio"]');
    options.forEach (option => {
        option.disabled = false;
    })

    document.getElementById("resetButton").disabled = true;
    document.getElementById("submitQuizId").disabled = false;

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

}