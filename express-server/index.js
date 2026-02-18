const express = require("express");

function logger(req, res, next) {
    console.log(req.method, req.url, req.body);
    next();
}

const app = express();
app.use(express.json());
app.use(logger);

app.get("/", (req,res) =>{
    res.send("Hello World!");
});

app.post("/loading", (req,res) => {
    const payload = req.body;
    const result = {
        cookedRice: payload.rice + 1
    }
    res.send(result);
});

app.get("/something", (req,res) => {
    res.send("Welcome to Door Something");
    res.end();
});

app.post("/change", (req,res) => {
    res.send("Hello World!");
    res.end();
})

app.listen(4000, () => {
    console.log("Server is running on port 4000");
});
