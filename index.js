import { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import axios from "axios"; 
import  "./index.css";
import { error } from "console";
function App() {
  const [task, setTask] = useState("");
  const [arr,setArr]=useState([]);
 useEffect( ()=>{axios.get("http://localhost:3000/getalltodos").then(res=>{
    setArr(res.data);
  })},[])
  return (
  <div className="app">
    <h1 className="title">Todo App</h1>
    <AddTodo text={task} setText={setTask} arr={arr} setArr={setArr} />
    <DisplayTodo arr={arr} setArr={setArr} />
  </div>
);

}

function AddTodo({ text, setText, arr, setArr }) {
  return (
    <div className="add-todo">
      <input
        type="text"
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="add-btn" onClick={() => {
        axios.post("http://localhost:3000/addtodo", { task: text, done: false })
          .then(res => {
            if (res.data && res.data._id) {
              setArr(prev => [...prev, res.data]);
              setText("");
            }
          });
      }}>
        Add
      </button>
    </div>
  );
}

function DisplayTodo({ arr, setArr }) {
  return (
    <div className="todo-list">
      {arr.map(item => (
        <div className={`todo-item ${item.done ? "done" : ""}`} key={item._id}>
          <div>
            <h3>{item.taskName}</h3>
            <span>{item.done ? "Done" : "Pending"}</span>
          </div>

          <div className="actions">
            <button
              className="done-btn"
              onClick={() => {
                axios.put(`http://localhost:3000/todos/${item._id}`, {
                  done: true
                }).then(res => setArr(res.data));
              }}
            >
              Mark Done
            </button>

            <button
              className="delete-btn"
              onClick={() => {
                axios.delete(`http://localhost:3000/delete/${item._id}`)
                  .then(res => setArr(res.data));
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <App/>
);