import { useState } from "react";
import "./InstitutionModal.css";

function InstitutionModal({ onClose }) {

  const [formData, setFormData] = useState({
    institutionName: "",
    institutionId: "",
    institutionType: "",
    officialEmail: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    adminName: "",
    adminEmail: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    // Password validation

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Institution Data:", formData);

    alert("Institution registration submitted!");

    onClose();
  };


  return (
    <div className="institution-overlay">

      <div className="institution-modal">

        {/* Close Button */}

        <button
          className="institution-close"
          onClick={onClose}
        >
          ×
        </button>


        {/* Header */}

        <div className="institution-header">

          <div className="institution-icon">
            🏫
          </div>

          <h2>
            Register Institution
          </h2>

          <p>
            Register your college, school or university
            with CampusFix.
          </p>

        </div>


        <form onSubmit={handleSubmit}>

          {/* =========================
              INSTITUTION INFORMATION
          ========================== */}

          <h3 className="form-section-title">
            Institution Information
          </h3>


          <div className="form-row">

            {/* Institution Name */}

            <div className="form-group">

              <label>
                Institution Name
              </label>

              <input
                type="text"
                name="institutionName"
                value={formData.institutionName}
                onChange={handleChange}
                placeholder="Enter institution name"
                required
              />

            </div>


            {/* Institution ID */}

            <div className="form-group">

              <label>
                Institution ID
              </label>

              <input
                type="text"
                name="institutionId"
                value={formData.institutionId}
                onChange={handleChange}
                placeholder="e.g. CAMPUS001"
                required
              />

            </div>

          </div>


          {/* Institution Type */}

          <div className="form-group">

            <label>
              Institution Type
            </label>

            <select
              name="institutionType"
              value={formData.institutionType}
              onChange={handleChange}
              required
            >

              <option value="">
                Select institution type
              </option>

              <option value="school">
                School
              </option>

              <option value="college">
                College
              </option>

              <option value="university">
                University
              </option>

              <option value="institute">
                Institute
              </option>

            </select>

          </div>


          {/* =========================
              CONTACT INFORMATION
          ========================== */}

          <h3 className="form-section-title">
            Contact Information
          </h3>


          <div className="form-row">

            {/* Email */}

            <div className="form-group">

              <label>
                Official Email
              </label>

              <input
                type="email"
                name="officialEmail"
                value={formData.officialEmail}
                onChange={handleChange}
                placeholder="admin@college.edu"
                required
              />

            </div>


            {/* Phone */}

            <div className="form-group">

              <label>
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                required
              />

            </div>

          </div>


          {/* Address */}

          <div className="form-group">

            <label>
              Address
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter institution address"
              rows="3"
              required
            />

          </div>


          <div className="form-row">

            {/* City */}

            <div className="form-group">

              <label>
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                required
              />

            </div>


            {/* State */}

            <div className="form-group">

              <label>
                State
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
              />

            </div>

          </div>


          {/* =========================
              ADMIN INFORMATION
          ========================== */}

          <h3 className="form-section-title">
            Administrator Account
          </h3>


          {/* Admin Name */}

          <div className="form-group">

            <label>
              Administrator Name
            </label>

            <input
              type="text"
              name="adminName"
              value={formData.adminName}
              onChange={handleChange}
              placeholder="Enter administrator name"
              required
            />

          </div>


          {/* Admin Email */}

          <div className="form-group">

            <label>
              Administrator Email
            </label>

            <input
              type="email"
              name="adminEmail"
              value={formData.adminEmail}
              onChange={handleChange}
              placeholder="admin@example.com"
              required
            />

          </div>


          {/* Password */}

          <div className="form-row">

            <div className="form-group">

              <label>
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                required
                minLength="6"
              />

            </div>


            <div className="form-group">

              <label>
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
                minLength="6"
              />

            </div>

          </div>


          {/* Terms */}

          <div className="terms-container">

            <input
              type="checkbox"
              id="terms"
              required
            />

            <label htmlFor="terms">
              I agree to the CampusFix Terms &
              Conditions.
            </label>

          </div>


          {/* Submit */}

          <button
            type="submit"
            className="institution-submit"
          >
            Register Institution →
          </button>

        </form>

      </div>

    </div>
  );
}

export default InstitutionModal;