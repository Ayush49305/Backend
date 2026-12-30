import mongoose from "mongoose"
import {Video} from "../models/video.model.js"
import {Subscription} from "../models/subscription.model.js"
import {Like} from "../models/like.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const getChannelStats = asyncHandler(async (req, res) => {
     const { channelId } = req.params

    if (!mongoose.isValidObjectId(channelId)) {
        throw new ApiError(400, "Invalid channel ID")
    }

    const totalVideos = await Video.countDocuments({
        owner: channelId
    })

    const totalSubscribers = await Subscription.countDocuments({
        channel: channelId
    })

    const totalViews = await Video.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(channelId)
            }
        },
        {
            $group: {
                _id: null,
                totalViews: { $sum: "$views" }
            }
        }
    ])

    const totalLikes = await Like.countDocuments({
        video: {
            $in: await Video.find({ owner: channelId }).distinct("_id")
        }
    })

    const stats = {
        totalVideos,
        totalSubscribers,
        totalViews: totalViews[0]?.totalViews || 0,
        totalLikes
    }

    return res
        .status(200)
        .json(new ApiResponse(200, stats, "Channel statistics fetched successfully"))
})

const getChannelVideos = asyncHandler(async (req, res) => {
    // TODO: Get all the videos uploaded by the channel
})

export {
    getChannelStats, 
    getChannelVideos
    }