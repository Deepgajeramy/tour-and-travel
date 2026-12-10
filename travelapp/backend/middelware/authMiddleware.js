const User = require("../models/user");
const jwt = require("jsonwebtoken");

const authMiddleware = (role) => {
    return async (req,res,next) =>{

        try {
            // 1. get token ( user login che ke nai check karse)
            const token = req.headers.authorization?.split(" ")[1];
            if(!token){
                return res.status(401).json({message:"No Token, authorization denied"});
            }

            // 2. verify token ( token valid che ke nai check karse)
           const decoded = jwt.verify(token , process.env.JWT_SECRET);
           
           //3. chack if user is database
           const user = await User.findById(decoded.id);
           if(!user){
            return res.status(404).json({message:"User ID not found in the database."});
           }
   
           //4. check role if specified
           if(role && user.role !== role){
                return res.status(403).json({message:`Access denied, Requires ${role} role. `});
           }

           req.user = user;
           next();

        } catch (error) {
          res.status(401).json({message:"Token Invalid" , error:error.message})
        }
    }

}

module.exports = authMiddleware;

