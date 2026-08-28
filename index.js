const express = require('express')
const routes = require('./routes/index.js')
const sequelize = require("./database/connection.js")
const cors = require ('cors')
const app = express();
app.use(cors())
app.use(express.json());
app.use(routes);
(async () => {
    try {
        await sequelize.sync();
        app.listen(5000, () => console.log('Server start'))
    } catch (err) {
        console.log(err)
    }

})()
