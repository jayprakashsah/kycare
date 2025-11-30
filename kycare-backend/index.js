const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('KYCare backend is running');
});

app.listen(5000, () => {
  console.log('Server started on port 5000');
});