const mongoose = require("mongoose")
const userSchema = new mongoose.Schema(
{
    name: {
        type: String,
        require: true
    }, 
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true
    },
    isVerified:{
        type: Boolean,
        default: false
    },
    verificationToken: {
        type: String
    },
    resetToken: {
        type: String
    }
},
{timestamps:true}
)
module.exports = mongoose.model("User", userSchema)