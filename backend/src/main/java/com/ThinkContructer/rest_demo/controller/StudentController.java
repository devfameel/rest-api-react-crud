package com.ThinkContructer.rest_demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ThinkContructer.rest_demo.model.Student;
import com.ThinkContructer.rest_demo.service.StudentService;

@RestController
@CrossOrigin(origins =("*"))
@RequestMapping("/Student")
public class StudentController {
	
	@Autowired
	 private StudentService service ;
	@PostMapping("/add")
	public Student add(@RequestBody Student s)
	
	{
		
		
		return service.save(s);
		
		
	}
	@RequestMapping("/all")
	public List<Student> getAll()
	{
		return service.getAll();
	}
	@GetMapping("/{id}")
	public Student getById(@PathVariable Long id)
	{
		return service.getOne(id);
	}
	@DeleteMapping("/{id}")
	public String Delet(@PathVariable Long id)
	{
		return service.delete(id);
	}
	@PutMapping("/{id}")
	public Student update(@PathVariable Long id, @RequestBody Student s) {
	    Student existing = service.getOne(id);
	    if(existing == null) return null;

	    existing.setName(s.getName());
	    existing.setClassName(s.getClassName());
	    existing.setRollNo(s.getRollNo());
	    existing.setEvent(s.getEvent());
	    existing.setStatus(s.getStatus());

	    return service.save(existing);
	}

	

}
