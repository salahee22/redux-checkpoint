import { useState } from "react"
import { useDispatch } from "react-redux"
import { toggleDone, editTask } from "../redux/taskSlice"
import "./Task.css"

const Task = ({ task }) => {
  const dispatch = useDispatch()
  const [editMode, setEditMode] = useState(false)
  const [newDescription, setNewDescription] = useState(task.description)

  const handleEdit = () => {
    if (newDescription.trim() === "") return
    dispatch(editTask({ id: task.id, description: newDescription }))
    setEditMode(false)
  }

  return (
    <div className={`task-card ${task.isDone ? "task-card--done" : ""}`}>
      {editMode ? (
        <div className="task-card__edit">
          <input
            type="text"
            className="task-card__edit-input"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleEdit()}
            autoFocus
          />
          <div className="task-card__edit-actions">
            <button className="task-card__btn task-card__btn--save" onClick={handleEdit}>
              Sauvegarder
            </button>
            <button
              className="task-card__btn task-card__btn--cancel"
              onClick={() => setEditMode(false)}
            >
              Annuler
            </button>
          </div>
        </div>
      ) : (
        <div className="task-card__view">
          <div className="task-card__info">
            <p className={`task-card__desc ${task.isDone ? "task-card__desc--done" : ""}`}>
              {task.description}
            </p>
            <span className={`task-card__status ${task.isDone ? "task-card__status--done" : "task-card__status--todo"}`}>
              {task.isDone ? "Fait ✅" : "Pas fait ❌"}
            </span>
          </div>
          <div className="task-card__actions">
            <button
              className="task-card__btn task-card__btn--toggle"
              onClick={() => dispatch(toggleDone(task.id))}
            >
              Cocher
            </button>
            <button
              className="task-card__btn task-card__btn--edit"
              onClick={() => setEditMode(true)}
            >
              Modifier
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Task