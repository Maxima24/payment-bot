const express = require('express');
const cors = require('cors');
const app = express();

// Middleware to parse JSON bodies
app.use(cors())
app.use(express.json());
const port = process.env.PORT
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});