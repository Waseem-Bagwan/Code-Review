const express = require('express');
const aiRoutes = require('./routes/ai.routes');
const cors = require('cors')

const app = express(); // here we are creating a server but not starting it

app.use(cors({
    origin : "http://localhost:5173"
}))
app.use(express.json())

app.use('/ai',aiRoutes);



//whoever sent a reqeust on / it will sent a respones 
app.get('/',(req,res) => {
    res.send('server has been started.....');
})

module.exports = app;
