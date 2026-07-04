import mongoose from "mongoose";
const dataSchema = new mongoose.Schema({
    title:{type:String},
    price:{type:Number},
    image:{type:String},
    userid:{type:String}
})

export default mongoose.models.datas||mongoose.model('datas',dataSchema)