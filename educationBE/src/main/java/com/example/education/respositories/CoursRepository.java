package com.example.education.respositories;

import com.example.education.models.Cours;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CoursRepository extends JpaRepository<Cours, Long> {

    List<Cours> findByTitleContainingIgnoreCase(String title);

    List<Cours> findByTeacherId(Long teacherId);

    @EntityGraph(attributePaths = {"teacher"})
    List<Cours> findAll();
}
