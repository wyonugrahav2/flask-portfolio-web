from portofolio_app import create_app

# 1. Definisikan variabel app utama Anda
app = create_app()

# 2. Ini wajib ada di luar blok if agar dibaca oleh Vercel
app = app 

# 3. Bagian ini hanya berjalan kalau Anda running lokal di komputer
if __name__ == '__main__':
    app.run(debug=True)