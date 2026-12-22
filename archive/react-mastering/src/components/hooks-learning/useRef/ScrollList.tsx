import {useRef, useState} from "react";

const items = [
  "Item 0",
  "Item 1",
  "Item 2",
  "Item 3",
  "Item 4",
  "Item 5",
  "Item 6",
  "Item 7",
  "Item 8",
  "Item 9",
  "Item 10",
  "Item 11",
  "Item 12",
  "Item 13",
  "Item 14",
  "Item 15",
  "Item 16",
  "Item 17",
  "Item 18",
  "Item 19"
];


export default function ScrollList() {
  const [index, setIndex] = useState<string>('');
  const itemsRefs = useRef<(HTMLLIElement | null)[]>([]);

  function handleClick() {
    const i = Number(index);
    if (!isNaN(i) && i >= 0 && i <= 19) {
      itemsRefs.current[i]?.scrollIntoView();
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const i = Number(e.target.value);

    if (e.target.value === '') {
      setIndex('');
      return
    }

    if (!isNaN(i) && i >= 0 && i <= 19) {
      setIndex(e.target.value.trim())
    }
  }

  return (
    <div>
      <ul style={{height: '55px', overflowY: "scroll", border: '1px solid black'}}>
        {items.map((item, index) => <li key={index} ref={(el) => itemsRefs.current[index] = el}>{item}</li>)}
      </ul>
      <input value={index} type="text" inputMode="numeric" onChange={handleChange}/>
      <button type='button' onClick={handleClick} disabled={index.trim() === ''}>Scroll to index</button>
    </div>
  )
}