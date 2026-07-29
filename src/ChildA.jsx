import React from 'react'
import React from './ChildA'

const App=()=>
{
   let name="ubaid"
  return(
<>
<div>
    App Component
<ChildA name={name}/>
</div>
</>

  )
}
export default ChildA