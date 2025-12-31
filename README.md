# MySQL Setup untuk Pokemon Database

## Prerequisites

- MySQL server sudah terinstall dan berjalan
- Node.js dan npm sudah terinstall

## Setup Steps

1. Login ke MySQL:

   ```bash
   mysql -u root -p
   ```

2. Buat database:

   ```sql
   CREATE DATABASE pokemon_db;
   ```

3. Jalankan script SQL dari file `create_pokemon_table_mysql.sql` untuk membuat tabel:
   - `pokemons`
   - `abilities` (jika diperlukan)
   - `pokemon_abilities`

## Environment Variables

Tambahkan konfigurasi berikut ke file `.env`:

```env
MYSQL_HOST=localhost
MYSQL_PORT=2010
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DATABASE=pokemon
```

## Testing

1. Pastikan semua environment variables sudah di-set dengan benar
2. Pastikan database `pokemon` sudah dibuat
3. Pastikan tabel sudah dibuat dengan menjalankan script SQL
4. Jalankan aplikasi:
   ```bash
   npm run dev
   ```
5. Buka halaman `/pokemon` di browser
6. Klik tombol "Fetch Pokemon (ID 1-200)" untuk test koneksi

## Troubleshooting

### Error: "Access denied for user"

- Pastikan username dan password MySQL sudah benar
- Pastikan user memiliki akses ke database `pokemon_db`

### Error: "Database doesn't exist"

- Pastikan database `pokemon_db` sudah dibuat
- Pastikan nama database di environment variable sesuai

### Error: "Table doesn't exist"

- Pastikan sudah menjalankan script `create_pokemon_table_mysql.sql`
- Pastikan database yang digunakan sudah benar

## Database Schema

### Tabel pokemons

- **id**: INT AUTO_INCREMENT PRIMARY KEY
- **Name**: VARCHAR(255) NOT NULL UNIQUE
- **base_experience**: INT
- **weight**: INT
- **image_path**: VARCHAR(500)
- **created_at**: TIMESTAMP
- **updated_at**: TIMESTAMP

### Tabel pokemon_abilities

- **id**: INT AUTO_INCREMENT PRIMARY KEY
- **pokemon_id**: INT NOT NULL (Foreign Key ke pokemons)
- **ability_id**: INT NOT NULL
- **UNIQUE(pokemon_id, ability_id)**: Mencegah duplikasi relasi
