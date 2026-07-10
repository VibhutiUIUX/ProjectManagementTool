const API_URL = "http://localhost:5000/api";


const token = localStorage.getItem("token");


const projectId =
localStorage.getItem("projectId");



if(!token){

    window.location.href="login.html";

}



if(!projectId){

    window.location.href="dashboard.html";

}





/*
====================================
LOAD TASKS
====================================
*/


async function loadTasks(){


try{


const response =
await fetch(

`${API_URL}/tasks/project/${projectId}`,

{

headers:{

"Authorization":
`Bearer ${token}`

}

}

);



const data =
await response.json();



document.getElementById("todo").innerHTML="";
document.getElementById("progress").innerHTML="";
document.getElementById("done").innerHTML="";





data.tasks.forEach(task=>{


const card =
document.createElement("div");



card.className="task-card";



card.innerHTML=`

<h4>
${task.title}
</h4>


<p>
${task.description || ""}
</p>


<p>
Priority:
${task.priority}
</p>


<p>
Assigned:
${task.assignedTo.name}
</p>



<select onchange="updateStatus('${task._id}',this.value)">


<option 
${task.status==="Todo"?"selected":""}>
Todo
</option>


<option 
${task.status==="In Progress"?"selected":""}>
In Progress
</option>


<option 
${task.status==="Done"?"selected":""}>
Done
</option>


</select>



<button onclick="deleteTask('${task._id}')">
Delete
</button>


`;




if(task.status==="Todo"){

document.getElementById("todo")
.appendChild(card);

}


else if(task.status==="In Progress"){


document.getElementById("progress")
.appendChild(card);


}


else{


document.getElementById("done")
.appendChild(card);


}



});




}
catch(error){

console.log(error);

}


}






/*
====================================
CREATE TASK
====================================
*/


async function createTask(){


const title =
document.getElementById("taskTitle").value;


const description =
document.getElementById("taskDescription").value;


const priority =
document.getElementById("priority").value;


const deadline =
document.getElementById("deadline").value;




const user =
JSON.parse(localStorage.getItem("user"));





try{


const response =
await fetch(

`${API_URL}/tasks`,

{


method:"POST",


headers:{


"Content-Type":"application/json",


"Authorization":
`Bearer ${token}`


},


body:JSON.stringify({

title,

description,

project:projectId,


// Assigning task to logged-in user
assignedTo:user.id,


priority,

deadline


})

}

);



const data =
await response.json();



alert(data.message);



loadTasks();



}
catch(error){

console.log(error);

}


}







/*
====================================
UPDATE STATUS
====================================
*/


async function updateStatus(id,status){


await fetch(

`${API_URL}/tasks/${id}`,

{


method:"PUT",


headers:{


"Content-Type":"application/json",


"Authorization":
`Bearer ${token}`


},


body:JSON.stringify({

status

})

}

);



loadTasks();


}








/*
====================================
DELETE TASK
====================================
*/


async function deleteTask(id){



const check =
confirm(
"Delete task?"
);



if(!check)
return;




await fetch(

`${API_URL}/tasks/${id}`,

{


method:"DELETE",


headers:{


"Authorization":
`Bearer ${token}`


}


}

);



loadTasks();



}






function goDashboard(){


window.location.href="dashboard.html";


}



loadTasks();