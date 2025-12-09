const fs = require("fs")
const path = require("path")
const filePath = path.join(__dirname, "../data/usuarios.json")

function readDB() {
    const data = fs.readFileSync(filePath, "utf8")
    return JSON.parse(data)
}

function writeDB(data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

module.exports = {readDB, writeDB}