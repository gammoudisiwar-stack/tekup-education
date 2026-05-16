package com.example.education.services;

import com.example.education.models.Teacher;
import java.util.List;

public interface TeacherService {

    Teacher addTeacher(Teacher t);
    Teacher editTeacher(Teacher t);
    Teacher getTeacherById(Long id);
    void deleteTeacherById(Long id);
    List<Teacher> getAllTeachers();
    List<Teacher> findByName(String name);
    List<Teacher> findBySpecialty(String specialty);
}
