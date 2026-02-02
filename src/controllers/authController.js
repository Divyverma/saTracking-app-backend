const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const AgentSession = require('../models/AgentSession')
const AgentLocationLog = require('../models/AgentLocationLog')


exports.login = async (req, res) => {
    try{
        const {email, password, latitude, longitude} = req.body;

        if (!email || !password){
            return res.status(400).json({message: "Email and Password required"})
        }

        const user = await User.findOne({ where: {email}})

        if(!user){
            return res.status(401).json({message: "Invalid credenials"})
        }

        if(user.status !== 'ACTIVE'){
            return res.status(400).json({message: "User inactive"})
        }

        const isMatch = await bcrypt.compare(password, user.password_hash)

        if(!isMatch){
            return res.status(401).json({message: "Invalid credentials"})
        }

        // we have to change this after by removing the null 
        await AgentSession.create({
            agent_id: user.user_id,
            login_latitude: latitude || null,
            login_longitude: longitude || null,
        })

        if (latitude && longitude){
            await AgentLocationLog.create({
                agent_id: user.user_id,
                latitude,
                longitude,
                source: 'LOGIN',
            })
        }

        const token = jwt.sign(
            {user_id: user.user_id, role:user.role},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        )

        res.json({
            token,
            user:{
                id: user.user_id,
                name: user.name,
                role: user.role,
            },
        });
    } catch(err){
        console.log(err)
        return res.status(500).json({message: "Server error"})
    }
}


exports.logout = async(req, res) => {
    try{
        const {latitude, longitude} = req.body;
        const userId = req.user.user_id

        const session = await AgentSession.findOne({
            where:{
                agent_id: userId,
                logout_time: null,
            },
            order: [['login_time', 'DESC']],
        })

        if(!session){
            return res.status(400).json({
                message: "No active session found",
            })
        }


        session.logout_time = new Date()
        session.logout_latitude = latitude || null;
        session.logout_longitude = longitude || null;


        await session.save()

        if(latitude && longitude){
            await AgentLocationLog.create({
                agent_id: userId,
                latitude,
                longitude,
                source: 'LOGOUT'
            })
        }

        return res.json({
            message: "Logout successful"
        })
    }catch(err){
        console.error('Logout error', err);
        return res.status(500).json({
            message: 'Server Error',
        })
    }
}