import { useState, useRef, useEffect } from "react";
import { departments, years, subjects } from "../utils/helpers";

const emptyForm = {
  name: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "",
  year: "",
  gender: "Male",
  admissionDate: "",
  status: "Active",
  marks: ["", "", "", "", ""],
};

const inputStyle = "border border-gray-400 rounded p-1 w-full bg-white";

function Field({ label, id, error, children }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="font-bold mb-1">
        {label}
      </label>
      {children}
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}

function StudentForm({ students, initialData, onSubmit, buttonLabel }) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleMarkChange(index, value) {
    const marks = [...form.marks];
    marks[index] = value;
    setForm({ ...form, marks });
  }

  function validate() {
    const newErrors = {};
    const currentId = initialData ? initialData.studentId : null;

    if (form.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    if (form.rollNumber.trim() === "") {
      newErrors.rollNumber = "Roll number is required";
    } else if (
      students.some(
        (s) => s.rollNumber === form.rollNumber.trim() && s.studentId !== currentId
      )
    ) {
      newErrors.rollNumber = "Roll number already exists";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (form.department === "") {
      newErrors.department = "Select a department";
    }

    if (form.year === "") {
      newErrors.year = "Select a year";
    }

    if (form.admissionDate === "") {
      newErrors.admissionDate = "Admission date is required";
    }

    if (form.marks.some((m) => m === "" || Number(m) < 0 || Number(m) > 100)) {
      newErrors.marks = "Enter marks between 0 and 100 for every subject";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onSubmit({
      ...form,
      name: form.name.trim(),
      rollNumber: form.rollNumber.trim(),
      marks: form.marks.map(Number),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-gray-300 p-5 max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Name" id="name" error={errors.name}>
          <input
            id="name"
            name="name"
            ref={nameRef}
            className={inputStyle}
            type="text"
            value={form.name}
            onChange={handleChange}
          />
        </Field>

        <Field label="Roll Number" id="rollNumber" error={errors.rollNumber}>
          <input
            id="rollNumber"
            name="rollNumber"
            className={inputStyle}
            type="text"
            value={form.rollNumber}
            onChange={handleChange}
          />
        </Field>

        <Field label="Email Address" id="email" error={errors.email}>
          <input
            id="email"
            name="email"
            className={inputStyle}
            type="email"
            value={form.email}
            onChange={handleChange}
          />
        </Field>

        <Field label="Phone Number" id="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            className={inputStyle}
            type="text"
            value={form.phone}
            onChange={handleChange}
          />
        </Field>

        <Field label="Department" id="department" error={errors.department}>
          <select
            id="department"
            name="department"
            className={inputStyle}
            value={form.department}
            onChange={handleChange}
          >
            <option value="">Select department</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Year of Study" id="year" error={errors.year}>
          <select
            id="year"
            name="year"
            className={inputStyle}
            value={form.year}
            onChange={handleChange}
          >
            <option value="">Select year</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Gender" id="gender">
          <select
            id="gender"
            name="gender"
            className={inputStyle}
            value={form.gender}
            onChange={handleChange}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </Field>

        <Field label="Admission Date" id="admissionDate" error={errors.admissionDate}>
          <input
            id="admissionDate"
            name="admissionDate"
            className={inputStyle}
            type="date"
            value={form.admissionDate}
            onChange={handleChange}
          />
        </Field>

        <Field label="Status" id="status">
          <select
            id="status"
            name="status"
            className={inputStyle}
            value={form.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </Field>
      </div>

      <h3 className="font-bold mt-5 mb-2">Marks (out of 100)</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {subjects.map((subject, index) => (
          <div key={subject} className="flex flex-col">
            <label htmlFor={"mark" + index} className="text-sm">
              {subject}
            </label>
            <input
              id={"mark" + index}
              className={inputStyle}
              type="number"
              value={form.marks[index]}
              onChange={(e) => handleMarkChange(index, e.target.value)}
            />
          </div>
        ))}
      </div>
      {errors.marks && <p className="text-red-600 text-sm mt-1">{errors.marks}</p>}

      <button type="submit" className="mt-5 bg-[#104e64] text-white px-4 py-2 rounded">
        {buttonLabel}
      </button>
    </form>
  );
}

export default StudentForm;