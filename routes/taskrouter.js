const { Router } = require('express');
const{getTasksController, findTasksController,
  updateTasksController,
  removeTasksController,
createTasksController } = require("../controllers/task_controller");

const router = Router()
router.get("/get-tasks",getTasksController);



router.get('/find-task/:id', findTasksController);


router.put('/update-task/:id', updateTasksController);

router.delete('/remove-task/:id', removeTasksController);

router.post('/create-task', createTasksController);



module.exports = router;