# 📚 Tekup Education — Projet Spring Boot

##  Groupe
Projet réalisé dans le cadre du mini-projet Spring Boot 


---

## Structure du Projet

```
education/
├── educationBE/                        → Backend Spring Boot
│   └── src/main/java/com/example/education/
│       ├── controllers/
│       │   ├── AuthController.java     → Login / Signup
│       │   ├── CoursControllers.java   → CRUD + filtrage Cours
│       │   └── TeacherControllers.java → CRUD + filtrage Teacher
│       ├── models/
│       │   ├── Cours.java              → Entité Cours
│       │   ├── Teacher.java            → Entité Teacher
│       │   ├── User.java               → Entité User
│       │   ├── Role.java               → Entité Role
│       │   ├── ERole.java              → Enum ROLE_USER / ROLE_ADMIN
│       │   ├── LoginRequest.java       → DTO Login
│       │   ├── SignupRequest.java      → DTO Signup
│       │   └── MessageResponse.java    → DTO Response
│       ├── respositories/
│       │   ├── CoursRepository.java    → JPA + filtrage + EntityGraph
│       │   ├── TeacherRepository.java  → JPA + filtrage
│       │   ├── UserRepository.java     → JPA User
│       │   └── RoleRepository.java     → JPA Role
│       ├── services/
│       │   ├── CoursService.java       → Interface Cours
│       │   └── TeacherService.java     → Interface Teacher
│       ├── servicesImpl/
│       │   ├── CoursServiceImpl.java   → Implémentation Cours
│       │   └── TeacherServiceImpl.java → Implémentation Teacher
│       ├── security/
│       │   ├── SecurityConfig.java     → Configuration Spring Security + RBAC
│       │   ├── JwtUtils.java           → Génération / Validation JWT
│       │   ├── JwtAuthFilter.java      → Filtre JWT par requête
│       │   └── UserDetailsServiceImpl.java → Chargement User depuis DB
│       ├── filter/
│       │   └── CORSFilter.java         → Filtre CORS
│       └── EducationApplication.java   → Point d'entrée
│   └── src/main/resources/
│       ├── application.properties      → Config MySQL + JPA
│       └── data.sql                    → Données initiales (désactivé)
│
└── educationFE/                        → Frontend Angular 8
    └── src/app/
        ├── components/
        │   ├── home/                   → Page d'accueil
        │   ├── header/                 → Navigation
        │   ├── footer/                 → Pied de page
        │   ├── courses/                → Liste des cours (API)
        │   ├── course/                 → Carte cours
        │   ├── teachers/               → Liste des teachers (API)
        │   ├── teacher/                → Carte teacher
        │   ├── login/                  → Formulaire login (Reactive Form)
        │   ├── signup/                 → Formulaire signup (Reactive Form)
        │   ├── add-course/             → Formulaire ajout cours (TDF)
        │   └── add-teacher/            → Formulaire ajout teacher (TDF)
        ├── service/
        │   ├── cours.service.ts        → Appels API Cours
        │   └── teacher.service.ts      → Appels API Teacher
        └── app-routing.module.ts       → Routes Angular
```

---

##  Lancement de l'application

### Prérequis
- Java 11
- Maven
- MySQL 8 (port 3306, mot de passe : Admin2026)
- Node.js + Angular CLI

### Backend
```bash
cd educationBE
mvnw.cmd spring-boot:run
# Accessible sur http://localhost:8082
```

### Frontend
```bash
cd educationFE
set NODE_OPTIONS=--openssl-legacy-provider
npm start
# Accessible sur http://localhost:4200
```

### Base de données
```
Host     : localhost:3306
Database : educationdb
User     : root
Password : Admin2026
```

---

## 🗄️ Base de données

### Tables
| Table        | Description                        |
|--------------|------------------------------------|
| TEACHER      | 5 enseignants tunisiens            |
| COURS        | 12 cours répartis sur 6 matières   |
| users        | Utilisateurs (admin + user)        |
| roles        | ROLE_USER / ROLE_ADMIN             |
| user_roles   | Relation ManyToMany User ↔ Role    |

### Données
- **5 Teachers** : Mohamed, Zaineb, Ahmed, Ahlem, Nadjib
- **12 Cours** : Spring Boot (3), Django (2), Statistique (2), Big Data (2), Deep Learning (3)
- **2 Users** : admin@tekup.tn (ADMIN) / siwar@tekup.tn (USER)

---

##  Cahier des charges — Points respectés

### 1. Deux entités par membre (CRUD + filtrage)
- **Entité `Cours`** : POST, GET, GET/{id}, PUT/{id}, DELETE/{id}
  - Filtrage par titre : `GET /api/cours/search/title?title=Spring`
  - Filtrage par teacher : `GET /api/cours/search/teacher?teacherId=1`
- **Entité `Teacher`** : POST, GET, GET/{id}, PUT/{id}, DELETE/{id}
  - Filtrage par nom : `GET /api/teacher/search/name?name=Mohamed`
  - Filtrage par spécialité : `GET /api/teacher/search/specialty?specialty=Django`

### 2. Persistance des données avec Spring Data JPA et Hibernate
- Toutes les entités annotées `@Entity`, `@Table`, `@Id`, `@GeneratedValue`
- `JpaRepository` étendu pour chaque entité
- MySQL comme base de données persistante
- `spring.jpa.hibernate.ddl-auto=update`

### 3. Manipulation des relations entre les entités
- `Cours` → `Teacher` : `@ManyToOne(fetch = FetchType.LAZY)` avec `@JoinColumn`
- `Teacher` → `Cours` : `@OneToMany(mappedBy = "teacher", cascade = CascadeType.ALL)`
- `User` → `Role` : `@ManyToMany` avec table de jointure `user_roles`

### 4. Performance — Résolution du problème N+1 Select
- `FetchType.LAZY` sur toutes les relations pour éviter le chargement inutile
- `@EntityGraph(attributePaths = {"teacher"})` sur `findAll()` dans `CoursRepository`
  pour charger les teachers en une seule requête JOIN au lieu de N requêtes séparées
- `@JsonIgnore` sur `Teacher.coursList` pour éviter la sérialisation circulaire

### 5. Spring Security — JWT + RBAC
- **JWT** : génération et validation via `JwtUtils` (algorithme HS512)
- **Filtre** : `JwtAuthFilter` intercepte chaque requête et valide le token
- **RBAC** :
  - `ROLE_ADMIN` : POST, PUT, DELETE sur /api/cours et /api/teacher
  - `GET` : public (accessible sans token)
  - `/api/auth/**` : public (login / signup)
- **Endpoints Auth** :
  - `POST /api/auth/login` → retourne un token JWT
  - `POST /api/auth/signup` → crée un nouvel utilisateur

### 6. Injection des dépendances — Constructor Injection
Tous les composants utilisent l'injection par constructeur (pas de `@Autowired` sur les champs) :
```java
// Exemple CoursServiceImpl
private final CoursRepository coursRepository;

public CoursServiceImpl(CoursRepository coursRepository) {
    this.coursRepository = coursRepository;
}
```
Appliqué dans : `CoursServiceImpl`, `TeacherServiceImpl`,
`CoursControllers`, `TeacherControllers`, `AuthController`,
`SecurityConfig`, `UserDetailsServiceImpl`, `JwtAuthFilter`

---

## — Frontend Angular

- Application Angular 8 intégrée et connectée au backend
- Affichage dynamique des cours et teachers depuis l'API REST
- Formulaires réactifs (Reactive Forms) pour Login et Signup avec validation
- Template Driven Forms pour Add Course et Add Teacher
- Routing Angular avec navigation entre les pages
- Prix affichés en **Dinars Tunisiens (DT)**
- Données localisées : noms tunisiens, adresse tunisienne, numéro tunisien

---

##  URLs de l'application

| Service      | URL                                      |
|--------------|------------------------------------------|
| Frontend     | http://localhost:4200                    |
| Backend API  | http://localhost:8082                    |
| Cours API    | http://localhost:8082/api/cours          |
| Teacher API  | http://localhost:8082/api/teacher        |
| Login        | http://localhost:8082/api/auth/login     |
| Signup       | http://localhost:8082/api/auth/signup    |
| phpMyAdmin   | http://localhost:8080/phpmyadmin         |
