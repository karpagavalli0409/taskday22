import { useState } from 'react'
import Root from './root';
import Self from './self';
import Class from './class';
import Variable from './variable';
import Calculation from './calculation';
import Operator from './operator';
import Logical from './logical';
import List from './list';
import Key from './key';
import Attribute from './attribute';

function App () {
  const [Count, setCount]=useState(0)
  
  return (
    <>
    <div>
    <h1>JSX Tasks</h1>
    <Root />
    <Self />
    <Class />
    <Variable />
    <Calculation />
    <Operator />
    <Logical />
    <List />
    <Key />
    <Attribute />
    </div>
    </>
  );
}

export default App;

      