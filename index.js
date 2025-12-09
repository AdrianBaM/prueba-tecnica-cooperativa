const express = require("express")
const cors = require("cors")

const app = express();
app.use(cors());
app.use(express.json());

const usuariosRoutes = require("./routes/usuarioRoutes")
app.use("/usuarios", usuariosRoutes)

app.listen(3001, () => {
    console.log("Backend ejecutandose en puerto 3001")
})