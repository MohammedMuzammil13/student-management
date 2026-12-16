import { useState } from "react";

function Form()
{
    const[name,setName]=useState("");
    const[rollno,setRollno]=useState("");
    const[email,setEmail]=useState("");
    const[phone,setPhone]=useState("");
    const[department,setDepartment]=useState("");
    const[year,setYear]=useState("");
    const[gender,setGender]=useState("Male");
    const[admissionDate,setAdmissionDate]=useState("");

    const[students,setStudents]=useState([]);

    const inputStyle="border border-gray-400 rounded p-1";

    function handleSubmit(e)
    {
        e.preventDefault();

        const student={
            id:Date.now(),
            name,
            rollno,
            email,
            phone,
            department,
            year,
            gender,
            admissionDate
        };

        setStudents([...students,student]);

        setName("");
        setRollno("");
        setEmail("");
        setPhone("");
        setDepartment("");
        setYear("");
        setGender("Male");
        setAdmissionDate("");
    }

    return(
        <>
            <div className="min-h-screen flex flex-col items-center justify-center">
                <form className="flex gap-3" onSubmit={handleSubmit}>
                    <div className="flex flex-col">
                    <label htmlFor="">Name:</label>
                    <input className={inputStyle} type="text" required value={name} onChange={e=>{setName(e.target.value)}}/>
                    <label htmlFor="">Roll No:</label>
                    <input className={inputStyle} type="number" required value={rollno} onChange={e=>{setRollno(e.target.value)}} />
                    <label htmlFor="">Email Address:</label>
                    <input className={inputStyle} type="text" required value={email} onChange={e=>{setEmail(e.target.value)}} />
                    <label htmlFor="">Phone Number:</label>
                    <input className={inputStyle} type="number" required value={phone} onChange={e=>{setPhone(e.target.value)}} />
                    </div>
                    <div className="flex flex-col">
                    <label htmlFor="">Department</label>
                    <input className={inputStyle} type="text" required value={department} onChange={e=>{setDepartment(e.target.value)}} />
                    <label htmlFor="">Year of study</label>
                    <input className={inputStyle} type="number" required value={year} onChange={e=>{setYear(e.target.value)}} />
                    <label htmlFor="">Gender</label>
                    <select className={inputStyle} name="Gender" id="" value={gender} onChange={e=>{setGender(e.target.value)}}>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <label htmlFor="">Admission Date</label>
                    <input className={inputStyle} type="date" required value={admissionDate} onChange={e=>{setAdmissionDate(e.target.value)}} />
                    </div>
                    <div className="flex self-end">
                        <button className="border border-gray-400 rounded p-1 mt-2" type="submit">Register</button>
                    </div>
                </form>

                <h3>Students ({students.length})</h3>
                <ul>
                    {students.map(s=>(
                        <li key={s.id}>{s.name} - {s.rollno}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default Form;