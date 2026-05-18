#!/usr/bin/env node

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function setupDatabase() {
  try {
    console.log('🔧 Iniciando setup de base de datos...');
    
    // Read and execute schema.sql
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    await pool.query(schema);
    console.log('✅ Tablas creadas exitosamente');
    
    // Read and execute seed.sql
    const seedPath = path.join(__dirname, 'seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');
    
    await pool.query(seed);
    console.log('✅ Datos de ejemplo insertados exitosamente');
    
    console.log('🎉 Setup completado correctamente');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error durante setup:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

setupDatabase();
