import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import passport from "passport";

import UserModel from "../dao/models/user.model.js";
import UserCurrentDTO from "../dto/UserCurrentDTO.js";

const router = Router();


// REGISTER
router.post("/register", async (req, res) => {

    try {

        const { first_name, last_name, email, age, password } = req.body;

        const userExists = await UserModel.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                status: "error",
                message: "El usuario ya existe"
            });
        }

        const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10));

        const newUser = await UserModel.create({
            first_name,
            last_name,
            email,
            age,
            password: hashedPassword
        });

        res.status(201).json({
            status: "success",
            payload: newUser
        });

    } catch (error) {

        res.status(500).json({
            status: "error",
            message: error.message
        });

    }

});


// LOGIN
router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                status: "error",
                message: "Usuario no encontrado"
            });
        }

        const validPassword = bcrypt.compareSync(password, user.password);

        if (!validPassword) {
            return res.status(401).json({
                status: "error",
                message: "Password incorrecto"
            });
        }

        const token = jwt.sign(

            {
                id: user._id,
                email: user.email,
                role: user.role
            },

            process.env.JWT_SECRET,

            { expiresIn: "24h" }

        );

        res.json({
            status: "success",
            token
        });

    } catch (error) {

        res.status(500).json({
            status: "error",
            message: error.message
        });

    }

});


// CURRENT
router.get(
    "/current",
    passport.authenticate("jwt", { session: false }),
    (req, res) => {

        try {

            const userDTO = new UserCurrentDTO(req.user);

            res.send({
                status: "success",
                payload: userDTO
            });

        } catch (error) {

            res.status(500).send({
                status: "error",
                message: error.message
            });

        }

    }
);


export default router;