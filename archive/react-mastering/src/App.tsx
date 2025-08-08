// import "./styles.css";
// import ThemeButton, {ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
// import {useContext} from "react";
// import UserPanel from "./components/hooks-learning/useContext/UserContext";
// import LanguageSwitcher, {
//   WelcomeMessage
// } from "./components/hooks-learning/useContext/LanguageContext";
// import {Listener} from "./components/hooks-learning/useCallback/Listener";
// import TaskList from "./components/TaskList";
//
//
// export default function App() {
//   const {theme} = useContext(ThemeContext);
//
//   return (
//     <div className="App" style={{background: `${theme}`}}>
//
//       <ThemeButton/>
//       <h1 style={{color: 'rgb(255, 210, 215)'}}>Hello CodeSandbox</h1>
//       <h2>Start editing to see some magic happen!!</h2>
//
//       <UserPanel/>
//       <LanguageSwitcher/>
//       <WelcomeMessage/>
//
//       <TaskList/>
//     </div>
//   )
// }

import React, {useState, memo} from 'react';

const Child = memo(({data}: { data: number[] }) => {
  console.log('Child rendered');
  return <div>{data.join(', ')}</div>;
});

export default function App() {
  const [arr, setArr] = useState([1, 2, 3]);

  return (
    <div>
      <button onClick={() => setArr([1, 2, 3])}>Set new array [1,2,3]</button>
      <Child data={arr}/>
    </div>
  );
}

// import {memo, useState} from 'react';
//
// type ChildProp = {
//   count: number
// }
//
// const Child = memo(({count}: ChildProp) => {
//   console.log('Child rendered');
//   return <div>Count: {count}</div>;
// });
//
// export default function App() {
//   const [count, setCount] = useState(0);
//
//   return (
//     <div>
//       <button onClick={() => setCount(c => c)}>Re-render with same count</button>
//       <Child count={count}/>
//     </div>
//   );
// }