require('dotenv').config()
// console.log(process.env)

const app = require('./src/app');


const portNumber = 3000;


app.listen(portNumber, () => {
    console.log(`server has been started and it's working and it is running on port : localhost : ${portNumber}`);
})
