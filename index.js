const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = '✏️ Paper Mode';
        doodleCtx.strokeStyle = '#f4f4f4'; // White chalk for doodle
    } else {
        themeBtn.textContent = '🌙 Chalkboard Mode';
        doodleCtx.strokeStyle = '#2c2c2c'; // Dark pencil for doodle
    }
});

// --- 2. Scroll Animation Observer ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-scroll');
        }
    });
}, observerOptions);

document.querySelectorAll('.hidden-scroll').forEach(el => {
    observer.observe(el);
});

// --- 3. Interactive Doodle Pad ---
const canvas = document.getElementById('doodle-pad');
const doodleCtx = canvas.getContext('2d');
let isDrawing = false;

// Make canvas responsive to screen width
function resizeCanvas() {
    const containerWidth = canvas.parentElement.clientWidth - 60; // 60 for padding
    canvas.width = Math.min(600, containerWidth);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

doodleCtx.lineWidth = 3;
doodleCtx.lineCap = 'round';
doodleCtx.strokeStyle = '#2c2c2c';

function startDrawing(e) {
    isDrawing = true;
    draw(e);
}

function stopDrawing() {
    isDrawing = false;
    doodleCtx.beginPath();
}

function draw(e) {
    if (!isDrawing) return;

    // Handle touch vs mouse coordinates
    const rect = canvas.getBoundingClientRect();
    let x = e.clientX || (e.touches && e.touches[0].clientX);
    let y = e.clientY || (e.touches && e.touches[0].clientY);

    x = x - rect.left;
    y = y - rect.top;

    doodleCtx.lineTo(x, y);
    doodleCtx.stroke();
    doodleCtx.beginPath();
    doodleCtx.moveTo(x, y);
}

// Mouse Events
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

// Touch Events
canvas.addEventListener('touchstart', (e) => { e.preventDefault(); startDrawing(e); }, { passive: false });
canvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); }, { passive: false });
canvas.addEventListener('touchend', stopDrawing);

// Clear button
document.getElementById('clear-btn').addEventListener('click', () => {
    doodleCtx.clearRect(0, 0, canvas.width, canvas.height);
});