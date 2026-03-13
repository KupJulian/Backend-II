import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
})

export const sendResetPasswordMail = async (email, link) => {

    await transporter.sendMail({
        from: process.env.MAIL_USER,
        to: email,
        subject: "Recuperación de contraseña",
        html: `
            <h2>Recuperar contraseña</h2>
            <p>Click en el botón para cambiar tu contraseña</p>
            <a href="${link}">
                <button>Restablecer contraseña</button>
            </a>
        `
    })

}