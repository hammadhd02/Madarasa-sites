const express = require("express");
const path = require("path");
const { build, preview } = require("vite");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("dist"));


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log("Running on port", PORT);
});
npm install express
npm run build
node index.js
npm run preview

npm run build
npm run preview
npm install express
node index.js
republish
npm run build
npm run preview
