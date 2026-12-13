# The Incubator (Express + Sequelize)

Aplikasi web The Incubator (server-side rendering EJS) dengan ORM Sequelize dan PostgreSQL.

## Tech Stack
- Node.js
- Express
- EJS
- Sequelize (migration & seeder)
- PostgreSQL

## Cara Menjalankan
```bash
npm install
```

1. Sesuaikan kredensial database di `config/config.json`.
2. Buat database, jalankan migration & seeder:
```bash
npx sequelize-cli db:create
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```
3. Jalankan aplikasi:
```bash
node app.js
```

Buka http://localhost:3000
