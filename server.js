const fs = require("fs");
const path = require("path");

// Get all arguments
const args = process.argv.slice(2);

// Default mode = read
let mode = "read";
let content = "";
let filename = "";

// Detect flags
if (args.includes("-w") || args.includes("--write")) {
    mode = "write";

    // Example: node app.js -w "text here" file.txt
    const index = args.findIndex(a => a === "-w" || a === "--write");
    content = args[index + 1];
    filename = args[index + 2];
} else {
    // Example: node app.js file.txt
    filename = args[0];
}

// Validate filename
if (!filename) {
    console.error("Error: No filename provided.");
    process.exit(1);
}

// Build full path
const filePath = path.join(__dirname, filename);

// READ MODE
if (mode === "read") {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            console.error("Read Error:", err.message);
            return;
        }
        console.log("\n--- File Content ---");
        console.log(data);
    });
}

// WRITE MODE
if (mode === "write") {
    if (!content) {
        console.error("Error: No content provided for write mode.");
        process.exit(1);
    }

    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.error("Write Error:", err.message);
            return;
        }
        console.log(`Success! Written to ${filename}`);
    });
}

