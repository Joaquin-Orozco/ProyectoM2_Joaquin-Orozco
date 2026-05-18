-- Insert sample authors
INSERT INTO authors (name, email, bio) VALUES
  ('Ana García', 'ana@example.com', 'Desarrolladora full-stack apasionada por Node.js'),
  ('Carlos Ruiz', 'carlos@example.com', 'Escritor técnico especializado en bases de datos'),
  ('María López', 'maria@example.com', 'Ingeniera de software con foco en APIs REST'),
  ('Juan Martínez', 'juan@example.com', 'DevOps engineer con experiencia en deployment'),
  ('Laura Sánchez', 'laura@example.com', 'Especialista en seguridad de aplicaciones');

-- Insert sample posts
INSERT INTO posts (title, content, author_id, published) VALUES
  ('Introducción a Node.js', 'Node.js es un runtime de JavaScript que permite ejecutar código JavaScript fuera del navegador. Es ideal para construir servidores y APIs escalables.', 1, true),
  ('PostgreSQL vs MySQL', 'Ambas bases de datos relacionales son poderosas. PostgreSQL ofrece más características avanzadas mientras que MySQL es más simple de usar.', 2, true),
  ('APIs RESTful', 'REST es un estilo arquitectónico para diseñar servicios web. Se basa en estándares HTTP y es ampliamente utilizado en la industria.', 1, true),
  ('Manejo de errores en Express', 'El manejo apropiado de errores es crucial para la confiabilidad. Express proporciona middleware para capturar y procesar errores de forma consistente.', 3, false),
  ('Async/Await explicado', 'Las promesas simplifican el código asíncrono. Async/await hace el código aún más legible y fácil de entender.', 1, false),
  ('Mejores prácticas de seguridad', 'Proteger tu API es fundamental. Implementa autenticación, validación de inputs y usa HTTPS en producción.', 5, true),
  ('Docker para desarrollo', 'Docker permite empaquetar tu aplicación con todas sus dependencias. Ideal para garantizar consistencia entre desarrollo y producción.', 4, false);

-- Insert sample comments
INSERT INTO comments (content, author_id, post_id) VALUES
  ('Excelente introducción, muy clara', 2, 1),
  ('Esto me ayudó mucho a entender las diferencias', 1, 2),
  ('Gracias por la explicación detallada', 3, 3),
  ('¿Cómo manejan errores async/await?', 4, 5),
  ('Recomiendo agregar autenticación JWT', 1, 6);
