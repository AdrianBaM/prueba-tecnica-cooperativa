const {readDB, writeDB} = require("../models/usuarioModel")

exports.list = (req, res) => {
    const db = readDB()
    res.json(db.usuario)
}

exports.create = (req, res) => {
    const {nombre, email, edad} = req.body

    if(nombre.trim() === ""){
        return res.status(400).json({error: "El nombre es obligatorio"})
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if(!emailRegex.test(email)){
        return res.status(400).json({error: "Ingrese un email valido"})
    }

    if(edad < 18){
        return res.status(400).json({error: "Debe ser mayor de edad"})
    }

    const db = readDB()
    const nuevo = {
        id: Date.now(),
        nombre,
        email,
        edad
    }

    db.usuario.push(nuevo)
    writeDB(db)

    res.status(201).json(nuevo)
}

exports.delete = (req, res) => {
    const {id} = req.params
    const db = readDB()

    db.usuario = db.usuario.filter(u => id != id)

    writeDB(db)
    res.json({mensaje: "Usuario eliminado"})
}
