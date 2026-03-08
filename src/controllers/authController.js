const { validationResult } = require("express-validator")
const authService = require("../services/authService")

exports.register = async (req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            errors: errors.array()
        })
    }
    try{

        const user = await authService.registerService(req.body)
        res.status(201).json({
            message: "User registered successfully. Check your email."
        })
    }
    catch(error){
        res.status(400).json({
            message: error.message
        })
    }
}
exports.verifyEmail = async (req, res) => {
    try{
        const token = req.params.token
        await authService.verifyEmailService(token)
        res.status(200).json({
            message: "Email verified successfully"
        })
    }
    catch(error){
        res.status(400).json({
            message: error.message
        })
    }
}
exports.login = async (req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array() })
    }
    const { email, password } = req.body
    try {
        const token = await authService.loginService(email, password)
        res.status(200).json({
            message: "Login successfull",
            token
        })
    } catch (error) {
       res.status(400).json({ message: error.message }) 
    }
}
exports.forgotPassword = async (req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array() })
    }
    const { email } = req.body
    try {
        const message = await authService.forgotPasswordService(email)
        res.status(200).json({message})
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}
exports.resetPassword = async (req, res) => {
    const { token } = req.params
    const { password } = req.body
    try {
        const message = await authService.resestPasswordService(token,password)
        res.status(200).json({ message})
    } catch (error) {
        res.status(400).json({message: error.message})
    }
} 
exports.resendVerification = async (req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array() })
    }
    const { email } = req.body
    try {
        const message = await authService.resendVerificationService(email)
        res.status(200).json({message})
    } catch (error) {
        res.status(400).json({ message: error.message})
    }
}
exports.logout = async (req, res) => {
    res.status(200).json({
        message: "Logged out successfully"
    })
}