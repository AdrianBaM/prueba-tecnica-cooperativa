const express = require("express")
const router = express.Router()
const controller = require("../controllers/usuarioController")

router.get("/", controller.list)
router.post("/", controller.create)
router.delete("/:id", controller.delete)

module.exports = router