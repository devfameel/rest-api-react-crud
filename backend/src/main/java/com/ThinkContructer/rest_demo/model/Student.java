package com.ThinkContructer.rest_demo.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Student {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	
	private String name;
    private String className;
    private String rollNo;
    private String event; 
    public String getClassName() {
		return className;
	}


	public void setClassName(String className) {
		this.className = className;
	}
	private String status;
		
	
    
    
	//	public Student(long id, String name, String email) {
	//	
	//	this.id = id;
	//	this.name = name;
	//	this.email = email;
	//}
	public Student()
	{
		
	}
    
    
    public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getRollNo() {
		return rollNo;
	}
	public void setRollNo(String rollNo) {
		this.rollNo = rollNo;
	}
	public String getEvent() {
		return event;
	}
	public void setEvent(String event) {
		this.event = event;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}



	
	
	

}
