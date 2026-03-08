const User = require("../models/userModel")
const bcrypt  = require("bcryptjs")
const jwt = require("jsonwebtoken")
const crypto = require("crypto")
const sendEmail = require("../utils/sendEmail")

exports.registerService = async (data) => {
    const {name, email, password} = data
    const existingUser = await User.findOne({ email })
    if (existingUser){
        throw new Error("Email already exists")
    }
    const hashedPassword = await bcrypt.hash(password, 12)
    const verificationToken = crypto.randomBytes(32).toString("hex")
    const user = await User.create({
        name, 
        email, 
        password: hashedPassword,
        verificationToken
    })
    const link = `http://localhost:5000/api/auth/verify-email/${verificationToken}`
    await sendEmail(
        email,
        "Verify your email",
        `Click here to verify your account: ${link}`
    )
    return user
}
exports.verifyEmailService = async (token) => {
    const user = await User.findOne({ verificationToken: token })
    if (!user) {
        throw new Error("Invalid or expired token")
    }
    user.isVerified = true
    user.verificationToken = undefined
    await user.save()
    return user
}
exports.loginService = async (email, password) => {
    const user = await User.findOne({ email })
    if (!user) throw new Error("User not found")
    if (!user.isVerified) throw new Error("Email not verified")
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) throw new Error("Invalid password")
    
    const token = jwt.sign(
        { id: user._id, email: user.email }, 
        process.env.JWT_SECRET,
        { expiresIn: "60d"}
    )
    return token
}
exports.forgotPasswordService = async ( email ) => {
    const user = await User.findOne({ email })
    if (!user) throw new Error("User not found")
    const resetToken = crypto.randomBytes(10).toString("hex")
    user.resetToken = resetToken
    await user.save()
    const link = `http://localhost:5000/api/auth/reset-password/${resetToken}`
    await sendEmail(
        email,
        "Reset your password",
        `Click here to reset your password: ${link}`
    )
    return "Reset email sent"
}
exports.resestPasswordService = async ( token, newPassword) => {
    const user = await User.findOne({ resetToken: token})
    if (!user) throw new Error("Invalid or expired token")
    const hashedPassword = await bcrypt.hash(newPassword,12)
    user.password = hashedPassword
    user.resetToken = undefined
    await user.save()
    return "Password reset successfully"
}
exports.resendVerificationService = async (email) => {
    const user = await User.findOne({ email })
    if(!user){
        throw new Error("User not found")
    }
    if (user.isVerified) {
        throw new Error("email already verified")
    }
    const verificationToken = crypto.randomBytes(32).toString("hex")
    user.verificationToken = verificationToken
    await user.save()
    const link = `http://localhost:5000/api/auth/verify-email/${verificationToken}`
    await sendEmail(
        email,
        "Verify your email",
        `click here to verify your account: ${link}`
    )
    return "Verification email sent"
}
