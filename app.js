const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello DevOps! 🚀");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`App running on port ${PORT}`));

module.exports = app;
