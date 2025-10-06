const Router = require("express").Router()
const bodyParser = require("body-parser");
const encoder = bodyParser.urlencoded({ extended: true });

const { home, add, store, deleteRecord, edit, update } = require("../controllers/index")

Router.get("", home)
Router.get("/add", add)
Router.post("/store", encoder, store)
Router.get("/delete/:_id", deleteRecord)
Router.get("/edit/:_id", edit)
Router.post("/update/:_id", encoder, update)

module.exports = Router