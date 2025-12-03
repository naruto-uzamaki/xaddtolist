import "./Card.css";

export default function Card({ taskItem, handleDelete }) {
  return (
    <div className="card">
      <p>{taskItem.task}</p>
      <button className="removebtn" onClick={(e) => handleDelete(taskItem.id)}>
        Remove
      </button>
    </div>
  );
}
