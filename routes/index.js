const {Router} = require('express');
const testrouter = require("./testrouter")
const taskrouter = require("./taskrouter")
const router = Router()

router.use("/test", testrouter)
router.use("/task", taskrouter)
module.exports = router;