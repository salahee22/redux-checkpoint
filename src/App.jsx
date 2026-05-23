import AddTask from "./components/AddTask"
import ListTask from "./components/ListTask"
import Filter from "./components/Filter"
import "./App.css"

const App = () => {
  return (
    <div className="app-container">
      <h1 className="app-title">Redux Todo App</h1>
      <AddTask />
      <Filter />
      <ListTask />
    </div>
  )
}

export default App
