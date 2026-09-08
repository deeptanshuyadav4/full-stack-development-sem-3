const fs = require("fs");

async function createFile() {
    try {
        await fs.promises.writeFile("data.txt", "Hello, this is my file.\n");
        console.log("File created successfully!");
    } catch (error) {
        console.log("Error creating file:", error);
    }
}

async function readFile() {
    try {
        const data = await fs.promises.readFile("data.txt", "utf8");
        console.log("File content:", data);
        return data;
    } catch (error) {
        if (error.code === "ENOENT") {
            console.log("File not found!");
        } else {
            console.log("Error reading file:", error);
        }
    }
}

async function updateFile() {
    try {
        await fs.promises.appendFile("data.txt", "This is a new line.\n");
        console.log("File updated successfully!");
    } catch (error) {
        if (error.code === "ENOENT") {
            console.log("File not found!");
        } else {
            console.log("Error updating file:", error);
        }
    }
}

async function deleteFile() {
    try {
        await fs.promises.unlink("data.txt");
        console.log("File deleted successfully!");
    } catch (error) {
        if (error.code === "ENOENT") {
            console.log("File not found!");
        } else {
            console.log("Error deleting file:", error);
        }
    }
}

async function main() {
    await createFile();
    await readFile();
    await updateFile();
    await readFile();
    await deleteFile();
    await readFile();
}

main();