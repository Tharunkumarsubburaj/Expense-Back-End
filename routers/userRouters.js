const express = require('express');
const { getData, postData, deleteData, UpdateData } = require('../controller/userController');
const router = express.Router();

router.get('/getdata', getData);
router.post('/postdata', postData);
router.put('/:id', UpdateData);
router.delete('/:id', deleteData);


module.exports = router;