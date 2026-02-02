require('dotenv').config()

const bcrypt = require('bcryptjs')
const User = require('../models/User')
const sequelize = require('../config/database')


async function createUser(){
   try {
    await sequelize.authenticate();

    const hashedPassword = await bcrypt.hash('123456', 10)

    await User.create({
        role:'AGENT',
        name: 'Test Agent',
        email: 'agent@test.com',
        mobile: '9999999999',
        password_hash: hashedPassword
    })

    console.log("Test user created")
    process.exit()
   } catch (error) {
    console.log('Error', error)
   }
}

createUser();