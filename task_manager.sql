-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 17, 2026 at 11:11 AM
-- Server version: 10.11.16-MariaDB
-- PHP Version: 8.3.36

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `task_manager`
--

-- --------------------------------------------------------

--
-- Table structure for table `tasks`
--

CREATE TABLE `tasks` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `task_status` enum('todo','in-progress','done') DEFAULT 'todo',
  `priority` enum('low','medium','high','critical') DEFAULT 'medium',
  `due_date` date DEFAULT NULL,
  `user_id` int(11) NOT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tasks`
--

INSERT INTO `tasks` (`id`, `title`, `description`, `task_status`, `priority`, `due_date`, `user_id`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Website Development', 'Complete the company website homepage.', 'done', 'high', '2026-12-25', 9, 'active', '2026-12-16 19:05:06', '2026-12-17 09:10:21'),
(2, 'API Integration', 'Integrate third-party REST API.', 'todo', 'medium', '2026-12-28', 11, 'active', '2026-12-16 19:05:06', '2026-12-17 08:55:44'),
(3, 'Database Design', 'Design and optimize database tables.', 'in-progress', 'high', '2026-12-15', 10, 'active', '2026-12-16 19:05:06', '2026-12-17 09:20:58'),
(4, 'User Authentication', 'Implement registration and login functionality.', 'in-progress', 'critical', '2026-12-22', 12, 'active', '2026-12-16 19:05:06', '2026-12-17 08:55:54'),
(5, 'Dashboard UI', 'Complete responsive admin dashboard.', 'todo', 'medium', '2026-12-30', 12, 'active', '2026-12-16 19:05:06', '2026-12-17 08:55:59'),
(6, 'Testing and Bug Fixes', 'Perform application testing and fix reported bugs.', 'todo', 'low', '2027-01-05', 9, 'active', '2026-12-16 19:05:06', '2026-12-17 08:56:04'),
(7, 'Payment Gateway', 'Integrate payment gateway into the application.', 'done', 'high', '2026-12-10', 11, 'active', '2026-12-16 19:05:06', '2026-12-17 08:56:09'),
(8, 'Email Notifications', 'Implement email notification functionality.', 'in-progress', 'medium', '2026-12-26', 12, 'active', '2026-12-16 19:05:06', '2026-12-17 08:56:13'),
(9, 'System Design', 'We low cpu cost high performance issue - urgent', 'done', 'high', '2026-12-17', 10, 'active', '2026-12-17 05:09:40', '2026-12-17 08:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') DEFAULT 'user',
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `status`, `created_at`, `updated_at`, `deleted_at`) VALUES
(8, 'admin', 'admin@gmail.com', '$2y$10$ZV52Czjs67VxkVeanV34zeXYzk0SSimYKTDXbjReUt05HwNtYu0B2', 'admin', 'active', '2026-12-17 08:47:00', '2026-12-17 08:47:38', NULL),
(9, 'ajay', 'ajay@gmail.com', '$2y$10$ye97w1PWqSQc8DfmuQwwDu.djzB1PzovIf.uHvwMK8QRgSOOE/TUG', 'user', 'active', '2026-12-17 08:50:18', '2026-12-17 08:50:18', NULL),
(10, 'vijay', 'vijay@gmail.com', '$2y$10$.Wo3SBU9kqt4v9OCx3NDHOaih.6OT1jOectl01TWjRWlvPqkkZUv6', 'user', 'active', '2026-12-17 08:51:02', '2026-12-17 08:51:02', NULL),
(11, 'suresh', 'suresh@gmail.com', '$2y$10$sA2SJlb6ZGR10bD6xtb.k.Unpi12LwRv4giyo.rmS7UgnsdnUSE9i', 'user', 'active', '2026-12-17 08:51:36', '2026-12-17 08:51:36', NULL),
(12, 'nilesh', 'nilesh@gmail.com', '$2y$10$m2Y3uMSyi3606.rDI9LVuOS8NKoNBciToml17.lXn/DpKAK.SVbIe', 'user', 'active', '2026-12-17 08:52:17', '2026-12-17 08:52:17', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_tasks_user_status` (`user_id`,`task_status`,`status`),
  ADD KEY `idx_tasks_status` (`status`,`task_status`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tasks`
--
ALTER TABLE `tasks`
  ADD CONSTRAINT `tasks_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
