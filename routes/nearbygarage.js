const express=require('express')
const router = express.Router();
const db = require('../db');
//get nearby garages;

const auth=require('../middleware/auth');

router.get('/:latitude/:longitutde',auth,(req,res)=>{
   const userLat=req.params.latitude;
   const userLng=req.params.longitutde;

  const sqlQueryNearby = `
SELECT 
    store_id,
    name,
    rating,
    address,
    phone_number,
    open_hours,
    (6371 * 
        ACOS(
            COS(RADIANS(?)) * COS(RADIANS(latitude)) *
            COS(RADIANS(longitude) - RADIANS(?)) +
            SIN(RADIANS(?)) * SIN(RADIANS(latitude))
        )
    ) AS distance_km
FROM store
HAVING distance_km < 5
ORDER BY distance_km ASC;
`;

db.query(sqlQueryNearby, [userLat, userLng, userLat], (err, results)=>{
         if(err){
          console.log(err);
           return res.status(500).json({error:"database error"});
         }
         if(results.length==0){
           return res.json(" no nearby garages found");
         }
         return res.json(results);
})

})
module.exports=router;
