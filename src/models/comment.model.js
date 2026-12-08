import mongoose, {schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const commentSchema= new Schema(
    {
        content:{
            type:String,
            required:true
        },
        video:{
            type:Schema.Types.ObjectId,
            ref:"Video"
        },
        vowner:{
            type:Schema.Types.ObjectId,
            ref:"User"
        }
    }
)

commentSchema.plugin(mongooseAggregatePaginate)

export const Comment=mongoose.model("comment",commentSchema)