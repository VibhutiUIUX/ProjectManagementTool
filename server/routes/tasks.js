const express = require("express");

const Task = require("../models/Task");
const Project = require("../models/Project");
const auth = require("../middleware/auth");

const router = express.Router();


/*
=====================================
CREATE TASK
POST /api/tasks
=====================================
*/

router.post("/", auth, async (req, res) => {

  try {

    const {
      title,
      description,
      project,
      assignedTo,
      priority,
      deadline
    } = req.body;


    if (!title || !project || !assignedTo) {

      return res.status(400).json({

        message:
        "Title, project and assigned user are required"

      });

    }


    const projectExists =
      await Project.findById(project);



    if(!projectExists){

      return res.status(404).json({

        message:"Project not found"

      });

    }



    const task = new Task({

      title,

      description,

      project,

      assignedTo,

      priority,

      deadline

    });



    await task.save();



    res.status(201).json({

      success:true,

      message:"Task created successfully",

      task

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
GET PROJECT TASKS
GET /api/tasks/project/:projectId
=====================================
*/

router.get("/project/:projectId", auth, async(req,res)=>{

try{


const tasks = await Task.find({

project:req.params.projectId

})

.populate(
"assignedTo",
"name email"
);



res.json({

success:true,

tasks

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
GET SINGLE TASK
GET /api/tasks/:id
=====================================
*/

router.get("/:id", auth, async(req,res)=>{


try{


const task = await Task.findById(req.params.id)

.populate(
"assignedTo",
"name email"
)

.populate(
"project",
"title"
);



if(!task){

return res.status(404).json({

message:"Task not found"

});

}



res.json({

success:true,

task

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
UPDATE TASK
PUT /api/tasks/:id
=====================================
*/

router.put("/:id", auth, async(req,res)=>{

try{


const task = await Task.findById(req.params.id);



if(!task){

return res.status(404).json({

message:"Task not found"

});

}



const updatedTask =
await Task.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);



res.json({

success:true,

task:updatedTask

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
DELETE TASK
DELETE /api/tasks/:id
=====================================
*/

router.delete("/:id", auth, async(req,res)=>{


try{


const task =
await Task.findById(req.params.id);



if(!task){

return res.status(404).json({

message:"Task not found"

});

}



await Task.findByIdAndDelete(req.params.id);



res.json({

success:true,

message:"Task deleted successfully"

});



}catch(error){


console.log(error);


res.status(500).json({

message:"Server Error"

});


}

});



module.exports = router;