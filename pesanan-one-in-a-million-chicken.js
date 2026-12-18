// ======================================
// KATALOG PRODUK ONE IN A MILLION CHICKEN
// ======================================

const katalogProduk = [
    {
        id: 1,
        nama: "Ayam Crispy Original",
        kategori: "Makanan",
        harga: 12000,
        stok: 20,
        gambar: "images/crispychicken.jpg"
    },
    {
        id: 2,
        nama: "Ayam Crispy Spicy",
        kategori: "Makanan",
        harga: 15000,
        stok: 15,
        gambar: "images/spicy.jpg"
    },
    {
        id: 3,
        nama: "Chicken Burger",
        kategori: "Makanan",
        harga: 18000,
        stok: 10,
        gambar: "images/cheeseburger.jpg"
    },
    {
        id: 4,
        nama: "French Fries",
        kategori: "Snack",
        harga: 10000,
        stok: 20,
        gambar: "images/fries.jpg"
    },
    {
        id: 5,
        nama: "Es Teh Manis",
        kategori: "Minuman",
        harga: 5000,
        stok: 25,
        gambar: "images/teh.jpg"
    }
];

// ======================================
// PENYIMPANAN DATA
// ======================================

// Mengambil data keranjang dari penyimpanan browser
let keranjang = JSON.parse(
    localStorage.getItem("keranjang") || "[]"
);

// Mengambil stok yang sebelumnya tersimpan
const stokTersimpan = JSON.parse(
    localStorage.getItem("stokProduk") || "null"
);

// Memperbarui stok berdasarkan data tersimpan
if (stokTersimpan) {
    katalogProduk.forEach(produk => {
        const stok = stokTersimpan.find(
            item => item.id === produk.id
        );

        if (stok) {
            produk.stok = stok.stok;
        }
    });
}

// Menyimpan keranjang
function simpanKeranjang() {
    localStorage.setItem(
        "keranjang",
        JSON.stringify(keranjang)
    );
}

// Menyimpan stok produk
function simpanStok() {
    localStorage.setItem(
        "stokProduk",
        JSON.stringify(
            katalogProduk.map(produk => ({
                id: produk.id,
                stok: produk.stok
            }))
        )
    );
}

// ======================================
// FUNGSI FORMAT RUPIAH
// ======================================

function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}

// ======================================
// MENAMPILKAN KATALOG PRODUK
// ======================================

function tampilkanProduk() {
    const daftarProduk = document.getElementById(
        "daftarProduk"
    );

    // Memeriksa apakah halaman produk sedang dibuka
    if (!daftarProduk) return;

    daftarProduk.innerHTML = "";

    // Menelusuri katalog menggunakan forEach
    katalogProduk.forEach(produk => {

        daftarProduk.innerHTML += `
            <div class="kartu-produk">

                <img
                    src="${produk.gambar}"
                    alt="${produk.nama}"
                    onerror="this.onerror=null;this.src='gambar/no-image.jpg';"
                >

                <h3>${produk.nama}</h3>

                <p>Kategori: ${produk.kategori}</p>

                <p>
                    <strong>
                        ${formatRupiah(produk.harga)}
                    </strong>
                </p>

                <p>Stok: ${produk.stok}</p>

                <input
                    type="number"
                    id="jumlah-${produk.id}"
                    value="1"
                    min="1"
                    max="${produk.stok}"
                    ${produk.stok === 0 ? "disabled" : ""}
                >

                <br>

                <button
                    onclick="tambahKeranjang(${produk.id})"
                    ${produk.stok === 0 ? "disabled" : ""}
                >
                    ${produk.stok === 0 ? "Stok Habis" : "Tambah ke Keranjang"}
                </button>

            </div>
        `;
    });
}

// ======================================
// FUNGSI TAMBAH KERANJANG
// ======================================

function tambahKeranjang(idProduk) {

    const produk = katalogProduk.find(
        item => item.id === idProduk
    );

    const inputJumlah = document.getElementById(
        `jumlah-${idProduk}`
    );

    const jumlah = Number(inputJumlah.value);

    // Memeriksa jumlah pesanan
    if (!Number.isInteger(jumlah) || jumlah <= 0) {
        alert("Jumlah pesanan tidak valid!");
        return;
    }

    // Mencari produk yang sudah ada di keranjang
    const itemAda = keranjang.find(
        item => item.id === idProduk
    );

    const jumlahSebelumnya = itemAda
        ? itemAda.jumlah
        : 0;

    // Memeriksa ketersediaan stok
    if (jumlah + jumlahSebelumnya > produk.stok) {
        alert("Stok produk tidak mencukupi!");
        return;
    }

    // Menambahkan atau memperbarui produk
    if (itemAda) {
        itemAda.jumlah += jumlah;
    } else {
        keranjang.push({
            id: produk.id,
            nama: produk.nama,
            harga: produk.harga,
            jumlah: jumlah
        });
    }

    simpanKeranjang();

    alert("Produk berhasil ditambahkan!");

    inputJumlah.value = 1;
}

// ======================================
// MENAMPILKAN KERANJANG
// ======================================

function tampilkanKeranjang() {

    const daftarKeranjang = document.getElementById(
        "daftarKeranjang"
    );

    if (!daftarKeranjang) return;

    if (keranjang.length === 0) {
        daftarKeranjang.innerHTML =
            "<p>Keranjang masih kosong.</p>";
        return;
    }

    let subtotal = 0;
    let isiKeranjang = "";

    // Menghitung seluruh produk dalam keranjang
    keranjang.forEach(item => {

        const totalItem = item.harga * item.jumlah;

        subtotal += totalItem;

        isiKeranjang += `
            <div class="item-keranjang">

                <h3>${item.nama}</h3>

                <p>Jumlah: ${item.jumlah}</p>

                <p>
                    Harga: ${formatRupiah(item.harga)}
                </p>

                <p>
                    Total: ${formatRupiah(totalItem)}
                </p>

            </div>
        `;
    });

    daftarKeranjang.innerHTML = `
        ${isiKeranjang}

        <h3 class="total">
            Subtotal: ${formatRupiah(subtotal)}
        </h3>
    `;
}

// ======================================
// FUNGSI PERHITUNGAN DISKON
// ======================================

function hitungDiskon(subtotal) {

    let diskon = 0;

    // Aturan diskon bertingkat
    if (subtotal >= 150000) {
        diskon = subtotal * 0.15;

    } else if (subtotal >= 100000) {
        diskon = subtotal * 0.10;

    } else if (subtotal >= 50000) {
        diskon = subtotal * 0.05;
    }

    return diskon;
}

// ======================================
// FUNGSI CETAK STRUK
// ======================================

function cetakStruk() {

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    // Menghitung subtotal menggunakan reduce
    const subtotal = keranjang.reduce(
        (total, item) =>
            total + (item.harga * item.jumlah),
        0
    );

    const diskon = hitungDiskon(subtotal);

    // Biaya layanan sebesar 2%
    const biayaLayanan = subtotal * 0.02;

    const inputOngkir = document.getElementById("ongkir");

    const ongkir = Number(inputOngkir.value);

    // Validasi ongkir
    if (!Number.isFinite(ongkir) || ongkir < 0) {
        alert("Biaya ongkir tidak valid!");
        return;
    }

    // Menghitung total pembayaran
    const totalBayar =
        subtotal - diskon + biayaLayanan + ongkir;

    let daftarItem = "";

    // Membuat daftar produk pada struk
    keranjang.forEach(item => {

        daftarItem += `
            <p>
                ${item.nama} x ${item.jumlah}
                = ${formatRupiah(item.harga * item.jumlah)}
            </p>
        `;
    });

    const hasilStruk = document.getElementById(
        "hasilStruk"
    );

    if (!hasilStruk) return;

    // Menampilkan struk pembayaran
    hasilStruk.style.display = "block";

    hasilStruk.innerHTML = `
        <h2>STRUK PEMBAYARAN</h2>

        <h3>ONE IN A MILLION CHICKEN</h3>

        <p style="text-align:center;">
            Every Bite is One in a Million!
        </p>

        <hr>

        ${daftarItem}

        <hr>

        <p>
            Subtotal:
            ${formatRupiah(subtotal)}
        </p>

        <p>
            Diskon:
            -${formatRupiah(diskon)}
        </p>

        <p>
            Biaya Layanan (2%):
            ${formatRupiah(biayaLayanan)}
        </p>

        <p>
            Ongkir:
            ${formatRupiah(ongkir)}
        </p>

        <hr>

        <h3 class="total">
            Total Bayar: ${formatRupiah(totalBayar)}
        </h3>

        <hr>

        <p style="text-align:center;">
            Terima kasih telah berbelanja!
        </p>
    `;

    // Mengurangi stok setelah transaksi
    keranjang.forEach(item => {

        const produk = katalogProduk.find(
            data => data.id === item.id
        );

        produk.stok -= item.jumlah;
    });

    // Menyimpan stok terbaru
    simpanStok();

    // Mengosongkan keranjang setelah pembayaran
    keranjang = [];

    simpanKeranjang();

    tampilkanKeranjang();

    // Membuka fitur cetak browser
    window.print();
}

// ======================================
// MENJALANKAN FUNGSI
// ======================================

tampilkanProduk();
tampilkanKeranjang();