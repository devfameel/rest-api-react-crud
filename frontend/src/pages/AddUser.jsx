import { useState } from "react"
import { Navigate, useNavigate } from "react-router-dom";
import API_URL from "../config"; 
import "./AddUser.css";

export default function AddUser()
{
const navigate = useNavigate();
 const[loading , setLoading] = useState(false)
const[formData , setFormData] = useState(
    {name: "",
      className : "",
      rollNo : "",
      event : "",
      status : "Participate"  
    }
);

const handleChange = (e) =>{
    setFormData ({
        ...formData,[e.target.name] : e.target.value
    });
};
const handleSubmit = async (e)=>{
    e.preventDefault();

    if(!formData.name || !formData.className || !formData.rollNo || !formData.status || !formData.event)
    {
        alert("Please Fill All Fields.........");
        return
    }

    setLoading(true);
    try{
        const response = await fetch(`${API_URL}/add`,{
            method : "POST",
            headers :{
                "Content-Type": "application/json",
            },
            body : JSON.stringify(formData),
        });
        if(response.ok){
            alert("Student added Successfully...............");
            setFormData({
                name:"",
                className:"",
                rollNo:"",
                event:"",
                status:"Participate",
            });
            navigate("/manage") ;

        }
         else{
             alert("Failed to add student....");
        }

    }
    catch(err)
    {
        alert("Error:"+err.message);
    }
};




  

    return(
        <div>
           <h1>Add New Student</h1> 
           <form onSubmit={handleSubmit}>
                <div>
                    <label>Student Name</label>
                    <input
                        type="text"
                        name = "name"
                        placeholder="Enter the Student Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                </div>
                <div>
                    <label >Class</label>
                    <select name="className" value={formData.className} onChange={handleChange} required>
                        <option value="">Select Class</option>
                        <option value="First Year">First Year</option>
                        <option value="Second Year">Second Year</option>
                        <option value="Third Yeart">Third Year</option>
                        <option value="Fourth Year">Fourth Year</option>

                    </select>
                </div>
                
                <div>
                    <label>Student RollNo</label>
                    <input
                        type="text"
                        name = "rollNo"
                        placeholder="Enter the Student Roll No" 
                        value={formData.rollNo}
                        onChange={handleChange}

                        required
                    />

                </div>

                <div>
                    <label>Student Event</label>
                    <input
                        type="text"
                        name = "event"
                        placeholder="Enter Event = eg . 'High Jumb'"
                        value={formData.event}
                        onChange={handleChange}
                        required
                    />

                </div>
                <div>
                    <label >Set Status</label>
                    <select name="status" value={formData.status} onChange={handleChange} required>
                        <option value="First">First</option>
                        <option value="Second">Second</option>
                        <option value="Third">Third</option>
                        <option value="Participate">Participate</option>

                    </select>
                </div>

                <button type="submit">
                    {loading ? "Saving........" :"Add Student"}
                </button>
           </form>
           <div>
            <button onClick={()=> navigate(-1)}>Go Back</button>
           </div>
        </div>
    )
} 
