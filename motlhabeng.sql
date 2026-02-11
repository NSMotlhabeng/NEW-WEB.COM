CREATE DATABASE motlhabeng;

USE motlhabeng;

CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  keyname VARCHAR(50) UNIQUE,
  title VARCHAR(100),
  description TEXT,
  price VARCHAR(50),
  image VARCHAR(100)
);

INSERT INTO services (keyname, title, description, price, image) VALUES
('wifi', 'Wi-Fi Installation', 'Complete Wi-Fi setup.', 'From R850', 'wifi.png'),
('network', 'Network Setup', 'Structured cabling & setup.', 'From R1,500', 'network.png'),
('troubleshoot', 'Troubleshooting', 'Fix internet issues.', 'From R450', 'troubleshooting.png'),
('security', 'Network Security', 'Protect your network.', 'From R1,200', 'security.png');
