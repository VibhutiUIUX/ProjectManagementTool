const express = require("express");

const Project = require("../models/Project");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();


/*
=====================================
CREATE PROJECT
POST /api/projects
Protected Route
=====================================
*/

router.post("/", auth, async (req, res) => {

  try {

    const {
      title,
      description,
      members
    } = req.body;


    if (!title) {
      return res.status(400).json({
        message: "Project title required"
      });
    }


    const project = new Project({

      title,

      description,

      owner: req.user,

      members: members || []

    });


    await project.save();


    res.status(201).json({

      success:true,

      message:"Project created successfully",

      project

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
GET USER PROJECTS
GET /api/projects
Protected Route
=====================================
*/

router.get("/", auth, async(req,res)=>{

  try{


    const projects = await Project.find({

      $or:[
        {
          owner:req.user
        },
        {
          members:req.user
        }
      ]

    })

    .populate("owner","name email")

    .populate("members","name email");



    res.json({

      success:true,

      projects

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
GET SINGLE PROJECT
GET /api/projects/:id
=====================================
*/

router.get("/:id", auth, async(req,res)=>{

try{


const project = await Project.findById(req.params.id)

.populate("owner","name email")

.populate("members","name email");



if(!project){

return res.status(404).json({

message:"Project not found"

});

}



res.json({

success:true,

project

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
UPDATE PROJECT
PUT /api/projects/:id
=====================================
*/

router.put("/:id", auth, async(req,res)=>{

try{


const project = await Project.findById(req.params.id);



if(!project){

return res.status(404).json({

message:"Project not found"

});

}



if(project.owner.toString() !== req.user){

return res.status(403).json({

message:"Only owner can update project"

});

}



const updatedProject = await Project.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);



res.json({

success:true,

project:updatedProject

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
DELETE PROJECT
DELETE /api/projects/:id
=====================================
*/

router.delete("/:id", auth, async(req,res)=>{

try{


const project = await Project.findById(req.params.id);



if(!project){

return res.status(404).json({

message:"Project not found"

});

}



if(project.owner.toString() !== req.user){

return res.status(403).json({

message:"Only owner can delete project"

});

}



await Project.findByIdAndDelete(req.params.id);



res.json({

success:true,

message:"Project deleted"

});



}catch(error){

console.log(error);

res.status(500).json({

message:"Server Error"

});

}

});



module.exports = router;