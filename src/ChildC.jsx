import React, { useContext } from 'react'
import React from './ChildC'

const App=()=>
{
    // let name="ubaid"
    const name=useContext(data)
    return(
<>
{/* App Component */}
<h1>rama</h1>
<ChildA name={name}/>
</>

    )
}
export default ChildC