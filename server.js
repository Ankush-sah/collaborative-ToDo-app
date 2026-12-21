require("dotenv").config();
const app=require("./src/app");
const connectDatabase=require("./src/config/database");
const PORT=Number(process.env.PORT)||5000;
async function start(){try{if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error("JWT_SECRET must be set and contain at least 32 characters.");await connectDatabase();const server=app.listen(PORT,()=>{console.log(`API listening at http://localhost:${PORT}`);console.log(`Environment: ${process.env.NODE_ENV||"development"}`);});const shutdown=signal=>{console.log(`${signal} received. Closing server...`);server.close(()=>process.exit(0));};process.on("SIGINT",()=>shutdown("SIGINT"));process.on("SIGTERM",()=>shutdown("SIGTERM"));}catch(error){console.error("Application startup failed:",error.message);process.exit(1);}}
start();
