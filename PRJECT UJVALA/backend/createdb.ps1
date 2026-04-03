if (-not $env:PGPASSWORD) {
  throw "Set PGPASSWORD environment variable before running createdb.ps1"
}
& 'C:\Program Files\PostgreSQL\18\bin\psql.exe' -U postgres -c 'CREATE DATABASE smart_campus_db;'
