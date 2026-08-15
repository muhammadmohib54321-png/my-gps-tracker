const express=require("express"),path=require("path");
const app=express();app.use(express.json());app.use(express.static(path.join(__dirname,"../dashboard")));
const token=process.env.TRACKER_TOKEN||"CHANGE_ME";
const locations=new Map();
function auth(req){return req.headers.authorization===`Bearer ${token}`}
app.post("/api/location",(req,res)=>{
 if(!auth(req))return res.status(401).json({error:"Unauthorized"});
 const d=req.body;
 if(!d.deviceId||typeof d.latitude!=="number"||typeof d.longitude!=="number")return res.status(400).json({error:"Invalid data"});
 locations.set(d.deviceId,{...d,timestamp:d.timestamp||new Date().toISOString()});
 res.json({ok:true});
});
app.get("/api/location/:id",(req,res)=>{const d=locations.get(req.params.id);if(!d)return res.status(404).json({error:"No location"});res.json(d)});
app.listen(process.env.PORT||3000,()=>console.log("Tracker server running"));