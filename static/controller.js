// ==================================================
// ELEMENT REFERENCE
// ==================================================

const scrollLeft = document.getElementById("scrollLeft");
const scrollRight = document.getElementById("scrollRight");
const scrollUp = document.getElementById("scrollUp");
const scrollDown = document.getElementById("scrollDown");
const clickSingle = document.getElementById("clickSingle");
const clickDouble = document.getElementById("clickDouble");
const clickRight = document.getElementById("clickRight");
const toggleFullScreen = document.getElementById("toggleFullScreen");
const trackPad = document.querySelector(".trackpad");

const socket = io();

// ==================================================
// FUNCTIONS
// ==================================================

// * FUNCTION TOGGLE FULLSCREEN OF THE APP
function toggleFullScreenFunc() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// * FUNCTION TO GET RELATING MOUSE MOVEMENT CORDS
function getMouseMovementCords(event) {
    const movementX = event.movementX;
    const movementY = event.movementY;
    return { movementX, movementY };
}

// * FUNCTION TO SEND A SOCKET EMIT TO THE BACKEND
function sendSocketEmit(eventName) {
    socket.emit(eventName);
}

// ==================================================
// EVENT LISTENERS
// ==================================================

// & EVENT LISTENER FOR FULLSCREEN-TOGGLE CLICK
toggleFullScreen.addEventListener("click", toggleFullScreenFunc);

// Trackpad/Touch movement - CORRECTED VERSION
let lastX = null;
let lastY = null;

trackPad.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    
    // Initialize last position on first move
    if (lastX === null || lastY === null) {
        lastX = touch.clientX;
        lastY = touch.clientY;
        return;
    }
    
    // Calculate actual movement delta
    const xMove = touch.clientX - lastX > 0 ? 5 : -5;
    const yMove = touch.clientY - lastY > 0 ? 5 : -5;
    
    // Update last position for next move
    lastX = touch.clientX;
    lastY = touch.clientY;
    
    // Only send if there's actual movement
    if (xMove !== 0 || yMove !== 0) {
        socket.emit("mouseMove", { x: xMove, y: yMove });
    }
}, { passive: false });

// Reset tracking when touch ends
trackPad.addEventListener('touchend', () => {
    lastX = null;
    lastY = null;
});

// & EVENT LISTENER FOR MOVEMENT END ON TRACKPAD
trackPad.addEventListener("touchend", (event) => {
    trackPad.style.backgroundColor = "var(--color-bg-card)";
});