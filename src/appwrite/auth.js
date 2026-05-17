import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthServices {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
        this.account = new Account(this.client)
    }

    async createAccount({ email, password, name }) {
        const userAccount = await this.account.create(ID.unique(), email, password, name)
        if (userAccount) {
            return this.login({ email, password })
        }
        return userAccount
    }

    async login({ email, password }) {
        return this.account.createEmailPasswordSession(email, password)
    }

    async getCurrentUser() {
        try {
            const user = await this.account.get();
            return {
                id: user.$id,
                name: user.name,
                email: user.email,
                emailVerification: user.emailVerification,
                prefs: user.prefs
            }
        } catch (error) {
            if (error?.code === 401) {
                return null
            }
            throw error
        }
    }

    async logout() {
        return this.account.deleteSessions()
    }
}
const authServices = new AuthServices()

export default authServices 
