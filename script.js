const player = document.getElementById('player');
const scorevalue = document.getElementById('score-value');
let score = 0;
const gameover = document.querySelector('.game-over-message');
const restartButton = document.querySelector('.restart-button');
let velocidade = 2000;


const windowHeight = window.innerHeight;
const windowWidth = window.innerWidth;

let isJumping = false;
let isDown = false;

const JUMP_DURATION = 750;


let gameOver = false;
let loop = null;
let spawnLoop = null;


const jump = () => {
    if (isJumping) return;

    isJumping = true;

    player.classList.remove('jump');
    void player.offsetWidth;
    player.classList.add('jump');

    setTimeout(() => {
        player.classList.remove('jump');
        isJumping = false;
    }, JUMP_DURATION);
};

document.addEventListener('keydown', (e) => {
    if (gameOver || e.repeat) return;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        jump();
    }
});


const down = () => {
    if (isDown) return;

    isDown = true;

    player.classList.remove('down');
    void player.offsetWidth;
    player.classList.add('down');

    setTimeout(() => {
        player.classList.remove('down');
        isDown = false;
    }, JUMP_DURATION + 250);
};

document.addEventListener('keydown', (e) => {
    if (gameOver || e.repeat) return;

    if (e.code === 'ArrowDown') {
        down();
    }
});

document.addEventListener('keydown', (e) => {
    if (gameOver || e.repeat) return;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        jump();
    }
});

let obstaculos = [];
const obstaculosForm = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];

document.documentElement.style.setProperty('--velocidade', `${velocidade}ms`);

const criarObstaculo = () => {
    console.log('Criando obstáculo');
    const obstaculo = document.createElement('div');
    obstaculo.classList.add('obstaculo'); 
    if (Math.random() < 0.2) {
        obstaculo.classList.add('top');
    } else {
        if (Math.random() < 0.3) {
            obstaculo.style.height = '10vh';
        }
    }
    
    obstaculo.style.backgroundColor = obstaculosForm[Math.floor(Math.random() * obstaculosForm.length)];
    document.querySelector('.game-board').appendChild(obstaculo);
    obstaculos.push(obstaculo);
    obstaculo.pontuado = false;

    setTimeout(() => {
        if (obstaculo.parentNode) {
            obstaculo.parentNode.removeChild(obstaculo);
            obstaculos = obstaculos.filter(o => o !== obstaculo);
        }
    }, velocidade + 100);
};

const houveColisao = (a, b) => {
    const rectA = a.getBoundingClientRect();
    const rectB = b.getBoundingClientRect();

    return (
        rectA.right > rectB.left &&
        rectA.left < rectB.right &&
        rectA.bottom > rectB.top &&
        rectA.top < rectB.bottom
    );
};

const finalizarJogo = () => {
    gameOver = true;

    clearInterval(loop);
    clearInterval(spawnLoop);

    gameover.style.display = 'block';
    restartButton.style.display = 'block';

    obstaculos.forEach((obs) => {
        const rect = obs.getBoundingClientRect();

        obs.style.animationPlayState = 'paused';
        obs.style.left = `${rect.left}px`;
    });

    player.style.animationPlayState = 'paused';
};

const startGame = () => {

    gameOver = false;
    gameover.style.display = 'none';
    restartButton.style.display = 'none';

    player.style.animationPlayState = 'running';
    player.classList.remove('jump');
    isJumping = false;
    score = 0;
    scorevalue.textContent = score;

    loop = setInterval(() => {
        if (gameOver) return;

        obstaculos.forEach((obstaculo) => {

            const rectPlayer = player.getBoundingClientRect();
            const rectObs = obstaculo.getBoundingClientRect();

            if (houveColisao(player, obstaculo)) {
                finalizarJogo();
            }

            if (
                rectObs.right < rectPlayer.left &&
                !obstaculo.pontuado
            ) {
                obstaculo.pontuado = true;
                score++;
                scorevalue.textContent = score;
            }
        });


    }, 16);

    criarObstaculo();
    spawnLoop = setInterval(criarObstaculo, velocidade);
};


startGame()


restartButton.addEventListener('click', startGame);
