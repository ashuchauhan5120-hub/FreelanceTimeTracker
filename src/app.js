const express = require("express");
const path = require("path")
const cookieParser = require("cookie-parser")
const pagesRouter = require("./routes/pagesRouter")
const authRouter = require("./routes/authRouter")
const clientRouter = require("./routes/clientManagementRouter");
const { requireAuth } = require("./middleware/requireAuth");
const app = express()

app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname , "public")))
app.use(cookieParser())
app.use(express.urlencoded({extended: true}))


app.use("/", pagesRouter)
app.use("/api/v1/auth", authRouter)
app.use("/api/clients", requireAuth, clientRouter)

// app.get("/", (req, res) => {
//     res.send("Hello World")
// })

// app.use("/register", registerRouter);
// app.use("/login", loginRouter);

module.exports = app