// Import the Express library
const express = require("express");

// Create an Express application instance
const app = express();

// Define a GET route for the root path "/"
// When a user visits http://localhost:3000/, 
// this route responds with "Hello World!"
app.get("/", (req,res) =>{
    res.send("Hello World!");
});

// Define a GET route for "/something"
// When a user visits http://localhost:3000/something, 
// this route responds with "Welcome to Door Something"
app.get("/something", (req,res) => {
    res.send("Welcome to Door Something");
});

// Start the server and listen on port 3000
// The callback function logs a message to the console confirming the server is running
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
