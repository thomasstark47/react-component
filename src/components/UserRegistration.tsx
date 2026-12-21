import { useState, type ChangeEvent } from "react";

const hobbies = [
  { value: "music", name: "Music" },
  { value: "movie", name: "Movies" },
  { value: "plastic-model", name: "Plastic Model" },
];

const genders = [
  { value: "male", name: "Male" },
  { value: "female", name: "Female" },
  { value: "others", name: "Others" },
];

const departments = [
  {
    value: "it",
    name: "IT",
    jobs: [
      { value: "general-staff", name: "General Staff" },
      { value: "developer", name: "Developer" },
      { value: "system-analyst", name: "System Analyst" },
    ],
  },
  {
    value: "accounting",
    name: "Accounting",
    jobs: [
      { value: "accountant", name: "Accountant" },
      { value: "auditor", name: "Auditor" },
      { value: "finance-officer", name: "Finance Officer" },
    ],
  },
  {
    value: "hr",
    name: "Human Resources",
    jobs: [
      { value: "recruiter", name: "Recruiter" },
      { value: "hr-officer", name: "HR Officer" },
      { value: "hr-manager", name: "HR Manager" },
    ],
  },
];

type FormData = {
  username: string;
  firstname: string;
  lastname: string;
  gender: string;
  hobbies: string[];
  department: string;
  job: string;
};

const defaultForm: FormData = {
  username: "",
  firstname: "",
  lastname: "",
  gender: "male",
  hobbies: [],
  department: departments[0].value,
  job: departments[0].jobs[0].value,
};

const styles = {
  page: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "24px",
    textAlign: "start" as const,
    color: "#555",
  },
  title: { fontSize: "24px", fontWeight: 600 },
  row: { display: "flex", alignItems: "center", marginBottom: "12px" },
  label: { width: "140px", flexShrink: 0 },
  input: { padding: "6px", width: "220px" },
  option: { marginRight: "16px" },
  buttons: { display: "flex", justifyContent: "flex-end", gap: "10px" },
  resetBtn: { padding: "6px 16px", cursor: "pointer" },
  submitBtn: {
    padding: "6px 16px",
    cursor: "pointer",
    background: "blue",
    color: "white",
    border: "none",
    borderRadius: "4px",
  },
  resultRow: { display: "flex", marginBottom: "6px" },
};

function UserRegistration() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [submitted, setSubmitted] = useState<FormData | null>(null);

  const jobOptions =
    departments.find((d) => d.value === form.department)?.jobs ?? [];

  const onTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const onGenderChange = (event: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, gender: event.target.value });
  };

  const onHobbyChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    const updated = checked
      ? [...form.hobbies, value]
      : form.hobbies.filter((h) => h !== value);
    // keep the same order as the hobbies list
    const ordered = hobbies.map((h) => h.value).filter((v) => updated.includes(v));
    setForm({ ...form, hobbies: ordered });
  };

  const onDepartmentChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const department = event.target.value;
    const firstJob =
      departments.find((d) => d.value === department)?.jobs[0].value ?? "";
    setForm({ ...form, department, job: firstJob });
  };

  const onJobChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setForm({ ...form, job: event.target.value });
  };

  const onSubmit = () => {
    setSubmitted({ ...form });
  };

  const onReset = () => {
    setForm(defaultForm);
    setSubmitted(null);
  };

  return (
    <div style={styles.page}>
      <div style={styles.title}>User Registration</div>
      <hr />

      <div>
        <div style={styles.row}>
          <label htmlFor="username" style={styles.label}>Username</label>
          <input
            style={styles.input}
            type="text"
            id="username"
            name="username"
            value={form.username}
            onChange={onTextChange}
          />
        </div>

        <div style={styles.row}>
          <label htmlFor="firstname" style={styles.label}>Firstname</label>
          <input
            style={styles.input}
            type="text"
            id="firstname"
            name="firstname"
            value={form.firstname}
            onChange={onTextChange}
          />
        </div>

        <div style={styles.row}>
          <label htmlFor="lastname" style={styles.label}>Lastname</label>
          <input
            style={styles.input}
            type="text"
            id="lastname"
            name="lastname"
            value={form.lastname}
            onChange={onTextChange}
          />
        </div>

        <div style={styles.row}>
          <label htmlFor="gender-0" style={styles.label}>Gender</label>
          <div>
            {genders.map((gender, index) => (
              <label key={gender.value} style={styles.option}>
                <input
                  type="radio"
                  id={`gender-${index}`}
                  name="gender"
                  value={gender.value}
                  checked={form.gender === gender.value}
                  onChange={onGenderChange}
                />
                {gender.name}
              </label>
            ))}
          </div>
        </div>

        <div style={styles.row}>
          <label htmlFor="hobby-0" style={styles.label}>Hobbies</label>
          <div>
            {hobbies.map((hobby, index) => (
              <label key={hobby.value} style={styles.option}>
                <input
                  type="checkbox"
                  id={`hobby-${index}`}
                  name="hobby"
                  value={hobby.value}
                  checked={form.hobbies.includes(hobby.value)}
                  onChange={onHobbyChange}
                />
                {hobby.name}
              </label>
            ))}
          </div>
        </div>

        <div style={styles.row}>
          <label htmlFor="department" style={styles.label}>Department</label>
          <select
            id="department"
            name="department"
            value={form.department}
            onChange={onDepartmentChange}
          >
            {departments.map((d) => (
              <option key={d.value} value={d.value}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.row}>
          <label htmlFor="job" style={styles.label}>Job Position</label>
          <select id="job" name="job" value={form.job} onChange={onJobChange}>
            {jobOptions.map((job) => (
              <option key={job.value} value={job.value}>
                {job.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <hr />

      <div style={styles.buttons}>
        <button style={styles.resetBtn} onClick={onReset}>Reset</button>
        <button style={styles.submitBtn} onClick={onSubmit}>Submit</button>
      </div>

      {submitted && (
        <div style={{ marginTop: "20px" }}>
          <div style={styles.resultRow}>
            <span style={styles.label}>Username</span>
            <span>{submitted.username}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Firstname</span>
            <span>{submitted.firstname}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Lastname</span>
            <span>{submitted.lastname}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Hobbies</span>
            <span>{submitted.hobbies.join(",")}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Gender</span>
            <span>{submitted.gender}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Job</span>
            <span>{submitted.job}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserRegistration;