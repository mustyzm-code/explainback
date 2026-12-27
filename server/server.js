const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/denemebaykus", (req, res) => {
    res.status(200).json({
        message: "ExplainBack API is running!"+ " " + res.statusCode +" status code."
    });
});
 
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});