package com.ThinkContructer.rest_demo.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ThinkContructer.rest_demo.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

}
