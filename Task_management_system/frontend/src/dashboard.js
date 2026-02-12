import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/boards", {
      headers: { Authorization: token }
    })
    .then(res => setBoards(res.data));
  }, []);

  return (
    <div>
      <h2>Your Boards</h2>
      {boards.map(board => (
        <div key={board._id}>
          <h3>{board.title}</h3>
          {board.lists.map(list => (
            <div key={list._id}>
              <h4>{list.title}</h4>
              {list.tasks.map(task => (
                <p key={task._id}>{task.title}</p>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
