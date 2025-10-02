package com.fsd.event.controller;

import com.fsd.event.entity.Activity;
import com.fsd.event.entity.ActivityStatus;
import com.fsd.event.entity.Event;
import com.fsd.event.entity.Judge;
import com.fsd.event.entity.User;
import com.fsd.event.repository.UserRepository;
import com.fsd.event.service.ActivityService;
import com.fsd.event.repository.EventRepository;
import com.fsd.event.repository.JudgeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
@CrossOrigin(origins = "http://localhost:4200")
public class TestController {

    @Autowired
    private ActivityService activityService;
    
    @Autowired
    private EventRepository eventRepository;
    
    @Autowired
    private JudgeRepository judgeRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/create-sample-data")
    public ResponseEntity<String> createSampleData() {
        try {
            // Clear existing data first
            List<Activity> existingActivities = activityService.getAllActivities();
            System.out.println("Found " + existingActivities.size() + " existing activities");

            // Create a sample event if it doesn't exist
            Event event = new Event();
            event.setName("Tech Conference 2024");
            event.setDescription("Annual technology conference");
            event.setDate(LocalDate.of(2024, 12, 15)); // Set event date
            event = eventRepository.save(event);
            System.out.println("Created event with ID: " + event.getEventId());

            // Create a sample judge if it doesn't exist
            Judge judge = new Judge();
            judge.setName("Dr. John Smith");
            judge.setEmail("john.smith@example.com");
            judge.setPhone("123-456-7890");
            judge.setExpertise("Technology and Innovation");
            judge = judgeRepository.save(judge);
            System.out.println("Created judge with ID: " + judge.getJudgeId());

            // Create additional judges for variety
            Judge judge2 = new Judge();
            judge2.setName("Dr. Sarah Johnson");
            judge2.setEmail("sarah.johnson@example.com");
            judge2.setPhone("234-567-8901");
            judge2.setExpertise("Data Science and Analytics");
            judge2 = judgeRepository.save(judge2);
            System.out.println("Created judge 2 with ID: " + judge2.getJudgeId());

            Judge judge3 = new Judge();
            judge3.setName("Prof. Michael Chen");
            judge3.setEmail("michael.chen@example.com");
            judge3.setPhone("345-678-9012");
            judge3.setExpertise("Cybersecurity and Network Security");
            judge3 = judgeRepository.save(judge3);
            System.out.println("Created judge 3 with ID: " + judge3.getJudgeId());

            // Create sample activities (15 activities total)
            Activity activity1 = new Activity();
            activity1.setName("Yoga & Wellness Workshop");
            activity1.setDescription("Join us for a relaxing yoga session followed by wellness tips and healthy lifestyle guidance.");
            activity1.setStartTime(LocalDateTime.of(2024, 12, 10, 7, 0));
            activity1.setEndTime(LocalDateTime.of(2024, 12, 10, 9, 0));
            activity1.setStatus(ActivityStatus.ACTIVE);
            activity1.setMaxParticipants(25);
            activity1.setCurrentParticipants(18);
            activity1.setEvent(event);
            activity1.setJudge(judge);
            Activity saved1 = activityService.createActivity(activity1);
            System.out.println("Created activity 1 with ID: " + saved1.getActivityId());

            Activity activity2 = new Activity();
            activity2.setName("Web Development Bootcamp");
            activity2.setDescription("Learn modern web development with React, Node.js, and MongoDB in this intensive bootcamp.");
            activity2.setStartTime(LocalDateTime.of(2024, 12, 15, 9, 0));
            activity2.setEndTime(LocalDateTime.of(2024, 12, 15, 17, 0));
            activity2.setStatus(ActivityStatus.ACTIVE);
            activity2.setMaxParticipants(30);
            activity2.setCurrentParticipants(22);
            activity2.setEvent(event);
            activity2.setJudge(judge);
            Activity saved2 = activityService.createActivity(activity2);
            System.out.println("Created activity 2 with ID: " + saved2.getActivityId());

            Activity activity3 = new Activity();
            activity3.setName("AI & Machine Learning Summit");
            activity3.setDescription("Explore the latest trends in artificial intelligence and machine learning with industry experts.");
            activity3.setStartTime(LocalDateTime.of(2024, 12, 20, 10, 0));
            activity3.setEndTime(LocalDateTime.of(2024, 12, 20, 16, 0));
            activity3.setStatus(ActivityStatus.ONGOING);
            activity3.setMaxParticipants(50);
            activity3.setCurrentParticipants(45);
            activity3.setEvent(event);
            activity3.setJudge(judge);
            Activity saved3 = activityService.createActivity(activity3);
            System.out.println("Created activity 3 with ID: " + saved3.getActivityId());

            Activity activity4 = new Activity();
            activity4.setName("Mobile App Development");
            activity4.setDescription("Build cross-platform mobile applications using React Native and Flutter frameworks.");
            activity4.setStartTime(LocalDateTime.of(2024, 12, 12, 14, 0));
            activity4.setEndTime(LocalDateTime.of(2024, 12, 12, 18, 0));
            activity4.setStatus(ActivityStatus.ACTIVE);
            activity4.setMaxParticipants(35);
            activity4.setCurrentParticipants(28);
            activity4.setEvent(event);
            activity4.setJudge(judge2);
            Activity saved4 = activityService.createActivity(activity4);
            System.out.println("Created activity 4 with ID: " + saved4.getActivityId());

            Activity activity5 = new Activity();
            activity5.setName("Data Science Workshop");
            activity5.setDescription("Learn data analysis, visualization, and machine learning with Python and R.");
            activity5.setStartTime(LocalDateTime.of(2024, 12, 18, 9, 0));
            activity5.setEndTime(LocalDateTime.of(2024, 12, 18, 15, 0));
            activity5.setStatus(ActivityStatus.ACTIVE);
            activity5.setMaxParticipants(40);
            activity5.setCurrentParticipants(32);
            activity5.setEvent(event);
            activity5.setJudge(judge2);
            Activity saved5 = activityService.createActivity(activity5);
            System.out.println("Created activity 5 with ID: " + saved5.getActivityId());

            Activity activity6 = new Activity();
            activity6.setName("Cybersecurity Fundamentals");
            activity6.setDescription("Introduction to cybersecurity concepts, threat analysis, and security best practices.");
            activity6.setStartTime(LocalDateTime.of(2024, 12, 22, 10, 0));
            activity6.setEndTime(LocalDateTime.of(2024, 12, 22, 16, 0));
            activity6.setStatus(ActivityStatus.ACTIVE);
            activity6.setMaxParticipants(25);
            activity6.setCurrentParticipants(20);
            activity6.setEvent(event);
            activity6.setJudge(judge3);
            Activity saved6 = activityService.createActivity(activity6);
            System.out.println("Created activity 6 with ID: " + saved6.getActivityId());

            Activity activity7 = new Activity();
            activity7.setName("Cloud Computing & AWS");
            activity7.setDescription("Master cloud computing concepts and Amazon Web Services platform.");
            activity7.setStartTime(LocalDateTime.of(2024, 12, 25, 8, 0));
            activity7.setEndTime(LocalDateTime.of(2024, 12, 25, 14, 0));
            activity7.setStatus(ActivityStatus.ACTIVE);
            activity7.setMaxParticipants(45);
            activity7.setCurrentParticipants(38);
            activity7.setEvent(event);
            activity7.setJudge(judge);
            Activity saved7 = activityService.createActivity(activity7);
            System.out.println("Created activity 7 with ID: " + saved7.getActivityId());

            Activity activity8 = new Activity();
            activity8.setName("Blockchain & Cryptocurrency");
            activity8.setDescription("Understanding blockchain technology, smart contracts, and cryptocurrency markets.");
            activity8.setStartTime(LocalDateTime.of(2024, 12, 28, 11, 0));
            activity8.setEndTime(LocalDateTime.of(2024, 12, 28, 17, 0));
            activity8.setStatus(ActivityStatus.ACTIVE);
            activity8.setMaxParticipants(30);
            activity8.setCurrentParticipants(25);
            activity8.setEvent(event);
            activity8.setJudge(judge2);
            Activity saved8 = activityService.createActivity(activity8);
            System.out.println("Created activity 8 with ID: " + saved8.getActivityId());

            Activity activity9 = new Activity();
            activity9.setName("DevOps & CI/CD Pipeline");
            activity9.setDescription("Learn DevOps practices, Docker, Kubernetes, and continuous integration/deployment.");
            activity9.setStartTime(LocalDateTime.of(2024, 12, 30, 9, 0));
            activity9.setEndTime(LocalDateTime.of(2024, 12, 30, 15, 0));
            activity9.setStatus(ActivityStatus.ACTIVE);
            activity9.setMaxParticipants(35);
            activity9.setCurrentParticipants(30);
            activity9.setEvent(event);
            activity9.setJudge(judge3);
            Activity saved9 = activityService.createActivity(activity9);
            System.out.println("Created activity 9 with ID: " + saved9.getActivityId());

            Activity activity10 = new Activity();
            activity10.setName("UI/UX Design Workshop");
            activity10.setDescription("Master user interface and user experience design principles and tools.");
            activity10.setStartTime(LocalDateTime.of(2025, 1, 2, 10, 0));
            activity10.setEndTime(LocalDateTime.of(2025, 1, 2, 16, 0));
            activity10.setStatus(ActivityStatus.ACTIVE);
            activity10.setMaxParticipants(28);
            activity10.setCurrentParticipants(22);
            activity10.setEvent(event);
            activity10.setJudge(judge);
            Activity saved10 = activityService.createActivity(activity10);
            System.out.println("Created activity 10 with ID: " + saved10.getActivityId());

            Activity activity11 = new Activity();
            activity11.setName("Database Design & SQL");
            activity11.setDescription("Learn database design principles, SQL queries, and database optimization.");
            activity11.setStartTime(LocalDateTime.of(2025, 1, 5, 9, 0));
            activity11.setEndTime(LocalDateTime.of(2025, 1, 5, 15, 0));
            activity11.setStatus(ActivityStatus.ACTIVE);
            activity11.setMaxParticipants(32);
            activity11.setCurrentParticipants(26);
            activity11.setEvent(event);
            activity11.setJudge(judge2);
            Activity saved11 = activityService.createActivity(activity11);
            System.out.println("Created activity 11 with ID: " + saved11.getActivityId());

            Activity activity12 = new Activity();
            activity12.setName("Game Development with Unity");
            activity12.setDescription("Create 2D and 3D games using Unity game engine and C# programming.");
            activity12.setStartTime(LocalDateTime.of(2025, 1, 8, 13, 0));
            activity12.setEndTime(LocalDateTime.of(2025, 1, 8, 19, 0));
            activity12.setStatus(ActivityStatus.ACTIVE);
            activity12.setMaxParticipants(25);
            activity12.setCurrentParticipants(18);
            activity12.setEvent(event);
            activity12.setJudge(judge3);
            Activity saved12 = activityService.createActivity(activity12);
            System.out.println("Created activity 12 with ID: " + saved12.getActivityId());

            Activity activity13 = new Activity();
            activity13.setName("IoT & Smart Devices");
            activity13.setDescription("Build Internet of Things projects with Arduino, Raspberry Pi, and sensors.");
            activity13.setStartTime(LocalDateTime.of(2025, 1, 10, 10, 0));
            activity13.setEndTime(LocalDateTime.of(2025, 1, 10, 16, 0));
            activity13.setStatus(ActivityStatus.ACTIVE);
            activity13.setMaxParticipants(30);
            activity13.setCurrentParticipants(24);
            activity13.setEvent(event);
            activity13.setJudge(judge);
            Activity saved13 = activityService.createActivity(activity13);
            System.out.println("Created activity 13 with ID: " + saved13.getActivityId());

            Activity activity14 = new Activity();
            activity14.setName("Digital Marketing & SEO");
            activity14.setDescription("Learn digital marketing strategies, SEO optimization, and social media marketing.");
            activity14.setStartTime(LocalDateTime.of(2025, 1, 12, 14, 0));
            activity14.setEndTime(LocalDateTime.of(2025, 1, 12, 18, 0));
            activity14.setStatus(ActivityStatus.ACTIVE);
            activity14.setMaxParticipants(40);
            activity14.setCurrentParticipants(35);
            activity14.setEvent(event);
            activity14.setJudge(judge2);
            Activity saved14 = activityService.createActivity(activity14);
            System.out.println("Created activity 14 with ID: " + saved14.getActivityId());

            Activity activity15 = new Activity();
            activity15.setName("Ethical Hacking & Penetration Testing");
            activity15.setDescription("Learn ethical hacking techniques and penetration testing methodologies.");
            activity15.setStartTime(LocalDateTime.of(2025, 1, 15, 9, 0));
            activity15.setEndTime(LocalDateTime.of(2025, 1, 15, 17, 0));
            activity15.setStatus(ActivityStatus.ACTIVE);
            activity15.setMaxParticipants(20);
            activity15.setCurrentParticipants(15);
            activity15.setEvent(event);
            activity15.setJudge(judge3);
            Activity saved15 = activityService.createActivity(activity15);
            System.out.println("Created activity 15 with ID: " + saved15.getActivityId());

            // Verify data was created
            List<Activity> allActivities = activityService.getAllActivities();
            System.out.println("Total activities after creation: " + allActivities.size());

            return ResponseEntity.ok("Sample data created successfully! Created 15 activities, 1 event, and 3 judges. Total activities: " + allActivities.size());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error creating sample data: " + e.getMessage());
        }
    }

    @GetMapping("/activities-count")
    public ResponseEntity<String> getActivitiesCount() {
        List<Activity> activities = activityService.getAllActivities();
        return ResponseEntity.ok("Total activities in database: " + activities.size());
    }

    @GetMapping("/debug-activities")
    public ResponseEntity<List<Activity>> debugActivities() {
        List<Activity> activities = activityService.getAllActivities();
        System.out.println("Debug: Found " + activities.size() + " activities");
        for (Activity activity : activities) {
            System.out.println("Activity: " + activity.getActivityId() + " - " + activity.getName());
        }
        return ResponseEntity.ok(activities);
    }

    @PostMapping("/clear-data")
    public ResponseEntity<String> clearAllData() {
        try {
            List<Activity> activities = activityService.getAllActivities();
            for (Activity activity : activities) {
                activityService.deleteActivity(activity.getActivityId());
            }
            return ResponseEntity.ok("Cleared " + activities.size() + " activities");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error clearing data: " + e.getMessage());
        }
    }

    @PostMapping("/test-register")
    public ResponseEntity<String> testRegister(@RequestBody Map<String, String> userData) {
        try {
            return ResponseEntity.ok("Test register endpoint working! Received: " + userData.toString());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PostMapping("/register-user")
    public ResponseEntity<String> registerUser(@RequestBody User user) {
        try {
            // Check if user already exists
            if (userRepository.findByUsername(user.getUsername()).isPresent()) {
                return ResponseEntity.badRequest().body("Username already exists!");
            }
            
            user.setPassword(passwordEncoder.encode(user.getPassword()));
            User savedUser = userRepository.save(user);
            return ResponseEntity.ok("✅ User registered successfully! ID: " + savedUser.getId() + ", Username: " + savedUser.getUsername() + ", Role: " + savedUser.getRole());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Registration error: " + e.getMessage());
        }
    }

    @PostMapping("/register-admin")
    public ResponseEntity<String> registerAdmin() {
        try {
            // Check if admin already exists
            if (userRepository.findByUsername("admin").isPresent()) {
                return ResponseEntity.ok("✅ Admin user already exists!");
            }
            
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setEmail("admin@example.com");
            admin.setRole("ADMIN");
            admin.setName("System Administrator");
            
            User savedAdmin = userRepository.save(admin);
            return ResponseEntity.ok("✅ Admin registered successfully! ID: " + savedAdmin.getId() + ", Username: " + savedAdmin.getUsername());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Admin registration error: " + e.getMessage());
        }
    }

    @PostMapping("/register-participant")
    public ResponseEntity<String> registerParticipant() {
        try {
            // Check if user already exists
            if (userRepository.findByUsername("user1").isPresent()) {
                return ResponseEntity.ok("✅ Participant user already exists!");
            }
            
            User participant = new User();
            participant.setUsername("user1");
            participant.setPassword(passwordEncoder.encode("user123"));
            participant.setEmail("user1@example.com");
            participant.setRole("PARTICIPANT");
            participant.setName("Test Participant");
            participant.setCollegeName("Test College");
            
            User savedParticipant = userRepository.save(participant);
            return ResponseEntity.ok("✅ Participant registered successfully! ID: " + savedParticipant.getId() + ", Username: " + savedParticipant.getUsername());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Participant registration error: " + e.getMessage());
        }
    }

    @PostMapping("/login-admin")
    public ResponseEntity<Map<String, String>> loginAdmin() {
        try {
            User user = userRepository.findByUsername("admin")
                .orElseThrow(() -> new RuntimeException("Admin user not found - register first!"));
            
            if (passwordEncoder.matches("admin123", user.getPassword())) {
                Map<String, String> response = Map.of(
                    "message", "✅ Admin login successful!",
                    "username", user.getUsername(),
                    "role", user.getRole(),
                    "userId", user.getId().toString(),
                    "token", "admin-token-" + user.getId() // Simple token for testing
                );
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid admin password"));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Admin login error: " + e.getMessage()));
        }
    }

    @PostMapping("/login-participant")
    public ResponseEntity<Map<String, String>> loginParticipant() {
        try {
            User user = userRepository.findByUsername("user1")
                .orElseThrow(() -> new RuntimeException("Participant user not found - register first!"));
            
            if (passwordEncoder.matches("user123", user.getPassword())) {
                Map<String, String> response = Map.of(
                    "message", "✅ Participant login successful!",
                    "username", user.getUsername(),
                    "role", user.getRole(),
                    "userId", user.getId().toString(),
                    "token", "participant-token-" + user.getId() // Simple token for testing
                );
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid participant password"));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Participant login error: " + e.getMessage()));
        }
    }

    @GetMapping("/list-users")
    public ResponseEntity<String> listAllUsers() {
        try {
            List<User> users = userRepository.findAll();
            StringBuilder result = new StringBuilder("📋 All Users in Database:\n");
            
            for (User user : users) {
                result.append(String.format("- ID: %d, Username: %s, Role: %s, Email: %s\n", 
                    user.getId(), user.getUsername(), user.getRole(), user.getEmail()));
            }
            
            if (users.isEmpty()) {
                result.append("No users found. Register some users first!");
            }
            
            return ResponseEntity.ok(result.toString());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error listing users: " + e.getMessage());
        }
    }

    // ========== ACTIVITY CRUD OPERATIONS ==========

    @PostMapping("/create-activity")
    public ResponseEntity<Activity> createActivity() {
        try {
            // Get existing event and judge
            Event event = eventRepository.findById(2L)
                .orElseThrow(() -> new RuntimeException("Event not found - create sample data first!"));
            Judge judge = judgeRepository.findById(1L)
                .orElseThrow(() -> new RuntimeException("Judge not found - create sample data first!"));

            Activity activity = new Activity();
            activity.setName("Advanced Java Workshop");
            activity.setDescription("Learn advanced Java concepts including Spring Boot, Microservices, and REST APIs");
            activity.setStartTime(LocalDateTime.of(2024, 12, 25, 10, 0));
            activity.setEndTime(LocalDateTime.of(2024, 12, 25, 16, 0));
            activity.setStatus(ActivityStatus.ACTIVE);
            activity.setMaxParticipants(40);
            activity.setCurrentParticipants(0);
            activity.setEvent(event);
            activity.setJudge(judge);

            Activity savedActivity = activityService.createActivity(activity);
            return ResponseEntity.ok(savedActivity);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @GetMapping("/get-all-activities")
    public ResponseEntity<List<Activity>> getAllActivities() {
        try {
            List<Activity> activities = activityService.getAllActivities();
            return ResponseEntity.ok(activities);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @GetMapping("/get-activity/{id}")
    public ResponseEntity<Activity> getActivityById(@PathVariable Long id) {
        try {
            Activity activity = activityService.getActivityById(id);
            return ResponseEntity.ok(activity);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @PostMapping("/update-activity/{id}")
    public ResponseEntity<Activity> updateActivity(@PathVariable Long id) {
        try {
            Activity existing = activityService.getActivityById(id);
            existing.setName("Updated " + existing.getName());
            existing.setDescription("Updated description: " + existing.getDescription());
            existing.setMaxParticipants(existing.getMaxParticipants() + 5);
            
            Activity updated = activityService.updateActivity(id, existing);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @PostMapping("/delete-activity/{id}")
    public ResponseEntity<String> deleteActivity(@PathVariable Long id) {
        try {
            Activity activity = activityService.getActivityById(id);
            String activityName = activity.getName();
            activityService.deleteActivity(id);
            return ResponseEntity.ok("✅ Activity deleted successfully: " + activityName);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Delete error: " + e.getMessage());
        }
    }

    @PostMapping("/join-activity/{id}")
    public ResponseEntity<Activity> joinActivity(@PathVariable Long id) {
        try {
            Activity activity = activityService.incrementParticipantCount(id);
            return ResponseEntity.ok(activity);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @PostMapping("/leave-activity/{id}")
    public ResponseEntity<Activity> leaveActivity(@PathVariable Long id) {
        try {
            Activity activity = activityService.decrementParticipantCount(id);
            return ResponseEntity.ok(activity);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    // ========== USER ENROLLMENT OPERATIONS ==========

    @PostMapping("/enroll-user-activity1")
    public ResponseEntity<String> enrollUserInActivity1() {
        try {
            Activity activity = activityService.getActivityById(1L);
            String beforeCount = "Before: " + activity.getCurrentParticipants() + "/" + activity.getMaxParticipants();
            
            Activity updated = activityService.incrementParticipantCount(1L);
            String afterCount = "After: " + updated.getCurrentParticipants() + "/" + updated.getMaxParticipants();
            
            return ResponseEntity.ok("✅ Successfully enrolled in: " + updated.getName() + "\n" + beforeCount + " → " + afterCount);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Enrollment error: " + e.getMessage());
        }
    }

    @PostMapping("/enroll-user-activity2")
    public ResponseEntity<String> enrollUserInActivity2() {
        try {
            Activity activity = activityService.getActivityById(2L);
            String beforeCount = "Before: " + activity.getCurrentParticipants() + "/" + activity.getMaxParticipants();
            
            Activity updated = activityService.incrementParticipantCount(2L);
            String afterCount = "After: " + updated.getCurrentParticipants() + "/" + updated.getMaxParticipants();
            
            return ResponseEntity.ok("✅ Successfully enrolled in: " + updated.getName() + "\n" + beforeCount + " → " + afterCount);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Enrollment error: " + e.getMessage());
        }
    }

    @PostMapping("/enroll-user-activity3")
    public ResponseEntity<String> enrollUserInActivity3() {
        try {
            Activity activity = activityService.getActivityById(3L);
            String beforeCount = "Before: " + activity.getCurrentParticipants() + "/" + activity.getMaxParticipants();
            
            Activity updated = activityService.incrementParticipantCount(3L);
            String afterCount = "After: " + updated.getCurrentParticipants() + "/" + updated.getMaxParticipants();
            
            return ResponseEntity.ok("✅ Successfully enrolled in: " + updated.getName() + "\n" + beforeCount + " → " + afterCount);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Enrollment error: " + e.getMessage());
        }
    }

    @PostMapping("/unenroll-user-activity1")
    public ResponseEntity<String> unenrollUserFromActivity1() {
        try {
            Activity activity = activityService.getActivityById(1L);
            String beforeCount = "Before: " + activity.getCurrentParticipants() + "/" + activity.getMaxParticipants();
            
            Activity updated = activityService.decrementParticipantCount(1L);
            String afterCount = "After: " + updated.getCurrentParticipants() + "/" + updated.getMaxParticipants();
            
            return ResponseEntity.ok("✅ Successfully unenrolled from: " + updated.getName() + "\n" + beforeCount + " → " + afterCount);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Unenrollment error: " + e.getMessage());
        }
    }

    @PostMapping("/unenroll-user-activity2")
    public ResponseEntity<String> unenrollUserFromActivity2() {
        try {
            Activity activity = activityService.getActivityById(2L);
            String beforeCount = "Before: " + activity.getCurrentParticipants() + "/" + activity.getMaxParticipants();
            
            Activity updated = activityService.decrementParticipantCount(2L);
            String afterCount = "After: " + updated.getCurrentParticipants() + "/" + updated.getMaxParticipants();
            
            return ResponseEntity.ok("✅ Successfully unenrolled from: " + updated.getName() + "\n" + beforeCount + " → " + afterCount);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Unenrollment error: " + e.getMessage());
        }
    }

    @PostMapping("/unenroll-user-activity3")
    public ResponseEntity<String> unenrollUserFromActivity3() {
        try {
            Activity activity = activityService.getActivityById(3L);
            String beforeCount = "Before: " + activity.getCurrentParticipants() + "/" + activity.getMaxParticipants();
            
            Activity updated = activityService.decrementParticipantCount(3L);
            String afterCount = "After: " + updated.getCurrentParticipants() + "/" + updated.getMaxParticipants();
            
            return ResponseEntity.ok("✅ Successfully unenrolled from: " + updated.getName() + "\n" + beforeCount + " → " + afterCount);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Unenrollment error: " + e.getMessage());
        }
    }

    @GetMapping("/get-enrollment-summary")
    public ResponseEntity<String> getEnrollmentSummary() {
        try {
            List<Activity> activities = activityService.getAllActivities();
            StringBuilder summary = new StringBuilder("📊 Enrollment Summary:\n\n");
            
            for (Activity activity : activities) {
                double fillPercentage = (double) activity.getCurrentParticipants() / activity.getMaxParticipants() * 100;
                String status = fillPercentage >= 100 ? "🔴 FULL" : 
                               fillPercentage >= 80 ? "🟡 ALMOST FULL" : "🟢 AVAILABLE";
                
                summary.append(String.format("🎯 %s\n", activity.getName()));
                summary.append(String.format("   Participants: %d/%d (%.1f%%)\n", 
                    activity.getCurrentParticipants(), activity.getMaxParticipants(), fillPercentage));
                summary.append(String.format("   Status: %s\n", status));
                summary.append(String.format("   Start: %s\n\n", activity.getStartTime()));
            }
            
            return ResponseEntity.ok(summary.toString());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error getting enrollment summary: " + e.getMessage());
        }
    }

    @PostMapping("/create-15-activities")
    public ResponseEntity<String> create15Activities() {
        try {
            // Clear existing data first
            List<Activity> existingActivities = activityService.getAllActivities();
            for (Activity activity : existingActivities) {
                activityService.deleteActivity(activity.getActivityId());
            }

            // Create a sample event
            Event event = new Event();
            event.setName("Tech Conference 2024");
            event.setDescription("Annual technology conference");
            event.setDate(LocalDate.of(2024, 12, 15));
            event = eventRepository.save(event);

            // Create 3 judges
            Judge judge1 = new Judge();
            judge1.setName("Dr. John Smith");
            judge1.setEmail("john.smith@example.com");
            judge1.setPhone("123-456-7890");
            judge1.setExpertise("Technology and Innovation");
            judge1 = judgeRepository.save(judge1);

            Judge judge2 = new Judge();
            judge2.setName("Dr. Sarah Johnson");
            judge2.setEmail("sarah.johnson@example.com");
            judge2.setPhone("234-567-8901");
            judge2.setExpertise("Data Science and Analytics");
            judge2 = judgeRepository.save(judge2);

            Judge judge3 = new Judge();
            judge3.setName("Prof. Michael Chen");
            judge3.setEmail("michael.chen@example.com");
            judge3.setPhone("345-678-9012");
            judge3.setExpertise("Cybersecurity and Network Security");
            judge3 = judgeRepository.save(judge3);

            // Create 15 activities
            String[] activityNames = {
                "Yoga & Wellness Workshop",
                "Web Development Bootcamp", 
                "AI & Machine Learning Summit",
                "Mobile App Development",
                "Data Science Workshop",
                "Cybersecurity Fundamentals",
                "Cloud Computing & AWS",
                "Blockchain & Cryptocurrency",
                "DevOps & CI/CD Pipeline",
                "UI/UX Design Workshop",
                "Database Design & SQL",
                "Game Development with Unity",
                "IoT & Smart Devices",
                "Digital Marketing & SEO",
                "Ethical Hacking & Penetration Testing"
            };

            String[] descriptions = {
                "Join us for a relaxing yoga session followed by wellness tips and healthy lifestyle guidance.",
                "Learn modern web development with React, Node.js, and MongoDB in this intensive bootcamp.",
                "Explore the latest trends in artificial intelligence and machine learning with industry experts.",
                "Build cross-platform mobile applications using React Native and Flutter frameworks.",
                "Learn data analysis, visualization, and machine learning with Python and R.",
                "Introduction to cybersecurity concepts, threat analysis, and security best practices.",
                "Master cloud computing concepts and Amazon Web Services platform.",
                "Understanding blockchain technology, smart contracts, and cryptocurrency markets.",
                "Learn DevOps practices, Docker, Kubernetes, and continuous integration/deployment.",
                "Master user interface and user experience design principles and tools.",
                "Learn database design principles, SQL queries, and database optimization.",
                "Create 2D and 3D games using Unity game engine and C# programming.",
                "Build Internet of Things projects with Arduino, Raspberry Pi, and sensors.",
                "Learn digital marketing strategies, SEO optimization, and social media marketing.",
                "Learn ethical hacking techniques and penetration testing methodologies."
            };

            int[] maxParticipants = {25, 30, 50, 35, 40, 25, 45, 30, 35, 28, 32, 25, 30, 40, 20};
            int[] currentParticipants = {18, 22, 45, 28, 32, 20, 38, 25, 30, 22, 26, 18, 24, 35, 15};

            Judge[] judges = {judge1, judge1, judge1, judge2, judge2, judge3, judge1, judge2, judge3, judge1, judge2, judge3, judge1, judge2, judge3};

            for (int i = 0; i < 15; i++) {
                Activity activity = new Activity();
                activity.setName(activityNames[i]);
                activity.setDescription(descriptions[i]);
                activity.setStartTime(LocalDateTime.of(2024, 12, 10 + i, 9 + (i % 8), 0));
                activity.setEndTime(LocalDateTime.of(2024, 12, 10 + i, 15 + (i % 8), 0));
                activity.setStatus(ActivityStatus.ACTIVE);
                activity.setMaxParticipants(maxParticipants[i]);
                activity.setCurrentParticipants(currentParticipants[i]);
                activity.setEvent(event);
                activity.setJudge(judges[i]);
                activityService.createActivity(activity);
            }

            List<Activity> allActivities = activityService.getAllActivities();
            return ResponseEntity.ok("✅ Successfully created 15 activities! Total activities: " + allActivities.size());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error creating 15 activities: " + e.getMessage());
        }
    }

    @GetMapping("/db-connection")
    public ResponseEntity<String> testDatabaseConnection() {
        try {
            // Test basic database connectivity
            List<Activity> activities = activityService.getAllActivities();
            
            // Test if we can query other tables
            List<Event> events = eventRepository.findAll();
            List<Judge> judges = judgeRepository.findAll();
            
            String result = String.format(
                "✅ Database Connection Successful!\n" +
                "📊 Database Status:\n" +
                "- Activities: %d\n" +
                "- Events: %d\n" +
                "- Judges: %d\n" +
                "🔗 Database URL: jdbc:postgresql://localhost:5432/Activity\n" +
                "👤 Username: postgres",
                activities.size(), events.size(), judges.size()
            );
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            String error = String.format(
                "❌ Database Connection Failed!\n" +
                "🚨 Error: %s\n" +
                "🔍 Check:\n" +
                "1. PostgreSQL is running on localhost:5432\n" +
                "2. Database 'Activity' exists\n" +
                "3. Username 'postgres' with password 'newpassword'\n" +
                "4. PostgreSQL service is started",
                e.getMessage()
            );
            return ResponseEntity.status(500).body(error);
        }
    }
}
