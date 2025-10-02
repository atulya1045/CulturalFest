-- Clear existing data
DELETE FROM participant_activity;
DELETE FROM activity;
DELETE FROM judge;
DELETE FROM event;

-- Create event and get its ID
INSERT INTO event (name, description, date) VALUES 
('Tech Conference 2024', 'Annual technology conference', '2024-12-15');

-- Create judges and get their IDs
INSERT INTO judge (name, email, phone, expertise) VALUES 
('Dr. John Smith', 'john.smith@example.com', '123-456-7890', 'Technology and Innovation'),
('Dr. Sarah Johnson', 'sarah.johnson@example.com', '234-567-8901', 'Data Science and Analytics'),
('Prof. Michael Chen', 'michael.chen@example.com', '345-678-9012', 'Cybersecurity and Network Security');

-- Create 15 activities
INSERT INTO activity (name, description, start_time, end_time, status, max_participants, current_participants, event_id, judge_id) VALUES 
('Yoga & Wellness Workshop', 'Join us for a relaxing yoga session followed by wellness tips and healthy lifestyle guidance.', '2024-12-10 07:00:00', '2024-12-10 09:00:00', 'ACTIVE', 25, 18, 1, 1),
('Web Development Bootcamp', 'Learn modern web development with React, Node.js, and MongoDB in this intensive bootcamp.', '2024-12-11 09:00:00', '2024-12-11 17:00:00', 'ACTIVE', 30, 22, 1, 1),
('AI & Machine Learning Summit', 'Explore the latest trends in artificial intelligence and machine learning with industry experts.', '2024-12-12 10:00:00', '2024-12-12 16:00:00', 'ONGOING', 50, 45, 1, 1),
('Mobile App Development', 'Build cross-platform mobile applications using React Native and Flutter frameworks.', '2024-12-13 14:00:00', '2024-12-13 18:00:00', 'ACTIVE', 35, 28, 1, 2),
('Data Science Workshop', 'Learn data analysis, visualization, and machine learning with Python and R.', '2024-12-14 09:00:00', '2024-12-14 15:00:00', 'ACTIVE', 40, 32, 1, 2),
('Cybersecurity Fundamentals', 'Introduction to cybersecurity concepts, threat analysis, and security best practices.', '2024-12-15 10:00:00', '2024-12-15 16:00:00', 'ACTIVE', 25, 20, 1, 3),
('Cloud Computing & AWS', 'Master cloud computing concepts and Amazon Web Services platform.', '2024-12-16 08:00:00', '2024-12-16 14:00:00', 'ACTIVE', 45, 38, 1, 1),
('Blockchain & Cryptocurrency', 'Understanding blockchain technology, smart contracts, and cryptocurrency markets.', '2024-12-17 11:00:00', '2024-12-17 17:00:00', 'ACTIVE', 30, 25, 1, 2),
('DevOps & CI/CD Pipeline', 'Learn DevOps practices, Docker, Kubernetes, and continuous integration/deployment.', '2024-12-18 09:00:00', '2024-12-18 15:00:00', 'ACTIVE', 35, 30, 1, 3),
('UI/UX Design Workshop', 'Master user interface and user experience design principles and tools.', '2024-12-19 10:00:00', '2024-12-19 16:00:00', 'ACTIVE', 28, 22, 1, 1),
('Database Design & SQL', 'Learn database design principles, SQL queries, and database optimization.', '2024-12-20 09:00:00', '2024-12-20 15:00:00', 'ACTIVE', 32, 26, 1, 2),
('Game Development with Unity', 'Create 2D and 3D games using Unity game engine and C# programming.', '2024-12-21 13:00:00', '2024-12-21 19:00:00', 'ACTIVE', 25, 18, 1, 3),
('IoT & Smart Devices', 'Build Internet of Things projects with Arduino, Raspberry Pi, and sensors.', '2024-12-22 10:00:00', '2024-12-22 16:00:00', 'ACTIVE', 30, 24, 1, 1),
('Digital Marketing & SEO', 'Learn digital marketing strategies, SEO optimization, and social media marketing.', '2024-12-23 14:00:00', '2024-12-23 18:00:00', 'ACTIVE', 40, 35, 1, 2),
('Ethical Hacking & Penetration Testing', 'Learn ethical hacking techniques and penetration testing methodologies.', '2024-12-24 09:00:00', '2024-12-24 17:00:00', 'ACTIVE', 20, 15, 1, 3);

-- Verify the data
SELECT COUNT(*) as total_activities FROM activity;
SELECT name, status, max_participants, current_participants FROM activity ORDER BY start_time;
