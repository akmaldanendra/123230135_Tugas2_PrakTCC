// Ganti port-nye kalo Express lu jalan di port laen ye
const apiUrl = 'http://localhost:3000/note'; 

// Fungsi narik data dari database (GET)
async function getNotes() {
    try {
        const respon = await fetch(apiUrl);
        const data = await respon.json();
        const list = document.getElementById('list-catetan');
        list.innerHTML = ''; // Kosongin dulu biar kaga numpuk

        data.forEach(note => {
            const li = document.createElement('li');
            // Nampilin id, judul, isi, ame tanggal
            li.innerHTML = `
                <strong>${note.judul}</strong> (ID: ${note.id} | ${note.tanggal_dibuat}) <br>
                ${note.isi} <br>
                <button onclick="hapusNote(${note.id})">Hapus</button>
                <button onclick="editNote(${note.id})">Edit</button>
                <hr>
            `;
            list.appendChild(li);
        });
    } catch (error) {
        console.error('Gagal narik data, cek backend lu idup kaga:', error);
    }
}

// Fungsi nambah data baru (POST)
document.getElementById('form-note').addEventListener('submit', async (e) => {
    e.preventDefault(); // Biar pagenye kaga ke-refresh otomatis
    const judul = document.getElementById('judul').value;
    const isi = document.getElementById('isi').value;

    try {
        await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ judul, isi })
        });
        
        // Bersihin form abis nambahin data
        document.getElementById('judul').value = '';
        document.getElementById('isi').value = '';
        
        // Refresh list catetan
        getNotes(); 
    } catch (error) {
        console.error('Gagal nambah data:', error);
    }
});

// Fungsi buat ngapus data (DELETE)
async function hapusNote(id) {
    // Pake confirm biar kaga kepencet ga sengaja
    if (confirm('Yakin nih mau ngapus catetan ini, pak?')) {
        try {
            await fetch(`${apiUrl}/${id}`, {
                method: 'DELETE'
            });
            // Kalo udah sukses kehapus, tarik data lagi biar list-nye update
            getNotes();
        } catch (error) {
            console.error('Gagal ngapus data, coba cek lagi backend lu:', error);
        }
    }
}

// Fungsi buat ngedit data (PUT)
async function editNote(id) {
    // Pake prompt aje dulu biar simpel dan murni, walau UI-nye rada kaku
    const judulBaru = prompt('Masukin judul baru:');
    const isiBaru = prompt('Masukin isi catetan baru:');

    // Kalo lu kaga ngisi alias di-cancel, batalin aje
    if (!judulBaru || !isiBaru) {
        alert('Gagal ngedit: Judul ame isi kaga boleh kosong ye!');
        return;
    }

    try {
        await fetch(`${apiUrl}/${id}`, {
            method: 'PUT', // Pastiin sesuai ame routing Express lu, entah PUT atau PATCH
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ judul: judulBaru, isi: isiBaru })
        });
        // Update list catetan lagi
        getNotes();
    } catch (error) {
        console.error('Gagal ngedit data:', error);
    }
}

// Panggil fungsi getNotes pas web pertama kali dibuka
getNotes();