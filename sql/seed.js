#!/usr/bin/env node

const { Pool } = require('pg');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function seedDatabase() {
  try {
    console.log('🌱 Iniciando seed de base de datos...');
    
    // First create schema
    const fs = require('fs');
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    await pool.query(schema);
    console.log('✅ Tablas creadas');
    
    // Then seed data
    const seedPath = path.join(__dirname, 'seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');
    
    await pool.query(seed);
    console.log('✅ Datos de ejemplo insertados');
    
    console.log('🎉 Seed completado');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error durante seed:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seedDatabase();
