import passport from "passport";
import local from "passport-local";
import UserModel from "../dao/models/user.model.js";
import { isValidPassword } from "../utils/hash.js";

const LocalStrategy = local.Strategy;

const initializePassport = () => {

    passport.use("login", new LocalStrategy(
        {
            usernameField: "email"
        },
        async (email, password, done) => {

            try {

                const user = await UserModel.findOne({ email });

                if (!user) {
                    return done(null, false, { message: "Usuario no encontrado" });
                }

                if (!isValidPassword(user, password)) {
                    return done(null, false, { message: "Password incorrecto" });
                }

                return done(null, user);

            } catch (error) {

                return done(error);

            }

        }
    ));

    passport.serializeUser((user, done) => {
        done(null, user._id);
    });

    passport.deserializeUser(async (id, done) => {

        try {

            const user = await UserModel.findById(id);
            done(null, user);

        } catch (error) {

            done(error);

        }

    });

};

export default initializePassport;