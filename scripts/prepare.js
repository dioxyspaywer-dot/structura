'use strict';

const fs = require('node:fs');
const path = require('node:path');

// Resolve Three.js through its public package entry point. The package does
// not export the internal subpath "three/build/three.module.js".
const threeEntry = require.resolve('three');
const threeBuildDir = path.dirname(threeEntry);
const threeModule = path.join(threeBuildDir, 'three.module.js');
const orbitControls = path.resolve(
  threeBuildDir,
  '..',
  'examples',
  'jsm',
  'controls',
  'OrbitControls.js'
);

for (const file of [threeModule, orbitControls]) {
  if (!fs.existsSync(file)) {
    throw new Error(`Fichier Three.js introuvable : ${file}`);
  }
}

const outputDir = path.resolve(process.cwd(), 'www', 'lib');
fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(threeModule, path.join(outputDir, 'three.module.min.js'));
fs.copyFileSync(orbitControls, path.join(outputDir, 'OrbitControls.js'));

console.log('Bibliothèques Three.js préparées dans www/lib.');
