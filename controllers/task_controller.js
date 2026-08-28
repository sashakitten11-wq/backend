const Tasks = require("../database/models/task")

const getTasksController = async(req, res) =>
{
   
    const task = await Tasks.findAll();
    return res.status(200).json({task})
}

const findTasksController = async(req, res) => {
    try {
        const task = await Tasks.findByPk(req.params.id);
        if(!task) {
            return res.status(400).json({error: 'пользователь не найден'})
        }
        return res.status(200).json(task)
    }
    catch (err) {
        res.status(500).json({ error: err.message })
}
}

const removeTasksController = async (req, res) => {
    try {
        const task = await Tasks.findByPk(+req.params.id);
        if (!task) {
            return res.status(404).json({ error: 'задание не найдено' })
        }

        await task.destroy();
        res.status(200).json({ msg: 'задание удалено' })
    }

    catch (err) {
        res.status(500).json({ error: err.message })
    }
}

const createTasksController = async (req, res) => {
    try{
        const{title} = req.body
        const newTask = await Tasks.create({
            title: title
        });
    res.status(200).json({newTask})

    }
     catch (err) {
        res.status(500).json({ error: err.message })
     }
};

const updateTasksController = async (req, res) => {
    console.log(req.body);

    try {
        const task = await Tasks.findByPk(req.params.id);
        if (!task) {
            return res.status(404).json({ error: 'задача не найдена' })
        }

       task.isCompleted = !task.isCompleted;

       await task.save();

       return res.status(200).json(task) 
    }

    catch (err) {
        res.status(500).json({ error: err.message })
    }
};


module.exports = {
    getTasksController,
    findTasksController,
    removeTasksController,
    createTasksController,
    updateTasksController 
}
