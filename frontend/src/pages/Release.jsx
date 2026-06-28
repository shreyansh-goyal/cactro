import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import './Release.css';

function Release() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [steps, setSteps] = useState({});

  useEffect(() => {
    if (id) {
      fetchRelease();
    }
  }, []);

  const fetchRelease = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:3001/releases/${id}`
      );

      setName(data.name);
      setDate(data.date.slice(0, 10));
      setAdditionalInfo(data.additionalInfo || "");
      setSteps(data.steps);
    } catch (error) {
      console.log(error);
    }
  };

  const createRelease = async () => {
    await axios.post("http://localhost:3001/releases", {
      name,
      date,
      additionalInfo,
    });

    navigate("/");
  };

  const updateInfo = async () => {
    await axios.patch(
      `http://localhost:3001/releases/${id}/info`,
      {
        additionalInfo,
      }
    );

    alert("Saved");
  };

  const updateStep = async (step, completed) => {
    await axios.patch(
      `http://localhost:3001/releases/${id}/steps`,
      {
        step,
        completed,
      }
    );

    setSteps({
      ...steps,
      [step]: completed,
    });
  };

return (
  <div className="container">
    <h1>{id ? "Release" : "New Release"}</h1>

    <div className="card">

      <div className="form-row">

        <div className="form-group">
          <label>Release</label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Release Name"
          />
        </div>

        <div className="form-group">
          <label>Date</label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

      </div>

        {id && (      
        <div className="steps">

        <h3>Steps</h3>

        {Object.entries(steps).map(([step, completed]) => (
          <div className="step" key={step}>

            <input
              type="checkbox"
              checked={completed}
              onChange={(e) =>
                updateStep(step, e.target.checked)
              }
            />

            <span>{step}</span>

          </div>
        ))}

      </div>)}


      <div className="form-group">

        <label>Additional Information</label>

        <textarea
          value={additionalInfo}
          onChange={(e) =>
            setAdditionalInfo(e.target.value)
          }
        />

      </div>

      <div className="actions">

        <button onClick={id ? updateInfo : createRelease}>
          {id ? "Save Changes" : "Create Release"}
        </button>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          Back
        </button>

      </div>

    </div>
  </div>
);
}

export default Release;