package com.example.education.respositories;

import com.example.education.models.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TeacherRepository extends JpaRepository<Teacher, Long> {

    List<Teacher> findByNameContainingIgnoreCase(String name);

    List<Teacher> findBySpecialtyContainingIgnoreCase(String specialty);
}
