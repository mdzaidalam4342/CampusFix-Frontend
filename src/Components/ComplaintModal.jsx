import { useState } from "react";
import "./ComplaintModal.css";

function ComplaintModal({ onClose }) {

  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);


  const handleSubmit = (e) => {

    e.preventDefault();

    const complaintData = {
      title,
      type,
      location,
      description,
      photo
    };

    console.log("Complaint:", complaintData);

    alert("Complaint submitted successfully!");

    onClose();
  };


  return (
    <div className="complaint-overlay">

      <div className="complaint-modal">

        {/* Close Button */}

        <button
          className="complaint-close"
          onClick={onClose}
        >
          ✕
        </button>


        {/* Icon */}

        <div className="complaint-icon">
          📝
        </div>


        <h2>
          Report an Issue
        </h2>

        <p className="complaint-subtitle">
          Tell us about the problem on your campus
        </p>


        {/* FORM */}

        <form onSubmit={handleSubmit}>

          {/* Issue Title */}

          <div className="complaint-field">

            <label>
              Issue Title
            </label>

            <input
              type="text"
              placeholder="e.g. Classroom fan not working"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              required
            />

          </div>


          {/* Issue Type */}

          <div className="complaint-field">

            <label>
              Issue Type
            </label>

            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value)
              }
              required
            >

              <option value="">
                Select issue type
              </option>

              <option value="classroom">
                Classroom
              </option>

              <option value="furniture">
                Bench / Furniture
              </option>

              <option value="wifi">
                Wi-Fi Problem
              </option>

              <option value="electricity">
                Electricity
              </option>

              <option value="cleanliness">
                Cleanliness
              </option>

              <option value="water">
                Water Problem
              </option>

              <option value="other">
                Other
              </option>

            </select>

          </div>


          {/* Location */}

          <div className="complaint-field">

            <label>
              Location
            </label>

            <input
              type="text"
              placeholder="e.g. Block A, Room 204"
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
              required
            />

          </div>


          {/* Description */}

          <div className="complaint-field">

            <label>
              Description
            </label>

            <textarea
              rows="4"
              placeholder="Describe the problem..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              required
            />

          </div>


          {/* Photo */}

          <div className="complaint-field">

            <label>
              Upload Photo
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setPhoto(e.target.files[0])
              }
            />

          </div>


          {/* Submit */}

          <button
            type="submit"
            className="complaint-submit"
          >
            Submit Complaint →
          </button>

        </form>

      </div>

    </div>
  );
}

export default ComplaintModal;