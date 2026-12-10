import mongoose, { Schema } from "mongoose"
import {Comment} from "../models/comment.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const getVideoComments = asyncHandler(async (req, res) => {
    
    const {videoId} = req.params
    const {page = 1, limit = 10} = req.query

    const commentsAggragate = Comment.aggregate([
      
            {
                $match:{
                    video:new mongoose.Types.ObjectId(videoId)
                }
            }
    ]);

    const comments=await comment.aggregatePaginate(commentsAggregate,
            {
                page:Number(page),
                limit:Number(limit)
            }

           
    );

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            commnts,
            "Comments fetched successfully"
        )
    )
})


const addComment = asyncHandler(async (req, res) => {
    // TODO: add a comment to a video
    const {videoId}=req.params

    const {content}=req.body

    if(!content){
        throw new ApiError(400,"Comment content is required")
    }

    const comment=await Comment.create({
        content,
        video:videoId,
        owner:req.user?._id
    })

    if(!comment){
        throw new ApiError(500,"Something went wrong while writing comment")
    }

    return res
    .status(200)
    .json(
        new ApiRespone(201,comment,"comment added successfully")
    )
})

const updateComment = asyncHandler(async (req, res) => {
    // TODO: update a comment
})

const deleteComment = asyncHandler(async (req, res) => {
    // TODO: delete a comment
})

export {
    getVideoComments, 
    addComment, 
    updateComment,
     deleteComment
    }