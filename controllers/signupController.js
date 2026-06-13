const db=require('../utils/db.connection');
const User = require('../model/signupModel');

const addData= async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        const existingUser = await User.findOne({
            where:{email}
        }) ;
        
        if(existingUser){
             return res.status(409).json({
                message: "User already exists"
            });
        }


        const signup=User.create({
            name:name,
            email:email,
            password:password
        })
        res.status(200).json({
            message:"signupData add successfully"
        })


    }catch(error){
        console.log(error);
        res.status(500).send("error while adding signup data")
        
    }
}
const login=async(req,res)=>{
    try {
    console.log("BODY:", req.body);
        const { email, password } = req.body;

        const user = await User.findOne({
            where: { email }
        });
    console.log("User",user);
        if (!user) {
            return res.status(404).json({
                message: "Email Incorrect"
            });
        }

        if (String(user.password) !== String(password)) {
            return res.status(401).json({
                message: "Password Incorrect"
            });
        }

        res.status(200).json({
            message: "Logged In Successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: "Something Went Wrong"
        });
    }

}
module.exports={
    addData,
    login
}