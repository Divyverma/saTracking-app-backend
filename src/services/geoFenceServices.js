const sequelize = require('../config/database');

exports.isPointInsideGeoFence = async (geoFenceId, latitude, longitude) => {
  const query = `
    SELECT ST_Contains(
      polygon_area,
      ST_SetSRID(ST_Point(:longitude, :latitude), 4326)
    ) AS is_inside
    FROM geo_fences
    WHERE geo_fence_id = :geoFenceId
  `;

  const result = await sequelize.query(query, {
    replacements: {
      geoFenceId,
      latitude,
      longitude,
    },
    type: sequelize.QueryTypes.SELECT,
  });

  return result.length > 0 ? result[0].is_inside : false;
};
