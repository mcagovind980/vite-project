import {createContext,useState} from "react";


export const UserContext=createContext();


export function UserProvider({children}){


const [user,setUser]=useState({
    name:"John",
    email:"john@gmail.com",
    role:"Admin"
});


const updateUser=()=>{

    setUser({
        ...user,
        name:"Alex"
    })

}


return(

<UserContext.Provider 
value={{user,updateUser}}>

{children}

</UserContext.Provider>

)

}

