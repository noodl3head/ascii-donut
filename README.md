# ASCII Animation with p5.js

This project demonstrates how to create ASCII animations using p5.js.

## How It Works

The core concept involves:

1. **Grid-based rendering**: Divide the canvas into a grid of cells
2. **Character mapping**: Map brightness/values to ASCII characters
3. **Animation**: Update values over time using frame count or other variables
4. **Monospace font**: Use a monospace font (like Courier New) for proper alignment

## Getting Started

1. Open `index.html` in a web browser
2. The animation will start automatically

## Techniques Used

### 1. Wave Pattern (`drawAsciiWave`)
- Uses sine waves with multiple frequencies
- Creates flowing, organic motion
- Combines horizontal, vertical, and diagonal waves

### 2. Particle System (`drawAsciiParticles`)
- Creates multiple animated particles
- Each particle influences nearby cells
- Produces smooth, dynamic effects

### 3. Pulsing Circle (`drawAsciiCircle`)
- Simple geometric shape animation
- Demonstrates distance-based rendering
- Radius animates over time

### 4. Spiral Pattern (`drawAsciiSpiral`)
- Uses polar coordinates
- Creates rotating spiral effects
- Combines angle and distance for patterns

### 5. Image-to-ASCII (`drawImageToAscii`)
- Converts actual graphics to ASCII
- Samples pixel data from canvas
- Real-time conversion

## Customization

### Change Cell Size
Modify `cellSize` in `setup()` to make characters larger/smaller:
```javascript
let cellSize = 8; // Smaller cells = more detail
```

### Change ASCII Characters
Modify the `asciiChars` array to use different characters:
```javascript
const asciiChars = [' ', '.', 'o', 'O', '0', '@'];
```

### Change Colors
Modify the `fill()` color:
```javascript
fill(255, 255, 0); // Yellow ASCII
fill(0, 100, 255); // Blue ASCII
```

### Change Animation Speed
Modify the time multiplier:
```javascript
let time = frameCount * 0.1; // Faster
let time = frameCount * 0.01; // Slower
```

## Advanced Techniques

- **Real-time video conversion**: Use `createCapture()` to convert webcam feed
- **3D ASCII**: Use p5.js 3D features and project to 2D ASCII
- **Interactive ASCII**: Respond to mouse/keyboard input
- **Multiple layers**: Combine different ASCII patterns
- **Color ASCII**: Use different colors for different characters

## Resources

- [p5.js Documentation](https://p5js.org/reference/)
- [ASCII Art Generator](https://en.wikipedia.org/wiki/ASCII_art)

