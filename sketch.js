const pre = document.getElementById('donut-screen');

// Larger render frame (viewport) — increase these to give more room
const screenWidth = 120;
const screenHeight = 120;

// Torus parameters: R1 = tube radius, R2 = distance from torus center to tube center
const R1 = 1; // tube radius
const R2 = 2; // distance from center to tube center
const K2 = 5;
// DONUT_SCALE controls the visual size of the torus on screen. Keep this
// fixed so increasing the framebuffer doesn't change the apparent donut size.
const DONUT_SCALE = 40;
const K1 = DONUT_SCALE;

const luminanceChars = String.raw`.-':_,^=;><+!rc*/#$%&@`;

// Rotation state
let A = 0;
let B = 0;

// Auto-rotation tracking
let autoA = 0;
let autoB = 0;
const AUTO_SPEED_A = 0.008;
const AUTO_SPEED_B = 0.005;

// Mouse control
let isHovering = false;
let mouseStartX = 0;
let mouseStartY = 0;
let rotationAtMouseStart = { A: 0, B: 0 };
let transitionFactor = 0;
const TRANSITION_SPEED = 0.1;

const light = { x: 0.5, y: 0.5, z: -1 };
const mag = Math.sqrt(light.x * light.x + light.y * light.y + light.z * light.z);
light.x /= mag;
light.y /= mag;
light.z /= mag;

function renderLoop() {
    // Update transition factor
    if (isHovering) {
        transitionFactor = Math.min(1, transitionFactor + TRANSITION_SPEED);
    } else {
        transitionFactor = Math.max(0, transitionFactor - TRANSITION_SPEED);
    }

    // Always update auto-rotation reference point
    autoA += AUTO_SPEED_A;
    autoB += AUTO_SPEED_B;

    if (!isHovering) {
        // When not hovering, follow auto-rotation
        A = autoA;
        B = autoB;
    } else {
        // When hovering, use mouse position relative to start point
        // but maintain the continuous rotation offset
        A = rotationAtMouseStart.A + (mouseStartY - currentMouseY) * Math.PI;
        B = rotationAtMouseStart.B + (mouseStartX - currentMouseX) * Math.PI;
    }

    const cosA = Math.cos(A);
    const sinA = Math.sin(A);
    const cosB = Math.cos(B);
    const sinB = Math.sin(B);

    // Fill background with spaces (remove dotted background)
    const charBuffer = Array(screenWidth * screenHeight).fill(' ');

    const zBuffer = Array(screenWidth * screenHeight).fill(0);

    // Render a torus: theta = angle around tube, phi = angle around central ring
    for (let theta = 0; theta < 2 * Math.PI; theta += 0.07) {
        const cosTheta = Math.cos(theta);
        const sinTheta = Math.sin(theta);

        for (let phi = 0; phi < 2 * Math.PI; phi += 0.02) {
            const cosPhi = Math.cos(phi);
            const sinPhi = Math.sin(phi);

            // Parametric torus point (before rotation)
            const x0 = (R2 + R1 * cosTheta) * cosPhi;
            const y0 = (R2 + R1 * cosTheta) * sinPhi;
            const z0 = R1 * sinTheta;

            // Surface normal in object space (points outward from tube center)
            const nx0 = cosTheta * cosPhi;
            const ny0 = cosTheta * sinPhi;
            const nz0 = sinTheta;

            // Rotate around X by A
            const x1 = x0;
            const y1 = y0 * cosA - z0 * sinA;
            const z1 = y0 * sinA + z0 * cosA;

            // rotate normal the same way
            const n1x = nx0;
            const n1y = ny0 * cosA - nz0 * sinA;
            const n1z = ny0 * sinA + nz0 * cosA;

            // Rotate around Z by B
            const x_final = x1 * cosB - y1 * sinB;
            const y_final = x1 * sinB + y1 * cosB;
            const z_final = z1;

            const n_final_x = n1x * cosB - n1y * sinB;
            const n_final_y = n1x * sinB + n1y * cosB;
            const n_final_z = n1z;

            const z_projected = z_final + K2;
            const ooz = 1 / z_projected;
            const xp = Math.floor(screenWidth / 2 + K1 * ooz * x_final * 2);
            const yp = Math.floor(screenHeight / 2 - K1 * ooz * y_final);

            // Lighting: dot product of rotated normal and light direction
            const L = n_final_x * light.x + n_final_y * light.y + n_final_z * light.z;

            if (L > 0) {
                const idx = xp + yp * screenWidth;
                if (xp >= 0 && xp < screenWidth && yp >= 0 && yp < screenHeight && ooz > zBuffer[idx]) {
                    zBuffer[idx] = ooz;
                    const luminanceIdx = Math.floor(L * (luminanceChars.length - 1));
                    const charToDraw = luminanceChars[luminanceIdx];
                    charBuffer[idx] = charToDraw;
                }
            }
        }
    }

    let frame = "";
    for (let j = 0; j < screenHeight; j++) {
        frame += charBuffer.slice(j * screenWidth, (j + 1) * screenWidth).join('');
        frame += '\n';
    }
    // You can keep using .textContent, no need for .innerHTML with this fix
    pre.textContent = frame; 

    requestAnimationFrame(renderLoop);
}

// Mouse control events
let currentMouseX = 0;
let currentMouseY = 0;

pre.addEventListener('mouseenter', (e) => {
    isHovering = true;
    
    // Store the mouse start position
    const rect = pre.getBoundingClientRect();
    mouseStartX = (e.clientX - rect.left) / rect.width;
    mouseStartY = (e.clientY - rect.top) / rect.height;
    currentMouseX = mouseStartX;
    currentMouseY = mouseStartY;

    // Store current rotation as reference point
    rotationAtMouseStart = {
        A: autoA, // Use auto-rotation as reference
        B: autoB
    };
});

pre.addEventListener('mouseleave', () => {
    isHovering = false;
    // Update auto-rotation to continue from current position
    autoA = A;
    autoB = B;
});

pre.addEventListener('mousemove', (e) => {
    if (!isHovering) return;
    
    const rect = pre.getBoundingClientRect();
    currentMouseX = (e.clientX - rect.left) / rect.width;
    currentMouseY = (e.clientY - rect.top) / rect.height;
});

renderLoop();
