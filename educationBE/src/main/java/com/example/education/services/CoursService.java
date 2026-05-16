package com.example.education.services;

import com.example.education.models.Cours;
import java.util.List;

public interface CoursService {

    Cours addCours(Cours c);
    Cours editCours(Cours c);
    Cours getCoursById(Long id);
    void deleteCoursById(Long id);
    List<Cours> getAllCourses();
    List<Cours> findByTitle(String title);
    List<Cours> findByTeacher(Long teacherId);
}
