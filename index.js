const express = require("express")

const Router = require("./routes/index")
const hbs = require("hbs")
const app = express()
app.set("view engine", "hbs")

app.use(express.static("./views/static")) //use this line to set path of static folder,which     contains css etc

hbs.registerPartials("./views/partials")

require("./db_connect")
app.use("", Router)


app.listen(8000, console.log(`Server is Running at http://localhost:8000`))