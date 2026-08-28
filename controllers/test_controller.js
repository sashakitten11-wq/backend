const Users = require("../database/models/users")

const getMessageController = async (req, res) => {
    console.log(req.body.msg)
    const usersData = await Users.findAll();
    return res.status(200).json({ data: usersData })
}

const findUserController = async (req, res) => {
    
    try {
        const user = await Users.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'пользователь не найден' })
        }

        return res.status(200).json(user)
    }
   catch (err) {
        res.status(500).json({ error: err.message })
    }
}

const updateUserController = async (req, res) => {
    console.log(req.body);

    try {
        const user = await Users.findOne({ where: { username: req.body.username } });
        if (!user) {
            return res.status(404).json({ error: 'пользователь не найден' })
        }

        await user.update({username: req.body.new_name}, {where: {username: req.body.username}});
        res.status(200).json({ msg: 'имя пользователя успешно обнавлено' })
    }

    catch (err) {
        res.status(500).json({ error: err.message })
    }
}


const removeUserController = async (req, res) => {
    try {
        const user = await Users.findByPk(+req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'пользователь не найден' })
        }

        await user.destroy();
        res.status(200).json({ msg: 'пользователь удален' })
    }

    catch (err) {
        res.status(500).json({ error: err.message })
    }
}


const createUserController = async (req, res) => {
    try{
        const{username, password} = req.body

        const newUser = await Users.create({
            username: username,
            password: password
        });
    res.status(200).json({newUser})

    }
     catch (err) {
        res.status(500).json({ error: err.message })
     }
};



module.exports = {
  getMessageController,
  findUserController,
  updateUserController,
  removeUserController,
  createUserController

}
