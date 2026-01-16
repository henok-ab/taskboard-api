
-- Sample data insertion for users and tasks

INSERT INTO "User" (id, email,name, password) VALUES
(1, 'test@test.com', 'Test User', 'hashedpassword1'),
(2, 'user2@test.com', 'User Two', 'hashedpassword2');

INSERT INTO "Task" (id, title, completed, "userId") VALUES
(1, 'Sample Task 1', false, 1),
(2, 'Sample Task 2', true, 1),
(3, 'Sample Task 3', false, 2);

DELETE FROM "User" WHERE id IN (1, 2);
DELETE FROM "Task" WHERE id IN (1, 2, 3);