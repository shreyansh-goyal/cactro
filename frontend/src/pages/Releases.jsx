import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import './Releases.css'

function Releases() {
  const navigate = useNavigate();

  const [releases, setReleases] = useState([]);

  const fetchReleases = async () => {
    try {
      const response = await axios.get("http://localhost:3001/releases");
      setReleases(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReleases();
  }, []);

  const deleteRelease = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/releases/${id}`);
      fetchReleases();
    } catch (error) {
      console.log(error);
    }
  };

  return (
<div className="container">

  <h1>ReleaseCheck</h1>

  <p>Your all-in-one release checklist tool</p>

  <div className="table-card">

    <div className="top-bar">
      <button onClick={() => navigate("/new")}>
        New Release
      </button>
    </div>

      <table>

        <thead>
          <tr>
            <th>Release</th>
            <th>Date</th>
            <th>Status</th>
            <th>View</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>

          {releases.map((release) => (

            <tr key={release.id}>

              <td>{release.name}</td>

              <td>
                {new Date(release.date).toLocaleDateString()}
              </td>

              <td>{release.status}</td>

              <td>
                <button
                  onClick={() => navigate(`/release/${release.id}`)}
                >
                  View
                </button>
              </td>

              <td>
                <button
                  onClick={() => deleteRelease(release.id)}
                >
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

  </div>

</div>
  );
}

export default Releases;