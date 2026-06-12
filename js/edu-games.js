
const questions = [

    {
        bridge:
        'Una viga mide 40 cm y otra mide 30 cm. ¿Cuál es la longitud total?',
        options:[
            '70 cm',
            '80 cm',
            '60 cm'
        ],
        answer:'70 cm'
    },

    {
        bridge:
        'Un puente tiene 1 metro y 20 cm y falta 80 cm. ¿Qué longitud completa el puente?',
        options:[
            '1 m 80 cm',
            '2 m',
            '2 m 0 cm'
        ],
        answer:'2 m'
    },

    {
        bridge:
        'Se suman 45 cm + 25 cm + 30 cm. ¿Cuál es el total?',
        options:[
            '100 cm',
            '90 cm',
            '105 cm'
        ],
        answer:'100 cm'
    },

    {
        bridge:
        'Una pieza mide 1 m y otra mide 50 cm. ¿Qué longitud es correcta?',
        options:[
            '1 m 50 cm',
            '150 m',
            '15 cm'
        ],
        answer:'1 m 50 cm'
    }

];

let current = 0;
let score = 0;

const currentEl =
document.getElementById('current');

const scoreEl =
document.getElementById('score');

const bridgeEl =
document.getElementById('bridge');

const optionsEl =
document.getElementById('options');

const bridgeTrack =
document.getElementById('bridge-track');

const resultEl =
document.getElementById('result');

const finalScoreEl =
document.getElementById('final-score');

function speak(text){

    if(!window.speechSynthesis) return;

    const msg =
    new SpeechSynthesisUtterance(text);

    msg.lang = 'es-ES';
    msg.rate = 0.95;

    window.speechSynthesis.speak(msg);
}

function updateBridge(){

    bridgeTrack.innerHTML =
    Array.from(
        {length:score},
        ()=>'<div class="bridge-plank"></div>'
    ).join('');
}

function loadQuestion(){

    const question =
    questions[current];

    currentEl.textContent =
    current + 1;

    bridgeEl.textContent =
    question.bridge;

    optionsEl.innerHTML = '';

    question.options.forEach(value=>{

        const button =
        document.createElement('button');

        button.className =
        'option';

        button.textContent =
        value;

        button.addEventListener(
            'click',
            ()=>selectOption(value,button)
        );

        optionsEl.appendChild(button);

    });

    updateBridge();

    speak(
        'Selecciona la medida correcta para el puente.'
    );
}

function selectOption(value,button){

    const question =
    questions[current];

    const correct =
    value === question.answer;

    button.classList.add(
        correct ? 'correct' : 'wrong'
    );

    if(correct){

        score++;

        scoreEl.textContent =
        score;

        updateBridge();

        speak('¡Exacto!');

    }else{

        speak(
            'Intenta con la siguiente medida.'
        );

    }

    Array.from(
        optionsEl.children
    ).forEach(btn=>{

        btn.disabled = true;

    });

    setTimeout(()=>{

        current++;

        if(
            current <
            questions.length
        ){

            loadQuestion();

        }else{

            finishGame();

        }

    },700);
}

function finishGame(){

    localStorage.setItem(
        'pony-complete-6',
        'true'
    );

    /* REDIRECCIÓN A LA PÁGINA FINAL */

    window.location.href =
    "final.html";
}

loadQuestion();
