package com.example.education.servicesImpl;

import com.example.education.models.Cours;
import com.example.education.respositories.CoursRepository;
import com.example.education.services.CoursService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CoursServiceImpl implements CoursService {

    private final CoursRepository coursRepository;

    public CoursServiceImpl(CoursRepository coursRepository) {
        this.coursRepository = coursRepository;
    }

    @Override
    public Cours addCours(Cours c) {
        return coursRepository.save(c);
    }

    @Override
    public Cours editCours(Cours c) {
        return coursRepository.save(c);
    }

    @Override
    public Cours getCoursById(Long id) {
        Optional<Cours> cours = coursRepository.findById(id);
        return cours.orElse(null);
    }

    @Override
    public void deleteCoursById(Long id) {
        coursRepository.deleteById(id);
    }

    @Override
    public List<Cours> getAllCourses() {
        return coursRepository.findAll();
    }

    @Override
    public List<Cours> findByTitle(String title) {
        return coursRepository.findByTitleContainingIgnoreCase(title);
    }

    @Override
    public List<Cours> findByTeacher(Long teacherId) {
        return coursRepository.findByTeacherId(teacherId);
    }
}
