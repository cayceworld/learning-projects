import {useMemo, useState} from "react";

const messages = [
  {id: 1, sender: "Alice", text: "Hey, how are you?"},
  {id: 2, sender: "Bob", text: "I'm fine, just working on the project."},
  {id: 3, sender: "Charlie", text: "Don't forget about the meeting tomorrow!"},
  {id: 4, sender: "Alice", text: "Sure, I will bring the documents."},
  {id: 5, sender: "David", text: "Can you review my code?"},
  {id: 6, sender: "Eve", text: "Yes, I'll do it later today."},
  {id: 7, sender: "Frank", text: "Let's grab some lunch."},
  {id: 8, sender: "Alice", text: "See you at 3 PM."},
  {id: 9, sender: "Bob", text: "Do you have the updated report?"},
  {id: 10, sender: "Charlie", text: "The weather is nice today."}
];


export default function FilteredMessages() {
  const [search, setSearch] = useState<string>('');
  const [testState, setTestState] = useState<number[]>([])

  const filteredMessages = useMemo(() => {
    console.log('calculate filtered messages');
    return messages.filter((message) => message.text.toLowerCase().includes(search.toLowerCase()) ||
      message.sender.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])


  // const filteredMessages = messages.filter((message) => {
  //   console.log('calculate filtered messages');
  //   return message.text.toLowerCase().includes(search.toLowerCase()) ||
  //     message.sender.toLowerCase().includes(search.toLowerCase())
  // });

  return (
    <div>
      <p>Start your search:</p>
      <input type="text" onChange={(e) => setSearch(e.target.value)}/>
      <ul>{filteredMessages.map((message) => <li
        key={message.id}>Sender:{message.sender} Text: {message.text}</li>)}</ul>
      <button onClick={() => setTestState([1, 2, 3])}>re-render component</button>
    </div>
  )
}