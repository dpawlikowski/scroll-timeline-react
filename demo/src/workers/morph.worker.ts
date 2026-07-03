// morph.worker.ts

// Listen for messages from the main thread
self.addEventListener('message', (e) => {
  const { progress } = e.data;

  if (typeof progress === 'number') {
    // Perform "heavy" mathematical calculations off the main thread.
    // We generate a complex SVG blob path using trigonometry.
    
    // We'll calculate 30 points around a circle to create a smooth, liquid blob
    const numPoints = 30;
    const centerX = 50;
    const centerY = 50;
    const baseRadius = 30;
    
    let path = '';
    
    for (let i = 0; i <= numPoints; i++) {
      // Angle in radians for this point
      const angle = (i / numPoints) * Math.PI * 2;
      
      // We create a morphing effect by combining sine waves with varying frequencies and phases.
      // The progress (0 to 1) acts as our 'time' variable, shifting the phases.
      
      const wave1 = Math.sin(angle * 3 + progress * Math.PI * 4) * 6;
      const wave2 = Math.cos(angle * 5 - progress * Math.PI * 2) * 4;
      const wave3 = Math.sin(angle * 7 + progress * Math.PI * 6) * 2;
      
      // Add extra chaos at the end of the scroll (progress close to 1)
      const chaos = Math.random() * (progress * 5);
      
      const radius = baseRadius + wave1 + wave2 + wave3 + chaos;
      
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      if (i === 0) {
        path += `M ${x} ${y} `;
      } else {
        // In a real high-end lib we'd use cubic beziers (C) for perfect smoothness, 
        // but L is fine for 30 points for demo purposes.
        path += `L ${x} ${y} `;
      }
    }
    
    path += 'Z'; // Close the path
    
    // Simulate extra CPU load to prove the Web Worker's usefulness
    // A heavy loop that takes ~2-5ms (this would absolutely kill the main thread during scroll!)
    let dummy = 0;
    for (let j = 0; j < 500000; j++) {
      dummy += Math.sqrt(j);
    }
    
    // Send the result back to the main thread
    self.postMessage({ path, dummy });
  }
});
