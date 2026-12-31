import React from 'react'
import ParentComp from './components/PropsNStates/ParentComp'
import { reactFunction } from './components/PropsNStates/reactFunction'
import ConditionRender from './components/ConditionalRendering/ConditionRender'

import State from "./components/Hooks/State"
import Effect from './components/Hooks/Effect'

const App = () => {
  return (
    <div>
      {/* {reactFunction(10, 20)} */}
      {/* <ParentComp /> */}
      {/* <ConditionRender/> */}
      {/* <State/> */}

      <Effect/>



    </div>
  )
}
export default App