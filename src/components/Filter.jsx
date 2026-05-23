import { useDispatch, useSelector } from "react-redux"
import { setFilter } from "../redux/taskSlice"
import "./Filter.css"

const Filter = () => {
  const dispatch = useDispatch()
  const currentFilter = useSelector((state) => state.tasks.filter)

  const filters = [
    { key: "all", label: "Toutes" },
    { key: "done", label: "Faites" },
    { key: "notDone", label: "Pas faites" },
  ]

  return (
    <div className="filter">
      {filters.map((f) => (
        <button
          key={f.key}
          className={`filter__btn ${currentFilter === f.key ? "filter__btn--active" : ""}`}
          onClick={() => dispatch(setFilter(f.key))}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}

export default Filter