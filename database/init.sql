CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    titre VARCHAR(200) NOT NULL,
    description TEXT,
    complete BOOLEAN DEFAULT FALSE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO todos (titre, description, complete) VALUES 
    ('Apprendre Docker', 'Comprendre les conteneurs et Docker Compose', false),
    ('Créer une API .NET', 'Backend avec ASP.NET Core', false),
    ('Développer le frontend React', 'Interface utilisateur moderne', false);