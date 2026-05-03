const express = require('express');
const authController = require('../controllers/auth.controller');
const { validateRegisterBody, validateLoginBody } = require('../middlewares/validateAuth.middleware');

const router = express.Router();

router.post('/register', validateRegisterBody, authController.register);
router.post('/login', validateLoginBody, authController.login);

module.exports = router;
