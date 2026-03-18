-- Add passwordHash column to members table
ALTER TABLE `members` ADD COLUMN `passwordHash` varchar(255);

-- Create adminCredentials table
CREATE TABLE `adminCredentials` (
  `id` int AUTO_INCREMENT PRIMARY KEY,
  `email` varchar(320) NOT NULL UNIQUE,
  `passwordHash` varchar(255) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP
);

-- Create memberFiles table
CREATE TABLE `memberFiles` (
  `id` int AUTO_INCREMENT PRIMARY KEY,
  `title` varchar(255) NOT NULL,
  `description` text,
  `fileUrl` varchar(500) NOT NULL,
  `fileKey` varchar(500) NOT NULL,
  `fileType` varchar(100),
  `fileSize` bigint,
  `category` enum('academic','cultural','administrative','other') NOT NULL DEFAULT 'other',
  `uploadedByMemberId` int NOT NULL,
  `uploadedByName` varchar(200),
  `accessLevel` enum('student','alumni','public') NOT NULL DEFAULT 'alumni',
  `createdAt` timestamp NOT NULL DEFAULT (now())
);
