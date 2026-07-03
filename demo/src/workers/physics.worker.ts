// physics.worker.ts

// This worker simulates WASM-like memory management using TypedArrays
// It calculates the exact physics trajectories (start and end states) for thousands of particles
// doing it all upfront on a separate thread to prevent main-thread blocking.

self.addEventListener('message', (e) => {
  const { particleCount = 2000 } = e.data;

  // We need 6 floats per particle: startX, startY, startZ, endX, endY, endZ
  const numFloats = particleCount * 6;
  const buffer = new Float32Array(numFloats);

  const radius = 800; // Spread radius
  const depth = 2000; // Z-depth space

  for (let i = 0; i < particleCount; i++) {
    const offset = i * 6;
    
    // Start State: A random position inside a wide cylinder/sphere
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * radius;
    const startX = Math.cos(angle) * dist;
    const startY = Math.sin(angle) * dist;
    const startZ = (Math.random() - 0.5) * depth;

    // End State: All particles sucked into a tight vortex center while twisting
    const endAngle = angle + (Math.PI * 10); // Rotate 5 full times
    const endDist = Math.random() * 50; // Compressed to center
    const endX = Math.cos(endAngle) * endDist;
    const endY = Math.sin(endAngle) * endDist;
    const endZ = (Math.random() - 0.5) * 200; // Flattened depth

    buffer[offset + 0] = startX;
    buffer[offset + 1] = startY;
    buffer[offset + 2] = startZ;
    buffer[offset + 3] = endX;
    buffer[offset + 4] = endY;
    buffer[offset + 5] = endZ;
    
    // Simulate heavy calculation per particle
    for(let j = 0; j < 1000; j++) {
      Math.sqrt(Math.abs(startX * endX + j));
    }
  }

  // Send the buffer normally (48KB clones in < 0.1ms, so transferring is not strictly necessary and avoids detached buffer bugs)
  self.postMessage({ buffer });
});
