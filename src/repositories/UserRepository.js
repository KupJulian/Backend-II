import UserDAO from "../dao/UserDAO.js"

export default class UserRepository {

    constructor() {
        this.dao = new UserDAO()
    }

    getUserByEmail = async (email) => {
        return await this.dao.getByEmail(email)
    }

    getUserById = async (id) => {
        return await this.dao.getById(id)
    }

    createUser = async (user) => {
        return await this.dao.create(user)
    }

    updateUser = async (id, data) => {
        return await this.dao.update(id, data)
    }

}