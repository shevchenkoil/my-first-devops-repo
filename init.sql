CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL
);
INSERT INTO items (title) VALUES ('Record A'), ('Record B'), ('Record C'), ('Record D');
