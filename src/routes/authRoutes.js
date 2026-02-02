const express = require('express')
const router = express.Router();

const authController = require('../controllers/authController')
const {authenticate} = require('../middleware/authMiddleware')

router.post('/login', authController.login)
router.post('/logout', authenticate, authController.logout)

router.get('/me', authenticate, (req, res)=>{
    res.json({
        message: "Protected route access granted",
        user: req.user,
    })
})

module.exports = router;