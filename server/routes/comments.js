const express = require("express");

const Comment = require("../models/Comment");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();



/*
=====================================
ADD COMMENT
POST /api/comments
=====================================
*/

router.post("/", auth, async (req, res) => {

  try {


    const {
      task,
      message
    } = req.body;



    if(!task || !message){

      return res.status(400).json({

        message:"Task and message are required"

      });

    }



    const taskExists =
      await Task.findById(task);



    if(!taskExists){

      return res.status(404).json({

        message:"Task not found"

      });

    }



    const comment = new Comment({

      task,

      user:req.user,

      message

    });



    await comment.save();



    res.status(201).json({

      success:true,

      message:"Comment added",

      comment

    });



  } catch(error){

    console.log(error);


    res.status(500).json({

      message:"Server Error"

    });

  }

});





/*
=====================================
GET COMMENTS OF TASK
GET /api/comments/:taskId
=====================================
*/

router.get("/:taskId", auth, async(req,res)=>{


try{


const comments =
await Comment.find({

task:req.params.taskId

})

.populate(

"user",

"name email"

);



res.json({

success:true,

comments

});



}catch(error){


console.log(error);


res.status(500).json({

message:"Server Error"

});


}

});





/*
=====================================
DELETE COMMENT
DELETE /api/comments/:id
=====================================
*/

router.delete("/:id", auth, async(req,res)=>{


try{


const comment =
await Comment.findById(req.params.id);



if(!comment){

return res.status(404).json({

message:"Comment not found"

});

}



if(comment.user.toString() !== req.user){

return res.status(403).json({

message:"You can delete only your comment"

});

}



await Comment.findByIdAndDelete(req.params.id);



res.json({

success:true,

message:"Comment deleted"

});



}catch(error){


console.log(error);


res.status(500).json({

message:"Server Error"

});


}

});



module.exports = router;