require('dotenv').config()
const express=require('express')
const databaseConnection=require('./app/config/db')
const aggregationRoutes = require("./app/routes/aggrigationRoutes");
const app=express()
const port=5000

databaseConnection()
app.use(express.json())
app.use('/api',aggregationRoutes)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});