-- Migration 0004: Seed admin credentials for jeanilboudo@cesag.edu.sn
-- Password: Cbces@g2026 (bcrypt hash)

INSERT INTO adminCredentials (email, passwordHash, createdAt, updatedAt)
VALUES (
  'jeanilboudo@cesag.edu.sn',
  '$2b$10$YfvKS618GygyMxPXIm7dx.i280eG9VtG39rjjWJhSoNNQdifmZlqG',
  NOW(),
  NOW()
)
ON DUPLICATE KEY UPDATE
  passwordHash = '$2b$10$YfvKS618GygyMxPXIm7dx.i280eG9VtG39rjjWJhSoNNQdifmZlqG',
  updatedAt = NOW();
