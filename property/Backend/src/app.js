const express = require('express');
const multer = require('multer');
const uplodeFile =require('./services/storage.service')
const postModel = require('./models/post.model')
const cors = require('cors')

const uplode = multer({storage:multer.memoryStorage() })

const app = express();
app.use(express.json());
app.use(cors())



// http://localhost:5173/properties
// id: 1,
//     title: "Modern Hillside Villa",
//     location: "Dehradun, Uttarakhand",
//     type: "Villa",
//     price: "₹1.85 Cr",
//     beds: 4,
//     baths: 3,
//     area: "2,850 ft²",
//     image:
//       "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85",

app.post('/listingproperties',uplode.single("image"), async(req , res)=>{
    console.log(req.body);
    console.log(req.file);
    const result = await uplodeFile(req.file.buffer)
    const post = await postModel.create({
      image: result.url,
      cost: req.body.cost,
      title: req.body.title,
      location: req.body.location,
      beds: req.body.beds,
      baths: req.body.baths,
      fts: req.body.fts,
    });
    return res.status(201).json({
        message:"post create succesfully",
        post
    })
})

app.get("/properties", async (req, res) => {
  try {
    const properties = await postModel.find();
    res.status(200).json({
      message: "Properties fetched successfully",
      properties
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch properties"
    });
  }
});

module.exports = app;