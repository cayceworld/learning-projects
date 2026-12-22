import {useReducer} from "react";

type Action = { type: 'increment', payload: number } | { type: 'decrement', payload: number } | { type: 'reset' };

function counterReducer(state: number, action: Action): number {
  switch (action.type) {
    case 'increment':
      return state + action.payload;
    case 'decrement':
      return state - action.payload;
    case 'reset':
      return 0;
    default:
      return state;
  }
}

export default function Counter() {
  const [count, dispatch] = useReducer(counterReducer, 0);


  return (
    <div>
      <p>Count:{count}</p>
      <button onClick={() => dispatch({type: 'reset'})}>Reset</button>
      <button onClick={() => dispatch({type: 'increment', payload: 1})}>Increment</button>
      <button onClick={() => dispatch({type: 'increment', payload: 5})}> Increment by 5</button>
      <button onClick={() => dispatch({type: 'decrement', payload: 1})}>Decrement</button>
      <button onClick={() => dispatch({type: 'decrement', payload: 5})}>Decrement by 5</button>
    </div>
  )
}