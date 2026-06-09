import nodemailer from 'nodemailer'
import { env } from '../config/env.js'

const transporter = nodemailer.createTransport({
    service : 'gmail',
    auth : {
        user : env.EMAIL_USER,
        pass : env.EMAIL_PASS // APP PASSWORD
    }
})


export const sendVerificationEmail = async (email , verificationToken) => {


    // User click on an URL ===> Redirect to Page that say "Verified"

    const verificationUrl = `${env.CLIENT_URL}/verify/${verificationToken}`


    await transporter.sendMail({
        from : env.EMAIL_USER,
        to : email,
        subject : 'Verify your account',
        html : `
            <h2>Welcome to Booking App</h2>

            <p>Please verify your account</p>

            <a href="${verificationUrl}" target="_blank">
              Verify Account
            </a>
        `
    })
}