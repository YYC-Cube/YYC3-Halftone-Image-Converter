export interface HalftoneOptions {
  type: 'lines' | 'dots' | 'squares';
  frequency: number; // Spacing between lines/dots
  angle: number; // Degrees
  contrast: number; // 0 to 200, 100 is normal
  brightness: number; // 0 to 200, 100 is normal
  inverted: boolean;
  resolution: number; // Sampling resolution along the line (pixels)
  color: string;
  backgroundColor: string;
  minWidth: number; // 0 to 1 ratio
  maxWidth: number; // 0 to 1 ratio
}

export function processHalftone(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  imgData: ImageData,
  options: HalftoneOptions
) {
  const {
    type,
    frequency,
    angle,
    contrast,
    brightness,
    inverted,
    resolution,
    color,
    backgroundColor,
    minWidth,
    maxWidth
  } = options;

  // Fill background
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = color;

  const rad = (angle * Math.PI) / 180;
  const sin = Math.sin(rad);
  const cos = Math.cos(rad);

  // Calculate the bounding box for the rotated grid
  // We need to cover the entire image with the rotated grid
  const diag = Math.sqrt(width * width + height * height);
  const halfDiag = diag / 2;
  
  // Center of the image
  const cx = width / 2;
  const cy = height / 2;

  // Helper to sample brightness from ImageData
  // Returns 0 (black) to 1 (white)
  const getBrightness = (x: number, y: number) => {
    // Map rotated coordinates back to image space
    // x, y are relative to center (0,0 is center of rotation)
    const srcX = Math.round(x * cos - y * sin + cx);
    const srcY = Math.round(x * sin + y * cos + cy);

    if (srcX < 0 || srcX >= width || srcY < 0 || srcY >= height) {
      return 0; // Out of bounds, assume black (or should it be white?)
    }

    const idx = (srcY * width + srcX) * 4;
    const r = imgData.data[idx];
    const g = imgData.data[idx + 1];
    const b = imgData.data[idx + 2];
    
    // Luminance
    let val = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Apply Contrast & Brightness
    // brightness: 100 is baseline.
    // contrast: 100 is baseline.
    
    // First apply contrast
    // Formula: factor = (259 * (contrast + 255)) / (255 * (259 - contrast))
    // But simplified linear approach often works better for UI sliders
    
    // Let's use standard adjustment
    val = (val - 0.5) * (contrast / 100) + 0.5 + (brightness - 100) / 100;

    // Clamp
    return Math.max(0, Math.min(1, val));
  };

  const getWidth = (bright: number) => {
    // Determine the width/size of the element based on brightness
    let t = inverted ? bright : 1 - bright;
    // Map t from 0-1 to minWidth-maxWidth
    t = minWidth + t * (maxWidth - minWidth);
    return Math.max(0, Math.min(1, t));
  };

  // Transformation Context
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rad);
  // Now drawing commands are in rotated space centered at (0,0)

  // Bounds for the grid loops
  const limit = halfDiag;
  
  if (type === 'lines') {
    // Iterate rows (y)
    for (let y = -limit; y <= limit; y += frequency) {
      // Iterate columns (x) along the line
      // Sample slightly outside to ensure lines cross edges cleanly
      for (let x = -limit - frequency; x <= limit + frequency; x += resolution) {
        // Average brightness over the block to reduce noise
        let sum = 0;
        let count = 0;
        // Sample 3 points across the block
        const step = resolution / 3;
        for(let i = 0; i < 3; i++) {
            sum += getBrightness(x + i * step, y);
            count++;
        }
        const bright = sum / count;
        
        // Calculate width and round it to nearest pixel for sharp "stepped" look
        let w = getWidth(bright) * frequency;
        w = Math.round(w); 
        
        // Draw rectangle segment
        // Using a tiny overlap to prevent anti-aliasing gaps between segments
        if (w > 0) {
            ctx.fillRect(x, y - w / 2, resolution + 0.2, w);
        }
      }
    }
  } else if (type === 'dots' || type === 'squares') {
    // Grid iteration
    for (let y = -limit; y <= limit; y += frequency) {
      for (let x = -limit; x <= limit; x += frequency) {
        const bright = getBrightness(x, y);
        const size = getWidth(bright) * frequency;
        
        if (size <= 0.5) continue; // Skip tiny dots

        if (type === 'dots') {
          ctx.beginPath();
          ctx.arc(x, y, size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    }
  }

  ctx.restore();
}
