#!/usr/bin/env node

/**
 * Script para generar un archivo .env con valores aleatorios seguros para Strapi
 * Uso: node generate-env.js
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Función para generar una cadena aleatoria
function generateRandomString(length = 64) {
  return crypto.randomBytes(length).toString('base64').slice(0, length);
}

// Función para generar múltiples claves APP_KEYS
function generateAppKeys(count = 4) {
  return Array.from({ length: count }, () => generateRandomString(64)).join(',');
}

// Contenido del archivo .env
const envContent = `# Strapi Environment Variables
# Generado automáticamente el ${new Date().toISOString()}
# ⚠️  NO compartas este archivo, contiene secretos sensibles

# App Keys (mínimo 1, recomendado 4)
APP_KEYS=${generateAppKeys(4)}

# Admin JWT Secret
ADMIN_JWT_SECRET=${generateRandomString(64)}

# API Token Salt
API_TOKEN_SALT=${generateRandomString(64)}

# Transfer Token Salt
TRANSFER_TOKEN_SALT=${generateRandomString(64)}

# Encryption Key
ENCRYPTION_KEY=${generateRandomString(32)}

# Server Configuration
HOST=0.0.0.0
PORT=1337

# Database Configuration - Supabase (PostgreSQL)
# Configuración para Supabase - reemplaza con tus credenciales
DATABASE_CLIENT=postgres

# Opción 1: Usar DATABASE_URL (recomendado para Supabase)
# Obtén esta URL desde tu proyecto de Supabase: Settings > Database > Connection string > URI
# Formato: postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres
DATABASE_URL=postgresql://postgres:[TU_PASSWORD]@db.[TU_PROJECT_REF].supabase.co:5432/postgres

# Opción 2: Usar variables individuales (si prefieres no usar DATABASE_URL)
# Descomenta y completa estas variables si no usas DATABASE_URL
# DATABASE_HOST=db.[TU_PROJECT_REF].supabase.co
# DATABASE_PORT=5432
# DATABASE_NAME=postgres
# DATABASE_USERNAME=postgres
# DATABASE_PASSWORD=[TU_PASSWORD]

# SSL Configuration (requerido para Supabase)
DATABASE_SSL=true
DATABASE_SSL_REJECT_UNAUTHORIZED=false
DATABASE_SCHEMA=public

# Para desarrollo local con SQLite (comenta las líneas de arriba y descomenta estas)
# DATABASE_CLIENT=sqlite
# DATABASE_FILENAME=.tmp/data.db

# Para MySQL (si prefieres usar MySQL)
# DATABASE_CLIENT=mysql
# DATABASE_HOST=localhost
# DATABASE_PORT=3306
# DATABASE_NAME=strapi
# DATABASE_USERNAME=strapi
# DATABASE_PASSWORD=strapi
# DATABASE_SSL=false

# Feature Flags (opcional)
FLAG_NPS=true
FLAG_PROMOTE_EE=true
`;

// Ruta del archivo .env
const envPath = path.join(__dirname, '.env');

// Verificar si el archivo ya existe
const forceOverwrite = process.argv.includes('--force') || process.argv.includes('-f');
if (fs.existsSync(envPath) && !forceOverwrite) {
  console.log('⚠️  El archivo .env ya existe.');
  console.log('💡 Usa --force o -f para sobrescribirlo: node generate-env.js --force');
  process.exit(1);
}

if (forceOverwrite && fs.existsSync(envPath)) {
  console.log('⚠️  Sobrescribiendo archivo .env existente...');
}

// Escribir el archivo .env
try {
  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log('✅ Archivo .env generado exitosamente en:', envPath);
  console.log('🔐 Todos los secretos han sido generados aleatoriamente.');
  console.log('');
  console.log('📝 PRÓXIMOS PASOS PARA CONFIGURAR SUPABASE:');
  console.log('1. Ve a tu proyecto de Supabase: https://supabase.com/dashboard');
  console.log('2. Ve a Settings > Database');
  console.log('3. Copia la "Connection string" (URI)');
  console.log('4. Reemplaza DATABASE_URL en el archivo .env con tu connection string');
  console.log('   Formato: postgresql://postgres:[PASSWORD]@db.[PROJECT_REF].supabase.co:5432/postgres');
  console.log('');
  console.log('⚠️  Recuerda: NO compartas este archivo, contiene información sensible.');
} catch (error) {
  console.error('❌ Error al generar el archivo .env:', error.message);
  process.exit(1);
}
