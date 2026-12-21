const crypto=require("node:crypto");const {promisify}=require("node:util");const scrypt=promisify(crypto.scrypt);
async function hashPassword(password){const salt=crypto.randomBytes(16).toString("hex");const derived=await scrypt(password,salt,64);return `${salt}:${derived.toString("hex")}`;}
async function verifyPassword(password,storedHash){if(typeof storedHash!=="string"||!storedHash.includes(":"))return false;const [salt,key]=storedHash.split(":");const expected=Buffer.from(key,"hex");if(!salt||expected.length!==64)return false;const actual=await scrypt(password,salt,64);return crypto.timingSafeEqual(expected,actual);}
module.exports={hashPassword,verifyPassword};
