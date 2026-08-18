const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let player: { x: number, y: number } = { x: canvas.width / 2, y: canvas.height - 50 };
let bullets: { x: number, y: number }[] = [];

function drawPlayer() {
    ctx.fillStyle = 'white';
    ctx.fillRect(player.x - 15, player.y - 15, 30, 30);
}

function drawBullets() {
    ctx.fillStyle = 'red';
    bullets.forEach(bullet => {
        ctx.fillRect(bullet.x, bullet.y, 5, 10);
    });
}

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawBullets();
    bullets.forEach(bullet => bullet.y -= 5);
    bullets = bullets.filter(bullet => bullet.y > 0);
}

function shoot() {
    bullets.push({ x: player.x, y: player.y });
}

window.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowLeft':
            player.x -= 5;
            break;
        case 'ArrowRight':
            player.x += 5;
            break;
        case ' ': // Space
            shoot();
            break;
    }
});

setInterval(update, 1000 / 60);
