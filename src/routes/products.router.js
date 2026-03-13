import { Router } from "express"
import passport from "passport"

import ProductModel from "../dao/models/product.model.js"
import { authorize } from "../middlewares/authorization.middleware.js"

const router = Router()

// Obtener productos
router.get("/", async (req, res) => {

    const products = await ProductModel.find()

    res.send({
        status: "success",
        payload: products
    })

})


// Crear producto (solo admin)
router.post(
    "/",
    passport.authenticate("jwt", { session: false }),
    authorize("admin"),
    async (req, res) => {

        const product = await ProductModel.create(req.body)

        res.status(201).send({
            status: "success",
            payload: product
        })

    }
)


// Actualizar producto
router.put(
    "/:pid",
    passport.authenticate("jwt", { session: false }),
    authorize("admin"),
    async (req, res) => {

        const product = await ProductModel.findByIdAndUpdate(
            req.params.pid,
            req.body,
            { new: true }
        )

        res.send(product)

    }
)


// Eliminar producto
router.delete(
    "/:pid",
    passport.authenticate("jwt", { session: false }),
    authorize("admin"),
    async (req, res) => {

        await ProductModel.findByIdAndDelete(req.params.pid)

        res.send({ status: "success" })

    }
)

export default router