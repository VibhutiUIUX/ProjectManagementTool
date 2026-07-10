const API_URL = "http://localhost:5000/api";


const token = localStorage.getItem("token");


if(!token){

    window.location.href="login.html";

}



const user =
JSON.parse(localStorage.getItem("user"));



document.getElementById("welcome").innerHTML =
`Welcome, ${user.name} 👋`;





/*
====================================
LOAD PROJECTS
====================================
*/

async function loadProjects(){


try{


const response =
await fetch(
`${API_URL}/projects`,
{

headers:{

"Authorization":
`Bearer ${token}`

}

}

);



const data =
await response.json();



const projectBox =
document.getElementById("projects");



projectBox.innerHTML="";



if(data.projects.length===0){


projectBox.innerHTML=
"<p>No projects created yet</p>";


return;


}





data.projects.forEach(project=>{


const card =
document.createElement("div");



card.className="project-card";



card.innerHTML=`

<h3>
${project.title}
</h3>


<p>
${project.description}
</p>


<p>
Status:
${project.status}
</p>


<button onclick="openProject('${project._id}')">
Open Board
</button>


<button onclick="deleteProject('${project._id}')">
Delete
</button>

`;



projectBox.appendChild(card);



});




}
catch(error){

console.log(error);

}



}





/*
====================================
CREATE PROJECT
====================================
*/


async function createProject(){



const title =
document.getElementById("title").value;



const description =
document.getElementById("description").value;




try{


const response =
await fetch(
`${API_URL}/projects`,
{

method:"POST",


headers:{


"Content-Type":"application/json",


"Authorization":
`Bearer ${token}`


},


body:JSON.stringify({

title,

description

})


}

);



const data =
await response.json();



alert(data.message);



loadProjects();



}
catch(error){

console.log(error);

}



}






/*
====================================
OPEN PROJECT BOARD
====================================
*/


function openProject(id){


localStorage.setItem(
"projectId",
id
);


window.location.href="board.html";


}





/*
====================================
DELETE PROJECT
====================================
*/


async function deleteProject(id){


const confirmDelete =
confirm(
"Delete this project?"
);



if(!confirmDelete)
return;




try{


await fetch(

`${API_URL}/projects/${id}`,

{


method:"DELETE",


headers:{


"Authorization":
`Bearer ${token}`


}


}

);



loadProjects();



}
catch(error){

console.log(error);

}


}






/*
====================================
LOGOUT
====================================
*/


function logout(){


localStorage.removeItem("token");

localStorage.removeItem("user");


window.location.href="login.html";


}






loadProjects();