import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTask } from "../redux/taskSlice"
import "./AddTask.css"

const AddTask = () => {
  const [description, setDescription] = useState("")
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (description.trim() === "") return
    dispatch(addTask({
      id: Date.now(),
      description,
      isDone: false,
    }))
    setDescription("")
  }

  return (
    <div className="add-task">
      <input
        type="text"
        className="add-task__input"
        placeholder="Ajouter une tâche..."
        value={description}
         onChange={(e) => setDescription(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <button className="add-task__btn" onClick={handleAdd}>
        Ajouter
      </button>
    </div>
  )
}

export default AddTask
