const express = require('express')
const cors = require('cors')
const sequelize = require('./config/database')

const authRoutes = require('./routes/authRoutes')
const retailerRoutes = require('./routes/retailerRoutes')
const orderRoutes = require('./routes/orderRoutes')

require('./models/User')
require('./models/AgentSession')
require('./models/AgentLocationLog')
require('./models/GeoFence')
require('./models/AgentGeoFence')
require('./models/Retailer')


const app = express()

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/retailers', retailerRoutes);
app.use('/api/orders', orderRoutes);

sequelize.authenticate()
    .then(() => sequelize.sync())
    .then(() => console.log('Database connected sucessfully'))
    .catch(err => console.error('Database connection failed:', err))

app.get('/', (req, res) => {
    res.send("sa-track server running")
})

module.exports = app;