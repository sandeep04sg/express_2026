import express from 'express'
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get('/about', (req, resp) => {
  resp.send(`<h3>This is about page</h3>`)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
