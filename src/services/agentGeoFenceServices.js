const AgentGeoFence = require('../models/AgentGeoFence')


exports.getActiveGeoFenceForAgent = async (agentId) => {
    const mapping = await AgentGeoFence.findOne({
        where:{
            agent_id: agentId,
            active_flag: true,
        },
        order: [['assigned_at', 'DESC']],
    })
    return mapping ? mapping.geo_fence_id : null;
}