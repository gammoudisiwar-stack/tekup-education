-- Roles
INSERT INTO roles (name) VALUES ('ROLE_USER');
INSERT INTO roles (name) VALUES ('ROLE_ADMIN');

-- Teachers
INSERT INTO TEACHER (name, specialty, experience, email) VALUES ('Mohamed Ben Salah', 'Développement Web & Mobile', '8 ans', 'mohamed.bensalah@education.tn');
INSERT INTO TEACHER (name, specialty, experience, email) VALUES ('Sonia Trabelsi', 'Intelligence Artificielle & Data Science', '6 ans', 'sonia.trabelsi@education.tn');
INSERT INTO TEACHER (name, specialty, experience, email) VALUES ('Karim Gharbi', 'Cybersécurité & Réseaux', '10 ans', 'karim.gharbi@education.tn');
INSERT INTO TEACHER (name, specialty, experience, email) VALUES ('Ines Mansouri', 'Gestion de Projet & Soft Skills', '5 ans', 'ines.mansouri@education.tn');

-- Cours
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Développement Angular', 'Maîtrisez Angular pour créer des applications web modernes et réactives.', '850', 12, 1);
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Spring Boot & JPA', 'Développement backend avec Spring Boot, Hibernate et Spring Security.', '650', 8, 1);
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Machine Learning avec Python', 'Introduction au Machine Learning, TensorFlow et traitement des données.', '950', 10, 2);
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Deep Learning & NLP', 'Réseaux de neurones, traitement du langage naturel et vision par ordinateur.', '1100', 6, 2);
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Sécurité des Systèmes', 'Ethical hacking, pentest et sécurisation des infrastructures réseau.', '750', 8, 3);
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Administration Réseaux', 'Configuration et administration des réseaux Cisco, VPN et pare-feu.', '600', 10, 3);
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Soft Skills & Communication', 'Développez vos compétences en communication, leadership et gestion du temps.', '350', 20, 4);
INSERT INTO COURS (title, description, price, nbrPlace, TEACHER_ID) VALUES ('Gestion de Projet Agile', 'Méthodes Scrum, Kanban et outils de gestion de projet modernes.', '450', 15, 4);

-- Admin user (password: Admin@123 encodé en BCrypt)
INSERT INTO users (firstName, lastName, email, password) VALUES ('Admin', 'Education', 'admin@education.tn', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.');

-- User normal (password: User@123 encodé en BCrypt)
INSERT INTO users (firstName, lastName, email, password) VALUES ('Siwar', 'Ben Ahmed', 'siwar@education.tn', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.');

-- Assign roles
INSERT INTO user_roles (user_id, role_id) VALUES (1, 2);
INSERT INTO user_roles (user_id, role_id) VALUES (2, 1);
