import mongoose, {schema} from "mongoose";

const tweetSchema=new Schema({

    content:{
        type:String,
        required:true
    },
    owner:{
        type:Schem.Types.ObjectId,
        ref:"user"
    }

},{timestamps:true})

export const Tweet=mongoose.model("Tweet",tweetSchema)