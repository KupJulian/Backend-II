import passport from "passport";
import jwt from "passport-jwt";
import UserModel from "../dao/models/user.model.js";

const JWTStrategy = jwt.Strategy;
const ExtractJWT = jwt.ExtractJwt;

const initializeJWT = () => {

    passport.use("jwt", new JWTStrategy(

        {
            jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),
            secretOrKey: process.env.JWT_SECRET
        },

        async (jwt_payload, done) => {

            try {

                const user = await UserModel.findById(jwt_payload.id);

                if (!user) {
                    return done(null, false);
                }

                return done(null, user);

            } catch (error) {

                return done(error);

            }

        }

    ));

};

export default initializeJWT;