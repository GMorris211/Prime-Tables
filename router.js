const express = require('express');
const router = express.Router();
const controller = require('./controller.js');
module.exports = router;


router.get("/", controller.start);
router.post("/", controller.renderTable);