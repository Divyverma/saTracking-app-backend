const Retailer = require('../models/Retailer')
const AgentLocationLog = require('../models/AgentLocationLog')
const {getActiveGeoFenceForAgent} = require('../services/agentGeoFenceServices')
const {isPointInsideGeoFence} = require('../services/geoFenceServices')

function generateRetailerCode(){
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

exports.createRetailer = async (req, res) => {
    try{
        const agentId = req.user.user_id;
        const { name, contact_person, mobile, email, full_address, latitude, longitude} = req.body;

        if (!name || !latitude || !longitude){
            return res.status(400).json({
                message: "Name and GPS location are required",
            })
        }

        const geoFenceId =  await getActiveGeoFenceForAgent(agentId)

        if(!geoFenceId){
            return res.status(400).json({
                message: "No geo-fence assigned to agent",
            })
        }

        const isInside = await isPointInsideGeoFence(
            geoFenceId, latitude, longitude
        )

        if(!isInside){
            return res.status(403).json({
                message: "Location is outside assigned geo-fence",
            })
        }

        const retailer = await Retailer.create({
            retailer_code: generateRetailerCode(),
            name,
            contact_person,
            mobile,
            email,
            full_address,
            latitude,
            longitude,
            geo_fence_id: geoFenceId,
            created_by_agent_id: agentId,
        })

        await AgentLocationLog.create({
            agent_id:agentId,
            latitude,
            longitude,
            source: 'CREATE_RETAILER'
        })

        return res.status(201).json({
            message: 'Retailer created successfully',
            retailer
        })
    } catch(err){
        console.log('create retailer error', err)
        return res.status(500).json({
            message:"Server error"
        })
    }
}