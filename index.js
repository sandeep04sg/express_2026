import express from 'express';
import home from './pages/home.js';
import login from './pages/login.js';
import submitted from './pages/submit.js';
import path from 'path';

const app = express();
const port = 3000;

// app.get("/", (req, res) => {
//   res.send(home());
// });

// app.get('/login', (req, resp) => {
//   resp.send(login())
// })

// app.post('/submit', (req, resp) => {
//   resp.send(submitted())
// })

const absPath = path.resolve('view');

const staticPath = path.resolve('public');

app.use(express.static(staticPath));

app.get('/', (req, res) => {

  res.sendFile(absPath+'/home.html')
})
app.get('/login', (req, res) => {

  res.sendFile(absPath+'/login.html')
})
app.get('/about', (req, res) => {
  
  res.sendFile(absPath+'/about.html')
})

app.use((req, res) => {
  res.status(404).sendFile(absPath+'/404.html')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
