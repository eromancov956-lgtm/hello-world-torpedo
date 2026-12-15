const chants = [
    '<span class="hello-word">Вперёд Торпедо</span>! Нижний Новгород!',
    'Сине-белый Нижний — <span class="hello-word">Вперёд Торпедо</span>, сила на льду!',
    'Олень на льду — шайба в воротах! <span class="hello-word">Вперёд Торпедо</span>!',
    '<span class="hello-word">Вперёд Торпедо</span>! Торпедо всегда в игре!'
];
let chantIndex = 0;

const hornSound = new Audio("horn.mp3");

function playArenaHorn() {
    hornSound.currentTime = 0;
    hornSound.play().catch(() => { });
    document.getElementById("demo").innerHTML = '<span class="hello-word">Вперёд Торпедо</span>! Нижний Новгород!';
}

function nextChant() {
    document.getElementById("demo").innerHTML = chants[chantIndex];
    chantIndex = (chantIndex + 1) % chants.length;
}

document.getElementById("hello_title").addEventListener("click", playArenaHorn);
document.getElementById("hello_image").addEventListener("click", nextChant);