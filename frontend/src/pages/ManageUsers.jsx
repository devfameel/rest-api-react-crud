import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useEffect } from "react"
import API_URL from "../config"; 
import "./ManageUsers.css";

export default function ManageUsers(){
   
    const navigate = useNavigate()
    const[students , setStudents] = useState([])

    const loadStudent = async ()=>{
        try{
        const res = await fetch(`${API_URL}/all`);
        const data = await res.json();
        setStudents(data)
        }
        catch(error)
        {
            alert("Failed to Loead Student");
        }
    }


    const deleteStudent = async (id , name)=>{
        if(!window.confirm(`Delete "${name}" permenantily`)) return

        try{
           await fetch(`${API_URL}/${id}`,{
                method : "DELETE",
            });

            alert("Deleted Successfullyy");
            loadStudent();
        }
        catch(erro)
        {
            alert("DElete Failed...");
        }

    }
    useEffect(()=>{
        loadStudent();
    },[]);

    
    
    
    return (
        <div className="manage-container">
            <button className="add-btn" onClick={()=>navigate("/add")}>
                +Add New Student
      </button>
      <div className="table-wrapper">
        <table className="students-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Class</th>
                <th>Roll No</th>
                <th>Event</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
                {students.map((std)=>(
                    <tr>
                        <td>{std.id}</td>
                        <td>{std.name}</td>
                        <td>{std.className}</td>
                        <td>{std.rollNo}</td>
                        <td>{std.event}</td>
                        <td>{std.status}</td>
                        <td className="action-cell">

                            <button className="edit-btn" onClick={()=> navigate(`/edit/${std.id}`)}>Edit</button>

                            <button className="delete-btn" onClick={()=>deleteStudent(std.id , std.name)}>Delete</button>
                        </td>
                    </tr>


                ))}

            </tbody>

        </table>
      </div>


        </div>
    )
} 
