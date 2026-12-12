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
    const {commentId}=req.params

    const {content}=req.body

    if (!content?.trim()) {
        throw new ApiError(400, "Comment content is required");
    }

    const comment=await Comment.findById(commentId);

    if(!comment){
        throw new ApiError(404,"Comment not found")
    }

    if (comment.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(403, "You are not authorized to update this comment");
    }

    const updatedComment=await Comment.findByIdAndUpdate(commentId,
        {
            $set:{
                content:content
            }
        },
        {
            new:true,
            runValidators:true
        }
    );
    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            updatedComment,
            "Comment Updated Successfully"
        )
    )
})

const deleteComment = asyncHandler(async (req, res) => {
    // TODO: delete a comment
    const {commentId}=req.params

    const {content}=req.body

    if (!content?.trim()) {
        throw new ApiError(400, "Comment content is required");
    }

    const comment=await Comment.findById(commentId);

    if(!comment){
        throw new ApiError(404,"Comment not found")
    }

    if (comment.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(403, "You are not authorized to delete this comment");
    }

    await Comment.findByIdAndDelete(commentId);

    
    return res.status(200).json(
        new ApiResponse(
            200,
            {},
            "Comment deleted successfully"
        )
    )

})

export {
    getVideoComments, 
    addComment, 
    updateComment,
     deleteComment
    }