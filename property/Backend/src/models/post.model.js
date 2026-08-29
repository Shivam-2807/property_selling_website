const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    cost:String,
    title:String,
    location:String,
    beds:Number,
    baths:Number,
    fts:Number,
    image:String
})

const postModel = mongoose.model("post",postSchema)
module.exports = postModel;