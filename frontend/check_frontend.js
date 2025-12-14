// Quick diagnostic script to check frontend setup
console.log("=".repeat(50));
console.log("Frontend Diagnostic Check");
console.log("=".repeat(50));

// Check Node version
console.log("\n1. Node Version:", process.version);

// Check if node_modules exists
const fs = require('fs');
const path = require('path');

console.log("\n2. Checking dependencies...");
const packageJsonPath = path.join(__dirname, 'package.json');
const nodeModulesPath = path.join(__dirname, 'node_modules');

if (fs.existsSync(packageJsonPath)) {
    console.log("   ✓ package.json exists");
    const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    console.log(`   Dependencies: ${Object.keys(pkg.dependencies || {}).length} packages`);
} else {
    console.log("   ✗ package.json not found");
}

if (fs.existsSync(nodeModulesPath)) {
    console.log("   ✓ node_modules exists");
} else {
    console.log("   ✗ node_modules not found - Run: npm install");
}

// Check key files
console.log("\n3. Checking key files...");
const filesToCheck = [
    'src/main.jsx',
    'src/APP.jsx',
    'src/pages/login.jsx',
    'src/pages/register.jsx',
    'src/pages/sweets.jsx',
    'src/services/api.js',
    'index.html',
    'vite.config.js'
];

filesToCheck.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        console.log(`   ✓ ${file}`);
    } else {
        console.log(`   ✗ ${file} - MISSING`);
    }
});

console.log("\n" + "=".repeat(50));
console.log("Check complete!");
console.log("=".repeat(50));

