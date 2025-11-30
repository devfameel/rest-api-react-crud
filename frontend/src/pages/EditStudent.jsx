import { useParams  , useNavigate} from "react-router-dom";
import { useState , useEffect } from "react";
import API_URL from "../config"; 
import "./EditStudent.css";

export default function EditStudent()
{
    const {id} = useParams();
    const navigate = useNavigate();

    const [formData , setFormData] = useState({
            name: "",
            className: "",
            rollNo: "",
            event: "",
            status: "Participate",


    });

    useEffect(()=>{
        const fetchStudent = async ()=>{
            try{
            const res = await fetch(`${API_URL}/${id}`);
            const data = await res.json();
            setFormData({
                name : data.name ,
                className : data.className,
                rollNo : data.rollNo,
                event: data.event,
                status : data.status
            });
        }
        catch(err)
        {
            alert("Studeent not Found");
            navigate("/manage");
        }
        };
        fetchStudent();
        

    },[id, navigate]);

    const handleChange=(e)=>{
        setFormData({
            ...formData ,[e.target.name] :e.target.value,
        });
    };

    const handleSubmit = async (e)=>{
        e.preventDefault();

        if(!formData.name || !formData.className || !formData.rollNo || !formData.event){
            alert("please Fill all form");
            return;
        }


        try{
           const response = await fetch(`${API_URL}/${id}`, {
                method : "PUT",
                headers :{
                    "Content-Type" : "application/json",
                },
                body:JSON.stringify(formData),
            });

            if(response.ok)
            {
                alert("Student Updated Successfully");
                navigate("/manage");
            }
            else{
                alert("Updation Failed");
            }
        }
        catch(error)
        {
            alert("Error" + error.message);
        }
    };
        return (
    <div className="edit-container">
      <h1 className="edit-title">Edit Student - ID: {id}</h1>

      <form onSubmit={handleSubmit} className="edit-form">
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Class</label>
          <select name="className" value={formData.className} onChange={handleChange} required>
            <option value="">Select Class</option>
            <option>First Year</option>
            <option>Second Year</option>
            <option>Third Year</option>
            <option>Fourth Year</option>
          </select>
        </div>

        <div className="form-group">
          <label>Roll No</label>
          <input
            type="text"
            name="rollNo"
            value={formData.rollNo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Event</label>
          <input
            type="text"
            name="event"
            value={formData.event}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Participate</option>
            <option>Not Participate</option>
            <option>Winner</option>
            <option>Runner</option>
          </select>
        </div>

        <div className="btn-group">
          <button type="submit" className="save-btn">
            Update Student
          </button>
          <button type="button" className="cancel-btn" onClick={() => navigate("/manage")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );


}