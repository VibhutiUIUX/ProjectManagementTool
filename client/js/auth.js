const API_URL = "http://localhost:5000/api";



/*
====================================
REGISTER USER
====================================
*/

async function register(){

    const name =
    document.getElementById("name").value;


    const email =
    document.getElementById("email").value;


    const password =
    document.getElementById("password").value;



    try{


        const response =
        await fetch(
            `${API_URL}/auth/register`,
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    name,
                    email,
                    password

                })

            }
        );



        const data =
        await response.json();



        alert(data.message);



        if(data.success){

            window.location.href="login.html";

        }



    }
    catch(error){

        console.log(error);

        alert("Something went wrong");

    }

}





/*
====================================
LOGIN USER
====================================
*/

async function login(){


    const email =
    document.getElementById("email").value;



    const password =
    document.getElementById("password").value;



    try{


        const response =
        await fetch(

            `${API_URL}/auth/login`,

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },


                body:JSON.stringify({

                    email,

                    password

                })

            }

        );



        const data =
        await response.json();




        if(data.success){


            localStorage.setItem(
                "token",
                data.token
            );


            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );



            alert("Login Successful");



            window.location.href =
            "dashboard.html";


        }
        else{


            alert(data.message);


        }



    }
    catch(error){


        console.log(error);


        alert(
            "Login failed"
        );


    }


}