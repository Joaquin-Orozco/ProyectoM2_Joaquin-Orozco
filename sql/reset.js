#!/usr/bin/env node

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function resetDatabase() {
  try {
    console.log('⚠️  Reseteando base de datos...');
    
    // Drop and recreate everything
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    await pool.query(schema);
    console.log('✅ Tablas reseteadas');
    
    const seedPath = path.join(__dirname, 'seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');
    
    await pool.query(seed);
    console.log('✅ Datos de ejemplo reinsertados');
    
    console.log('🎉 Base de datos reseteada completamente');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error durante reset:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

resetDatabase();
