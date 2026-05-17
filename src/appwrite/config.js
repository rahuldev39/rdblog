import conf from "../conf/conf";
import { Client, ID, TablesDB, Storage, Query } from "appwrite";

export class Service{
    client = new Client();
    tableDb;
    storage;
    bucket;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
        
        this.tableDb = new TablesDB(this.client)

        this.bucket = new Storage(this.client)
    }

    async createPost({title,slug,content,featuredImg,status, userId}){
        return this.tableDb.createRow(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug,
            {
                title,
                slug,
                content,
                featuredImg,
                status, 
                userId
            }
        )
    }

    async updatePost(slug,{title,content,featuredImg,status}){
        return this.tableDb.updateRow(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug,
            {
                title,
                slug,
                content,
                featuredImg,
                status,
            }
        )
    }

    async deletePost (slug){
        await this.tableDb.deleteRow(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug,
        )
        return true
    }

    async getPost(slug){
        return this.tableDb.getRow(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug,
        )
    }

    async getPosts(queries = [Query.equal("status", "active")]){
        return this.tableDb.listRows(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            queries
        )
    }

    //file upload services

    async uploadFile(file){
        return this.bucket.createFile(
            conf.appwriteBucketId,
            ID.unique(),
            file
        )
    }

    async deleteFile(fileID){
        return this.bucket.deleteFile(
            conf.appwriteBucketId,
            fileID
        )
    }

    getFilePreview(fileID){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileID
        )
    }
}
const service = new Service()
export default service
