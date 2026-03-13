import { Router } from "express"
import UserModel from "../dao/models/user.model.js"
import { createHash } from "../utils/hash.js"

const router = Router()

router.post("/", async (req, res) => {
    const { first_name, last_name, email, age, password, cart } = req.body

    const exists = await UserModel.findOne({ email })
    if (exists) return res.status(400).send({ error: "User already exists" })

    const user = await UserModel.create({
        first_name,
        last_name,
        email,
        age,
        password: createHash(password),
        cart
    })

    res.status(201).send(user)
})

router.get("/", async (req, res) => {
    const users = await UserModel.find()
    res.send(users)
})

router.get("/:uid", async (req, res) => {
    const user = await UserModel.findById(req.params.uid)
    if (!user) return res.status(404).send({ error: "User not found" })
    res.send(user)
})

router.put("/:uid", async (req, res) => {
    const data = req.body
    if (data.password) data.password = createHash(data.password)

    const user = await UserModel.findByIdAndUpdate(
        req.params.uid,
        data,
        { new: true }
    )

    if (!user) return res.status(404).send({ error: "User not found" })
    res.send(user)
})

router.delete("/:uid", async (req, res) => {
    const user = await UserModel.findByIdAndDelete(req.params.uid)
    if (!user) return res.status(404).send({ error: "User not found" })
    res.send({ status: "success" })
})

export default router