import React, { useState } from "react";
import "./App.css";

export default function App() {
  // Main form state
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    gender: "",
    dob: "",
    jobRole: "",
    coverLetter: "",
    techStack: "",
    resume: null,
  });

  const [resumePreview, setResumePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Controlled input change handler
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file" && files.length) {
      setForm((prev) => ({ ...prev, resume: files[0] }));
      setResumePreview(URL.createObjectURL(files[0]));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Form validation
  const validate = () => {
    const newErr = {};
    if (!form.fullName.trim()) newErr.fullName = "Full Name is required";
    if (!form.email.trim()) newErr.email = "Email is required";
    else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    )
      newErr.email = "Invalid email format";
    if (!form.mobile.trim()) newErr.mobile = "Mobile is required";
    if (!form.gender) newErr.gender = "Please select gender";
    if (!form.dob) newErr.dob = "Date of Birth is required";
    if (!form.jobRole) newErr.jobRole = "Select job role";
    if (form.jobRole === "Developer" && !form.techStack.trim())
      newErr.techStack = "Preferred Tech Stack is required";
    if (!form.coverLetter.trim() || form.coverLetter.length < 100)
      newErr.coverLetter = "Cover letter must be at least 100 characters";
    if (!form.resume) newErr.resume = "Resume file is required";
    return newErr;
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;
    setSubmitting(true);

    // Simulate API/Post
    await new Promise((res) => setTimeout(res, 1300));
    setSubmitted(true);
    setSubmitting(false);

    // Reset form
    setForm({
      fullName: "",
      email: "",
      mobile: "",
      gender: "",
      dob: "",
      jobRole: "",
      coverLetter: "",
      techStack: "",
      resume: null,
    });
    setResumePreview(null);
    setErrors({});
    setTimeout(() => setSubmitted(false), 2500);
  };

  // Disable submit if validation fails
  const isDisabled = Object.keys(validate()).length > 0 || submitting;

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} noValidate>
        <h2>Job Application</h2>
        {/* Personal Details */}
        <fieldset>
          <legend>Personal Details</legend>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            className={errors.fullName ? "error" : ""}
          />
          {errors.fullName && <span className="errormsg">{errors.fullName}</span>}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "error" : ""}
          />
          {errors.email && <span className="errormsg">{errors.email}</span>}
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile"
            value={form.mobile}
            onChange={handleChange}
            className={errors.mobile ? "error" : ""}
          />
          {errors.mobile && <span className="errormsg">{errors.mobile}</span>}
          <div className="gender-row">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={form.gender === "Male"}
                onChange={handleChange}
              />{" "}
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={form.gender === "Female"}
                onChange={handleChange}
              />{" "}
              Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Other"
                checked={form.gender === "Other"}
                onChange={handleChange}
              />{" "}
              Other
            </label>
          </div>
          {errors.gender && <span className="errormsg">{errors.gender}</span>}
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            className={errors.dob ? "error" : ""}
          />
          {errors.dob && <span className="errormsg">{errors.dob}</span>}
        </fieldset>
        {/* Professional Details */}
        <fieldset>
          <legend>Professional Details</legend>
          <select
            name="jobRole"
            value={form.jobRole}
            onChange={handleChange}
            className={errors.jobRole ? "error" : ""}
          >
            <option value="">Select Job Role</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="PM">Project Manager</option>
          </select>
          {errors.jobRole && <span className="errormsg">{errors.jobRole}</span>}
          {form.jobRole === "Developer" && (
            <input
              type="text"
              name="techStack"
              placeholder="Preferred Tech Stack"
              value={form.techStack}
              onChange={handleChange}
              className={errors.techStack ? "error" : ""}
            />
          )}
          {errors.techStack && <span className="errormsg">{errors.techStack}</span>}
          <textarea
            name="coverLetter"
            placeholder="Cover Letter (min 100 chars)"
            rows={6}
            value={form.coverLetter}
            onChange={handleChange}
            className={errors.coverLetter ? "error" : ""}
          />
          {errors.coverLetter && (
            <span className="errormsg">{errors.coverLetter}</span>
          )}
          <input
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            onChange={handleChange}
            className={errors.resume ? "error" : ""}
          />
          {errors.resume && <span className="errormsg">{errors.resume}</span>}
          {resumePreview && (
            <div className="file-preview">
              <span>Resume selected: {form.resume?.name}</span>
            </div>
          )}
        </fieldset>
        {/* UX Feedback */}
        {submitting && <div className="spinner">Submitting...</div>}
        {submitted && (
          <div className="success-msg">Application submitted successfully!</div>
        )}
        <button type="submit" disabled={isDisabled}>
          Submit
        </button>
      </form>
    </div>
  );
}
