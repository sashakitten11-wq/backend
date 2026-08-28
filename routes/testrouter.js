
const { Router } = require('express');
const { getMessageController, findUserController,
  updateUserController,
  removeUserController,
  createUserController } = require("../controllers/test_controller.js");

const router = Router()
router.get("/get-message", getMessageController);



router.get('/find-user/:id', findUserController);


router.put('/update-user', updateUserController);

router.delete('/remove-user', removeUserController);

router.post('/create-user', createUserController);



module.exports = router;