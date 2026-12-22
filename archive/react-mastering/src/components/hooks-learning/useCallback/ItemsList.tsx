import React, {useCallback, useState} from "react";

const initialItems = [
  {id: 1, name: 'Apples'},
  {id: 2, name: 'Oranges'},
  {id: 3, name: 'Bananas'},
  {id: 4, name: 'Grapes'},
  {id: 5, name: 'Strawberries'},
];

type Item = {
  id: number,
  name: string
}

export default function ItemsList() {
  const [items, setItems] = useState<Item[]>(initialItems);


  const remove = useCallback((item: Item) => {
    setItems((prev) => prev.filter((prevItem) => prevItem.id !== item.id))
  }, [])


  // function remove(item: Item) {
  //   setItems((prev) => prev.filter((prevItem) => prevItem.id !== item.id))
  // }
  // uncomment to see the difference between plain and memoized function

  return (
    <ul style={{width: '200px', margin: '0 auto', border: '1px solid black'}}>{items.map((item) =>
      <Item item={item} onClick={remove} key={item.id}/>)}</ul>
  )
}

type ItemProps = {
  item: Item,
  onClick: (item: Item) => void
}

const Item = React.memo(function Item({item, onClick}: ItemProps) {
  console.log('render Child')

  return (
    <div style={{display: 'flex', justifyContent: 'space-between'}}>
      <li onClick={() => onClick(item)}>{item.name}</li>
      <button onClick={() => onClick(item)}>remove</button>
    </div>
  )
})

