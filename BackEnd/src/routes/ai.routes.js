const express = require('express');
const router = express.Router();
const getResponse = require('../controller/ai.controller.js')


// In route we just used to create route and specify which controller to execute or run 
// here ----------------- i'm specifying the controller 
router.post('/get-response',getResponse)

module.exports = router;