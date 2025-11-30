package com.ThinkContructer.rest_demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ThinkContructer.rest_demo.model.Student;
import com.ThinkContructer.rest_demo.repo.StudentRepository;

@Service
public class StudentService {
	
	@Autowired
	private StudentRepository repo ;
	
	public Student save(Student s)
	{
		return repo.save(s);
	}
	public List<Student> getAll()
	{
		return repo.findAll();
	}
	public Student getOne(Long id)
	{
		return repo.findById(id).orElse(null);
	}
	public String delete(Long id)
	{
		 repo.deleteById(id);
		 return "deleted";
	}


}
