/* =========================================================
   DZAKY LIBRARY
   SCRIPT.JS
   VERSION 2.0
   SUPABASE EDITION
========================================================= */

"use strict";


/* =========================================================
   SUPABASE
========================================================= */

const SUPABASE_URL =
    "https://lkfbmxlahdkhefrqftob.supabase.co";

/*
    GANTI NILAI DI BAWAH DENGAN
    PUBLISHABLE KEY BARU DARI SUPABASE.

    JANGAN KIRIM KEY KE CHAT.
*/
const SUPABASE_KEY =
    "sb_publishable_pkRdwbjKH0-wipeIAvGp3Q_Iot92rVd";


const supabaseClient =
    supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


console.log("Supabase siap!");


/* =========================================================
   ADMIN
========================================================= */

const ADMIN_ACCOUNT = {

    username:
        "dzakyadmin",

    password:
        "DzakyLibrary2026",

    name:
        "Administrator Dzaky Library",

    role:
        "admin"

};


/* =========================================================
   STORAGE
========================================================= */

const STORAGE = {

    users:
        "dzaky_library_users",

    books:
        "dzaky_library_books",

    session:
        "dzaky_library_session"

};


/* =========================================================
   DEFAULT BOOKS
========================================================= */

const DEFAULT_BOOKS = [

    {
        id:
            "default-1",

        title:
            "Laskar Pelangi",

        author:
            "Andrea Hirata",

        genre:
            "Education",

        year:
            2005,

        pages:
            529,

        cover:
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",

        description:
            "Kisah perjuangan sekelompok anak dalam mengejar pendidikan dan cita-cita di tengah berbagai keterbatasan.",

        content: `
            <h2>Laskar Pelangi</h2>

            <p>
                Buku ini menceritakan perjalanan sekelompok anak
                yang mempunyai semangat besar untuk mendapatkan
                pendidikan. Mereka belajar bersama, menghadapi
                berbagai kesulitan, dan tetap berusaha mengejar
                impian masing-masing.
            </p>

            <p>
                Persahabatan menjadi salah satu kekuatan utama
                dalam perjalanan mereka. Walaupun kehidupan
                tidak selalu mudah, mereka belajar bahwa keadaan
                bukan alasan untuk berhenti bermimpi.
            </p>

            <h2>Perjalanan</h2>

            <p>
                Setiap pengalaman memberikan pelajaran baru.
                Pendidikan bukan hanya tentang mendapatkan nilai,
                tetapi juga tentang keberanian, persahabatan,
                kerja keras, dan harapan terhadap masa depan.
            </p>
        `,

        createdAt:
            Date.now()
    },


    {
        id:
            "default-2",

        title:
            "Negeri 5 Menara",

        author:
            "Ahmad Fuadi",

        genre:
            "Adventure",

        year:
            2009,

        pages:
            424,

        cover:
            "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",

        description:
            "Perjalanan seorang pemuda dalam mengejar pendidikan, persahabatan, dan cita-cita.",

        content: `
            <h2>Negeri 5 Menara</h2>

            <p>
                Kisah ini menggambarkan kehidupan para pelajar
                yang tinggal dan belajar bersama. Mereka mempunyai
                latar belakang berbeda, tetapi dipersatukan oleh
                semangat untuk menjadi lebih baik.
            </p>

            <p>
                Persahabatan membuat perjalanan mereka menjadi
                penuh pengalaman. Mereka saling membantu ketika
                menghadapi kesulitan dan saling mengingatkan
                untuk tidak menyerah terhadap cita-cita.
            </p>

            <h2>Man Jadda Wajada</h2>

            <p>
                Kerja keras menjadi salah satu nilai penting
                dalam perjalanan mereka. Impian membutuhkan
                usaha dan ketekunan agar dapat diwujudkan.
            </p>
        `,

        createdAt:
            Date.now()
    },


    {
        id:
            "default-3",

        title:
            "Bumi",

        author:
            "Tere Liye",

        genre:
            "Fantasy",

        year:
            2014,

        pages:
            440,

        cover:
            "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",

        description:
            "Petualangan tiga sahabat yang menemukan dunia dengan kekuatan dan rahasia yang tidak biasa.",

        content: `
            <h2>Bumi</h2>

            <p>
                Raib adalah seorang remaja yang menyimpan
                kemampuan khusus. Kehidupannya berubah ketika
                ia mulai mengetahui bahwa dunia yang selama ini
                ia kenal ternyata menyimpan banyak rahasia.
            </p>

            <p>
                Bersama sahabatnya, ia menghadapi berbagai
                pengalaman yang membawa mereka ke sebuah
                perjalanan penuh tantangan.
            </p>

            <h2>Petualangan</h2>

            <p>
                Dalam perjalanan tersebut, mereka belajar
                mengenai keberanian, persahabatan, dan tanggung
                jawab. Setiap keputusan membawa konsekuensi
                yang harus mereka hadapi bersama.
            </p>
        `,

        createdAt:
            Date.now()
    },


    {
        id:
            "default-4",

        title:
            "Filosofi Teras",

        author:
            "Henry Manampiring",

        genre:
            "Education",

        year:
            2018,

        pages:
            346,

        cover:
            "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80",

        description:
            "Pengantar praktis mengenai filsafat Stoisisme dan cara menerapkannya dalam kehidupan sehari-hari.",

        content: `
            <h2>Filosofi Teras</h2>

            <p>
                Buku ini memperkenalkan gagasan Stoisisme dengan
                bahasa yang lebih mudah dipahami. Salah satu
                gagasan utamanya adalah membedakan hal yang
                berada dalam kendali kita dengan hal yang tidak
                berada dalam kendali kita.
            </p>

            <p>
                Dengan memahami perbedaan tersebut, seseorang
                dapat belajar merespons berbagai keadaan dengan
                lebih tenang dan rasional.
            </p>

            <h2>Penerapan</h2>

            <p>
                Filosofi dapat digunakan untuk membantu seseorang
                mengevaluasi pikiran, keputusan, dan respons
                terhadap masalah sehari-hari.
            </p>
        `,

        createdAt:
            Date.now()
    },


    {
        id:
            "default-5",

        title:
            "Bumi Manusia",

        author:
            "Pramoedya Ananta Toer",

        genre:
            "History",

        year:
            1980,

        pages:
            535,

        cover:
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",

        description:
            "Novel berlatar masa kolonial yang menggambarkan pendidikan, ketidakadilan, dan perjuangan manusia.",

        content: `
            <h2>Bumi Manusia</h2>

            <p>
                Cerita ini mengambil latar kehidupan masyarakat
                pada masa kolonial. Pendidikan dan pengetahuan
                menjadi bagian penting dalam perjalanan tokoh
                utama.
            </p>

            <p>
                Berbagai perbedaan sosial dan ketidakadilan
                membuat tokoh-tokohnya harus mengambil keputusan
                yang tidak mudah.
            </p>

            <h2>Perjuangan</h2>

            <p>
                Kisah tersebut menunjukkan bahwa pengetahuan
                dapat membuka cara pandang seseorang terhadap
                keadaan sosial di sekitarnya.
            </p>
        `,

        createdAt:
            Date.now()
    },


    {
        id:
            "default-6",

        title:
            "3145 MDPL",

        author:
            "Nurwina Sari",

        genre:
            "History",

        year:
            2024,

        pages:
            535,

        cover:
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",

        description:
            "Novel berlatar masa kolonial yang menggambarkan pendidikan, ketidakadilan, dan perjuangan manusia.",

        content: `
            <h2>Bumi Manusia</h2>

            <p>
                Cerita ini mengambil latar kehidupan masyarakat
                pada masa kolonial. Pendidikan dan pengetahuan
                menjadi bagian penting dalam perjalanan tokoh
                utama.
            </p>

            <p>
                Berbagai perbedaan sosial dan ketidakadilan
                membuat tokoh-tokohnya harus mengambil keputusan
                yang tidak mudah.
            </p>

            <h2>Perjuangan</h2>

            <p>
                Kisah tersebut menunjukkan bahwa pengetahuan
                dapat membuka cara pandang seseorang terhadap
                keadaan sosial di sekitarnya.
            </p>
        `,

        createdAt:
            Date.now()
    }

];


/* =========================================================
   GLOBAL
========================================================= */

let books = [];

let users = [];

let currentUser = null;

let selectedBookId = null;

let editingBookId = null;

let currentGenre = "Semua";

let currentReaderSize = 18;

let selectedCoverData = null;

let notificationTimer = null;


/* =========================================================
   DOM HELPER
========================================================= */

function $(selector) {

    return document.querySelector(
        selector
    );

}


function $all(selector) {

    return document.querySelectorAll(
        selector
    );

}


/* =========================================================
   SUPABASE ROW -> WEBSITE BOOK
========================================================= */

function supabaseRowToBook(row) {

    return {

        /*
            id Supabase adalah BIGINT.
            Kita ubah ke string agar aman
            dipakai oleh data-book-id HTML.
        */

        id:
            String(
                row.id
            ),

        title:
            row.title || "",

        author:
            row.author || "",

        genre:
            row.genre || "",

        year:
            Number(
                row.year
            ) || 0,

        pages:
            Number(
                row.pages
            ) || 0,

        cover:
            row.cover ||
            getDefaultCover(),

        description:
            row.description || "",

        content:
            row.content || "",

        createdAt:
            row.created_at
                ? new Date(
                    row.created_at
                ).getTime()
                : Date.now(),

        updatedAt:
            row.created_at
                ? new Date(
                    row.created_at
                ).getTime()
                : Date.now()

    };

}


/* =========================================================
   WEBSITE BOOK -> SUPABASE INSERT DATA
========================================================= */

function bookToSupabaseInsert(book) {

    return {

        /*
            JANGAN memasukkan id.
            Supabase akan membuat BIGINT id otomatis.
        */

        title:
            book.title,

        author:
            book.author,

        genre:
            book.genre,

        year:
            book.year,

        pages:
            book.pages,

        cover:
            book.cover,

        description:
            book.description,

        content:
            book.content,

        created_at:
            new Date(
                book.createdAt ||
                Date.now()
            ).toISOString()

    };

}


/* =========================================================
   WEBSITE BOOK -> SUPABASE UPDATE DATA
========================================================= */

function bookToSupabaseUpdate(book) {

    return {

        title:
            book.title,

        author:
            book.author,

        genre:
            book.genre,

        year:
            book.year,

        pages:
            book.pages,

        cover:
            book.cover,

        description:
            book.description,

        content:
            book.content

    };

}


/* =========================================================
   CHECK SUPABASE ID
========================================================= */

function isSupabaseId(id) {

    if (
        typeof id !==
        "string" &&
        typeof id !==
        "number"
    ) {

        return false;

    }


    const value =
        Number(id);


    return (
        Number.isInteger(value) &&
        value > 0
    );

}


/* =========================================================
   SAVE BOOK LOCALLY
========================================================= */

function saveBooks() {

    try {

        localStorage.setItem(
            STORAGE.books,
            JSON.stringify(
                books
            )
        );

    } catch (error) {

        console.error(
            "Gagal menyimpan buku lokal:",
            error
        );

    }

}


/* =========================================================
   LOAD STORAGE
========================================================= */

function loadStorage() {

    try {

        const storedBooks =
            localStorage.getItem(
                STORAGE.books
            );


        if (
            storedBooks
        ) {

            books =
                JSON.parse(
                    storedBooks
                );

        } else {

            books =
                [...DEFAULT_BOOKS];

            saveBooks();

        }


        const storedUsers =
            localStorage.getItem(
                STORAGE.users
            );


        if (
            storedUsers
        ) {

            users =
                JSON.parse(
                    storedUsers
                );

        } else {

            users = [];

            saveUsers();

        }

    } catch (error) {

        console.error(
            "Gagal membaca localStorage:",
            error
        );


        books =
            [...DEFAULT_BOOKS];

        users = [];

    }

}


/* =========================================================
   SUPABASE SELECT
========================================================= */

async function getSupabaseBooks() {

    const {
        data,
        error
    } =
        await supabaseClient
            .from("books")
            .select(
                "id,title,author,genre,year,pages,cover,description,content,created_at"
            )
            .order(
                "created_at",
                {
                    ascending:
                        false
                }
            );


    if (
        error
    ) {

        console.error(
            "❌ Gagal membaca buku dari Supabase:",
            error
        );

        return null;

    }


    return (
        Array.isArray(data)
            ? data
            : []
    );

}


/* =========================================================
   INSERT BOOK TO SUPABASE
========================================================= */

async function insertBookToSupabase(
    book
) {

    const row =
        bookToSupabaseInsert(
            book
        );


    const {
        data,
        error
    } =
        await supabaseClient
            .from("books")
            .insert(
                row
            )
            .select()
            .single();


    if (
        error
    ) {

        console.error(
            "❌ Gagal INSERT buku ke Supabase:",
            error
        );

        return null;

    }


    console.log(
        "✅ Buku berhasil INSERT ke Supabase:",
        data
    );


    return data;

}


/* =========================================================
   UPDATE BOOK IN SUPABASE
========================================================= */

async function updateBookInSupabase(
    book
) {

    const dbId =
        Number(
            book.id
        );


    if (
        !Number.isInteger(
            dbId
        )
    ) {

        console.error(
            "❌ ID Supabase tidak valid:",
            book.id
        );

        return false;

    }


    const updateData =
        bookToSupabaseUpdate(
            book
        );


    const {
        data,
        error
    } =
        await supabaseClient
            .from("books")
            .update(
                updateData
            )
            .eq(
                "id",
                dbId
            )
            .select()
            .single();


    if (
        error
    ) {

        console.error(
            "❌ Gagal UPDATE buku:",
            error
        );

        return false;

    }


    console.log(
        "✅ Buku berhasil diperbarui di Supabase:",
        data
    );


    return true;

}


/* =========================================================
   DELETE BOOK FROM SUPABASE
========================================================= */

async function deleteBookFromSupabase(
    bookId
) {

    const dbId =
        Number(
            bookId
        );


    if (
        !Number.isInteger(
            dbId
        )
    ) {

        return true;

    }


    const {
        error
    } =
        await supabaseClient
            .from("books")
            .delete()
            .eq(
                "id",
                dbId
            );


    if (
        error
    ) {

        console.error(
            "❌ Gagal DELETE buku dari Supabase:",
            error
        );

        return false;

    }


    console.log(
        "✅ Buku berhasil dihapus dari Supabase."
    );


    return true;

}


/* =========================================================
   SYNC LOCAL BOOKS WHEN SUPABASE EMPTY
========================================================= */

async function migrateLocalBooksToSupabase() {

    if (
        !Array.isArray(
            books
        ) ||
        books.length === 0
    ) {

        return;

    }


    console.log(
        "ℹ️ Supabase kosong. Memindahkan buku lokal..."
    );


    /*
        Salin array supaya perubahan ID
        tidak mengganggu proses loop.
    */

    const localBooks =
        [...books];


    for (
        const book
        of localBooks
    ) {

        /*
            Kalau buku sudah memiliki ID
            numeric dari Supabase,
            jangan INSERT ulang.
        */

        if (
            isSupabaseId(
                book.id
            )
        ) {

            continue;

        }


        const inserted =
            await insertBookToSupabase(
                book
            );


        if (
            inserted &&
            inserted.id !==
            undefined
        ) {

            /*
                Ganti ID lokal:
                default-1 -> 1
                book-123 -> 2
            */

            book.id =
                String(
                    inserted.id
                );

        }

    }


    books =
        localBooks;


    saveBooks();


    console.log(
        "✅ Buku lokal selesai dipindahkan ke Supabase."
    );

}


/* =========================================================
   LOAD BOOKS FROM SUPABASE
========================================================= */

async function loadBooksFromSupabase() {

    try {

        const remoteBooks =
            await getSupabaseBooks();


        /*
            Kalau SELECT gagal,
            tetap gunakan localStorage.
        */

        if (
            remoteBooks ===
            null
        ) {

            return;

        }


        /*
            Kalau Supabase masih kosong,
            pindahkan buku lokal/default.
        */

        if (
            remoteBooks.length ===
            0
        ) {

            console.log(
                "ℹ️ Tabel books masih kosong."
            );


            await migrateLocalBooksToSupabase();


            /*
                Ambil ulang setelah INSERT
                agar ID lokal sama dengan
                ID Supabase.
            */

            const newRemoteBooks =
                await getSupabaseBooks();


            if (
                newRemoteBooks &&
                newRemoteBooks.length >
                    0
            ) {

                books =
                    newRemoteBooks.map(
                        supabaseRowToBook
                    );


                saveBooks();

            }


        } else {

            /*
                Kalau database sudah punya data,
                gunakan database sebagai sumber utama.
            */

            books =
                remoteBooks.map(
                    supabaseRowToBook
                );


            saveBooks();

        }


        renderHomeBooks();

        renderLibrary();

        renderAdmin();

        updateStatistics();


        console.log(
            `✅ ${books.length} buku tersedia.`
        );

    } catch (error) {

        console.error(
            "❌ Error loadBooksFromSupabase:",
            error
        );

    }

}


/* =========================================================
   TEST SUPABASE
========================================================= */

async function testSupabase() {

    try {

        const {
            data,
            error
        } =
            await supabaseClient
                .from("books")
                .select(
                    "id"
                )
                .limit(1);


        if (
            error
        ) {

            console.error(
                "❌ Gagal membaca tabel books:",
                error
            );

            return;

        }


        console.log(
            "✅ Tabel books berhasil dibaca!"
        );


        console.log(
            data
        );

    } catch (error) {

        console.error(
            "❌ Supabase error:",
            error
        );

    }

}


/* =========================================================
   USERS
========================================================= */

function saveUsers() {

    try {

        localStorage.setItem(
            STORAGE.users,
            JSON.stringify(
                users
            )
        );

    } catch (error) {

        console.error(
            "Gagal menyimpan users:",
            error
        );

    }

}


/* =========================================================
   SESSION
========================================================= */

function saveSession() {

    if (
        !currentUser
    ) {

        return;

    }


    localStorage.setItem(
        STORAGE.session,
        JSON.stringify(
            currentUser
        )
    );

}


function loadSession() {

    try {

        const session =
            localStorage.getItem(
                STORAGE.session
            );


        if (
            !session
        ) {

            return null;

        }


        return JSON.parse(
            session
        );

    } catch {

        return null;

    }

}


function checkExistingSession() {

    const session =
        loadSession();


    if (
        !session
    ) {

        showAuth();

        return;

    }


    currentUser =
        session;


    showApplication();

}


function logout() {

    localStorage.removeItem(
        STORAGE.session
    );


    currentUser =
        null;


    showAuth();


    showNotification(
        "Berhasil keluar",
        "Kamu telah keluar dari Dzaky Library.",
        "success"
    );

}


/* =========================================================
   NOTIFICATION
========================================================= */

function showNotification(
    title,
    message,
    type = "success"
) {

    const notification =
        $("#notification");

    const icon =
        $("#notificationIcon");


    if (
        !notification
    ) {

        return;

    }


    $("#notificationTitle")
        .textContent =
        title;


    $("#notificationMessage")
        .textContent =
        message;


    if (
        type ===
        "error"
    ) {

        icon.className =
            "fa-solid fa-circle-exclamation";

    } else if (
        type ===
        "warning"
    ) {

        icon.className =
            "fa-solid fa-triangle-exclamation";

    } else {

        icon.className =
            "fa-solid fa-circle-check";

    }


    notification.classList.add(
        "show"
    );


    clearTimeout(
        notificationTimer
    );


    notificationTimer =
        setTimeout(
            () => {

                notification.classList.remove(
                    "show"
                );

            },
            3500
        );

}


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initialize
);


async function initialize() {

    /*
        Pastikan loading tidak bergantung
        pada Supabase.
    */

    loadStorage();

    setupAuthentication();

    setupNavigation();

    setupSearch();

    setupMusic();

    setupAdmin();

    setupModals();

    setupReader();

    setupPasswordToggle();

    checkExistingSession();

    updateStatistics();


    setTimeout(
        () => {

            const loading =
                $("#loadingScreen");


            if (
                loading
            ) {

                loading.classList.add(
                    "hidden"
                );

            }

        },
        900
    );


    /*
        Supabase berjalan setelah UI
        sudah diinisialisasi.
    */

    await testSupabase();

    await loadBooksFromSupabase();

}


/* =========================================================
   AUTHENTICATION
========================================================= */

function setupAuthentication() {

    const loginForm =
        $("#loginForm");

    const registerForm =
        $("#registerForm");


    if (
        loginForm
    ) {

        loginForm.addEventListener(
            "submit",
            handleLogin
        );

    }


    if (
        registerForm
    ) {

        registerForm.addEventListener(
            "submit",
            handleRegister
        );

    }


    $("#showRegisterButton")
        ?.addEventListener(
            "click",
            showRegister
        );


    $("#showLoginButton")
        ?.addEventListener(
            "click",
            showLogin
        );


    $("#logoutButton")
        ?.addEventListener(
            "click",
            logout
        );

}


function showRegister() {

    $("#loginBox")
        ?.classList.add(
            "hidden"
        );


    $("#registerBox")
        ?.classList.remove(
            "hidden"
        );

}


function showLogin() {

    $("#registerBox")
        ?.classList.add(
            "hidden"
        );


    $("#loginBox")
        ?.classList.remove(
            "hidden"
        );

}


function handleRegister(event) {

    event.preventDefault();


    const name =
        $("#registerName")
            .value
            .trim();


    const username =
        $("#registerUsername")
            .value
            .trim()
            .toLowerCase();


    const password =
        $("#registerPassword")
            .value;


    const confirmPassword =
        $("#registerPasswordConfirm")
            .value;


    if (
        !name ||
        !username ||
        !password
    ) {

        showNotification(
            "Data belum lengkap",
            "Isi semua data terlebih dahulu.",
            "warning"
        );

        return;

    }


    if (
        username ===
        ADMIN_ACCOUNT.username
    ) {

        showNotification(
            "Username tidak tersedia",
            "Silakan gunakan username lain.",
            "error"
        );

        return;

    }


    if (
        password.length <
        6
    ) {

        showNotification(
            "Password terlalu pendek",
            "Password minimal 6 karakter.",
            "warning"
        );

        return;

    }


    if (
        password !==
        confirmPassword
    ) {

        showNotification(
            "Password tidak sama",
            "Konfirmasi password harus sama.",
            "error"
        );

        return;

    }


    const alreadyExists =
        users.some(
            user =>
                user.username ===
                username
        );


    if (
        alreadyExists
    ) {

        showNotification(
            "Username sudah digunakan",
            "Silakan pilih username lain.",
            "error"
        );

        return;

    }


    const newUser = {

        id:
            "user-" +
            Date.now(),

        name,

        username,

        password,

        role:
            "user",

        createdAt:
            Date.now()

    };


    users.push(
        newUser
    );


    saveUsers();


    $("#registerForm")
        .reset();


    showLogin();


    $("#loginUsername")
        .value =
        username;


    showNotification(
        "Akun berhasil dibuat",
        "Silakan masuk menggunakan akun baru.",
        "success"
    );

}


function handleLogin(event) {

    event.preventDefault();


    const username =
        $("#loginUsername")
            .value
            .trim()
            .toLowerCase();


    const password =
        $("#loginPassword")
            .value;


    if (
        !username ||
        !password
    ) {

        showNotification(
            "Data belum lengkap",
            "Masukkan username dan password.",
            "warning"
        );

        return;

    }


    if (
        username ===
            ADMIN_ACCOUNT.username &&
        password ===
            ADMIN_ACCOUNT.password
    ) {

        currentUser = {

            id:
                "administrator",

            name:
                ADMIN_ACCOUNT.name,

            username:
                ADMIN_ACCOUNT.username,

            role:
                "admin"

        };


        saveSession();

        showApplication();


        showNotification(
            "Selamat datang Admin",
            "Dashboard administrator berhasil dibuka.",
            "success"
        );

        return;

    }


    const user =
        users.find(
            item =>
                item.username ===
                    username &&
                item.password ===
                    password
        );


    if (
        !user
    ) {

        showNotification(
            "Login gagal",
            "Username atau password salah.",
            "error"
        );

        return;

    }


    currentUser = {

        id:
            user.id,

        name:
            user.name,

        username:
            user.username,

        role:
            user.role

    };


    saveSession();

    showApplication();


    showNotification(
        "Login berhasil",
        `Selamat datang, ${user.name}.`,
        "success"
    );

}


/* =========================================================
   SHOW AUTH / APP
========================================================= */

function showAuth() {

    $("#authPage")
        ?.classList.remove(
            "hidden"
        );


    $("#appPage")
        ?.classList.add(
            "hidden"
        );

}


function showApplication() {

    $("#authPage")
        ?.classList.add(
            "hidden"
        );


    $("#appPage")
        ?.classList.remove(
            "hidden"
        );


    updateUserInterface();

    renderHomeBooks();

    renderLibrary();

    renderAdmin();

    updateStatistics();

}


function updateUserInterface() {

    if (
        !currentUser
    ) {

        return;

    }


    const name =
        currentUser.name ||
        currentUser.username;


    $("#userName")
        .textContent =
        name;


    $("#userRole")
        .textContent =
        currentUser.role ===
            "admin"
            ? "Administrator"
            : "Pengguna";


    $("#userAvatar")
        .textContent =
        name
            .charAt(0)
            .toUpperCase();


    const adminButton =
        $("#adminNavButton");

    const adminSection =
        $("#adminSection");


    if (
        currentUser.role ===
        "admin"
    ) {

        adminButton
            ?.classList.remove(
                "hidden"
            );

        adminSection
            ?.classList.remove(
                "hidden"
            );

    } else {

        adminButton
            ?.classList.add(
                "hidden"
            );

        adminSection
            ?.classList.add(
                "hidden"
            );

    }

}


/* =========================================================
   NAVIGATION
========================================================= */

function setupNavigation() {

    $all(
        "[data-section]"
    ).forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const section =
                        button.dataset.section;


                    if (
                        section ===
                            "admin" &&
                        currentUser?.role !==
                            "admin"
                    ) {

                        return;

                    }


                    openSection(
                        section
                    );

                }
            );

        }
    );

}


function openSection(
    sectionName
) {

    $all(
        ".content-section"
    ).forEach(
        section => {

            section.classList.remove(
                "active-section"
            );

        }
    );


    const target =
        document.getElementById(
            sectionName +
            "Section"
        );


    if (
        !target
    ) {

        return;

    }


    target.classList.add(
        "active-section"
    );


    $all(
        ".nav-link"
    ).forEach(
        link => {

            link.classList.remove(
                "active"
            );


            if (
                link.dataset.section ===
                sectionName
            ) {

                link.classList.add(
                    "active"
                );

            }

        }
    );


    if (
        sectionName ===
        "library"
    ) {

        renderLibrary();

    }


    if (
        sectionName ===
        "admin"
    ) {

        renderAdmin();

    }


    window.scrollTo({

        top: 0,

        behavior:
            "smooth"

    });

}


/* =========================================================
   SEARCH
========================================================= */

function setupSearch() {

    $("#heroSearchButton")
        ?.addEventListener(
            "click",
            executeHeroSearch
        );


    $("#heroSearchInput")
        ?.addEventListener(
            "keydown",
            event => {

                if (
                    event.key ===
                    "Enter"
                ) {

                    executeHeroSearch();

                }

            }
        );


    $("#librarySearchInput")
        ?.addEventListener(
            "input",
            renderLibrary
        );

}


function executeHeroSearch() {

    const query =
        $("#heroSearchInput")
            .value
            .trim();


    openSection(
        "library"
    );


    $("#librarySearchInput")
        .value =
        query;


    renderLibrary();

}


/* =========================================================
   HOME BOOKS
========================================================= */

function renderHomeBooks() {

    const container =
        $("#homeBookGrid");


    if (
        !container
    ) {

        return;

    }


    const latestBooks =
        [...books]
            .sort(
                (a, b) =>
                    (
                        b.createdAt || 0
                    ) -
                    (
                        a.createdAt || 0
                    )
            )
            .slice(
                0,
                5
            );


    container.innerHTML =
        latestBooks
            .map(
                createBookCard
            )
            .join("");


    attachBookCardEvents(
        container
    );

}


/* =========================================================
   LIBRARY
========================================================= */

function renderLibrary() {

    const container =
        $("#libraryBookGrid");

    const empty =
        $("#libraryEmpty");


    if (
        !container
    ) {

        return;

    }


    const searchInput =
        $("#librarySearchInput");


    const query =
        searchInput
            ? searchInput
                .value
                .trim()
                .toLowerCase()
            : "";


    const filteredBooks =
        books.filter(
            book => {

                const title =
                    String(
                        book.title ||
                        ""
                    )
                        .toLowerCase();


                const author =
                    String(
                        book.author ||
                        ""
                    )
                        .toLowerCase();


                const genre =
                    String(
                        book.genre ||
                        ""
                    )
                        .toLowerCase();


                const matchesSearch =
                    !query ||
                    title.includes(
                        query
                    ) ||
                    author.includes(
                        query
                    ) ||
                    genre.includes(
                        query
                    );


                const matchesGenre =
                    currentGenre ===
                        "Semua" ||
                    book.genre ===
                        currentGenre;


                return (
                    matchesSearch &&
                    matchesGenre
                );

            }
        );


    container.innerHTML =
        filteredBooks
            .map(
                createBookCard
            )
            .join("");


    renderGenreFilters();


    attachBookCardEvents(
        container
    );


    if (
        empty
    ) {

        empty.classList.toggle(
            "hidden",
            filteredBooks.length >
                0
        );

    }

}


/* =========================================================
   BOOK CARD
========================================================= */

function createBookCard(
    book
) {

    return `

        <article
            class="book-card"
            data-book-id="${escapeAttribute(
                book.id
            )}"
        >

            <div class="book-card-cover">

                <img
                    src="${escapeAttribute(
                        book.cover
                    )}"
                    alt="Cover ${escapeAttribute(
                        book.title
                    )}"
                    onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80'"
                >

                <span class="book-card-genre">
                    ${escapeHTML(
                        book.genre
                    )}
                </span>

            </div>


            <div class="book-card-info">

                <h3>
                    ${escapeHTML(
                        book.title
                    )}
                </h3>

                <p>
                    ${escapeHTML(
                        book.author
                    )}
                </p>


                <div class="book-card-bottom">

                    <span>
                        ${escapeHTML(
                            String(
                                book.year
                            )
                        )}
                    </span>


                    <button
                        type="button"
                        class="read-card-button"
                        data-read-id="${escapeAttribute(
                            book.id
                        )}"
                    >
                        Baca
                    </button>

                </div>

            </div>

        </article>

    `;

}


function attachBookCardEvents(
    container
) {

    container
        .querySelectorAll(
            ".book-card"
        )
        .forEach(
            card => {

                card.addEventListener(
                    "click",
                    event => {

                        if (
                            event.target.closest(
                                ".read-card-button"
                            )
                        ) {

                            return;

                        }


                        openBookDetail(
                            card.dataset.bookId
                        );

                    }
                );

            }
        );


    container
        .querySelectorAll(
            ".read-card-button"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    event => {

                        event.stopPropagation();


                        openReader(
                            button.dataset.readId
                        );

                    }
                );

            }
        );

}


/* =========================================================
   GENRE
========================================================= */

function renderGenreFilters() {

    const container =
        $("#genreFilters");


    if (
        !container
    ) {

        return;

    }


    const genres = [

        "Semua",

        ...new Set(
            books.map(
                book =>
                    book.genre
            )
        )

    ];


    container.innerHTML =
        genres
            .map(
                genre => `

                    <button
                        type="button"
                        class="genre-button ${
                            currentGenre ===
                            genre
                                ? "active"
                                : ""
                        }"
                        data-genre="${escapeAttribute(
                            genre
                        )}"
                    >
                        ${escapeHTML(
                            genre
                        )}
                    </button>

                `
            )
            .join("");


    container
        .querySelectorAll(
            ".genre-button"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        currentGenre =
                            button.dataset.genre;


                        renderLibrary();

                    }
                );

            }
        );

}


/* =========================================================
   BOOK DETAIL
========================================================= */

function openBookDetail(
    bookId
) {

    const book =
        books.find(
            item =>
                String(
                    item.id
                ) ===
                String(
                    bookId
                )
        );


    if (
        !book
    ) {

        return;

    }


    selectedBookId =
        book.id;


    $("#detailCover")
        .src =
        book.cover;


    $("#detailCover")
        .alt =
        book.title;


    $("#detailGenre")
        .textContent =
        book.genre;


    $("#detailTitle")
        .textContent =
        book.title;


    $("#detailAuthor")
        .textContent =
        "oleh " +
        book.author;


    $("#detailYear")
        .textContent =
        book.year;


    $("#detailPages")
        .textContent =
        book.pages
            ? `${book.pages} halaman`
            : "Jumlah halaman tidak tersedia";


    $("#detailDescription")
        .textContent =
        book.description;


    openModal(
        "bookModal"
    );

}


/* =========================================================
   MODALS
========================================================= */

function setupModals() {

    $all(
        "[data-close-modal]"
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    closeModal(
                        element.dataset.closeModal
                    );

                }
            );

        }
    );


    $("#closeBookButton")
        ?.addEventListener(
            "click",
            () => {

                closeModal(
                    "bookModal"
                );

            }
        );


    $("#readBookButton")
        ?.addEventListener(
            "click",
            () => {

                if (
                    selectedBookId
                ) {

                    closeModal(
                        "bookModal"
                    );


                    openReader(
                        selectedBookId
                    );

                }

            }
        );

}


function openModal(
    id
) {

    const modal =
        document.getElementById(
            id
        );


    if (
        !modal
    ) {

        return;

    }


    modal.classList.remove(
        "hidden"
    );


    document.body.style.overflow =
        "hidden";

}


function closeModal(
    id
) {

    const modal =
        document.getElementById(
            id
        );


    if (
        !modal
    ) {

        return;

    }


    modal.classList.add(
        "hidden"
    );


    if (
        $("#readerModal")
            ?.classList.contains(
                "hidden"
            )
    ) {

        document.body.style.overflow =
            "";

    }

}


/* =========================================================
   ADMIN
========================================================= */

function setupAdmin() {

    $("#addBookButton")
        ?.addEventListener(
            "click",
            () => {

                if (
                    currentUser?.role !==
                    "admin"
                ) {

                    return;

                }


                openAddBookForm();

            }
        );


    $("#bookForm")
        ?.addEventListener(
            "submit",
            saveBookFromForm
        );


    $("#bookCoverInput")
        ?.addEventListener(
            "change",
            previewCover
        );

}


function renderAdmin() {

    if (
        currentUser?.role !==
        "admin"
    ) {

        return;

    }


    const container =
        $("#adminBookList");


    if (
        !container
    ) {

        return;

    }


    if (
        books.length ===
        0
    ) {

        container.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    <i class="fa-solid fa-book"></i>
                </div>

                <h3>
                    Belum ada buku
                </h3>

                <p>
                    Tambahkan buku pertama kamu.
                </p>

            </div>

        `;


        return;

    }


    container.innerHTML =
        books
            .map(
                book => `

                    <div
                        class="admin-book-item"
                        data-admin-book="${escapeAttribute(
                            book.id
                        )}"
                    >

                        <div class="admin-book-cover">

                            <img
                                src="${escapeAttribute(
                                    book.cover
                                )}"
                                alt="${escapeAttribute(
                                    book.title
                                )}"
                                onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80'"
                            >

                        </div>


                        <div class="admin-book-info">

                            <span>
                                ${escapeHTML(
                                    book.genre
                                )}
                            </span>

                            <h3>
                                ${escapeHTML(
                                    book.title
                                )}
                            </h3>

                            <p>
                                ${escapeHTML(
                                    book.author
                                )}
                                •
                                ${escapeHTML(
                                    String(
                                        book.year
                                    )
                                )}
                            </p>

                        </div>


                        <div class="admin-book-actions">

                            <button
                                type="button"
                                class="read-admin-button"
                                data-admin-read="${escapeAttribute(
                                    book.id
                                )}"
                            >
                                Baca
                            </button>

                            <button
                                type="button"
                                class="edit-book-button"
                                data-edit-book="${escapeAttribute(
                                    book.id
                                )}"
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                class="delete-book-button"
                                data-delete-book="${escapeAttribute(
                                    book.id
                                )}"
                            >
                                Hapus
                            </button>

                        </div>

                    </div>

                `
            )
            .join("");


    container
        .querySelectorAll(
            "[data-admin-read]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        openReader(
                            button.dataset.adminRead
                        );

                    }
                );

            }
        );


    container
        .querySelectorAll(
            "[data-edit-book]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        openEditBookForm(
                            button.dataset.editBook
                        );

                    }
                );

            }
        );


    container
        .querySelectorAll(
            "[data-delete-book]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        deleteBook(
                            button.dataset.deleteBook
                        );

                    }
                );

            }
        );

}


/* =========================================================
   ADD BOOK FORM
========================================================= */

function openAddBookForm() {

    editingBookId =
        null;


    $("#bookForm")
        ?.reset();


    $("#bookId")
        && (
            $("#bookId").value =
                ""
        );


    $("#bookFormTitle")
        && (
            $("#bookFormTitle")
                .textContent =
                "Tambah Buku"
        );


    resetCoverPreview();


    openModal(
        "bookFormModal"
    );

}


/* =========================================================
   EDIT BOOK FORM
========================================================= */

function openEditBookForm(
    bookId
) {

    if (
        currentUser?.role !==
        "admin"
    ) {

        return;

    }


    const book =
        books.find(
            item =>
                String(
                    item.id
                ) ===
                String(
                    bookId
                )
        );


    if (
        !book
    ) {

        return;

    }


    editingBookId =
        book.id;


    $("#bookId")
        && (
            $("#bookId").value =
                book.id
        );


    $("#bookTitle").value =
        book.title;


    $("#bookAuthor").value =
        book.author;


    $("#bookGenre").value =
        book.genre;


    $("#bookYear").value =
        book.year;


    $("#bookPages").value =
        book.pages || "";


    $("#bookDescription").value =
        book.description;


    $("#bookContent").value =
        stripHTML(
            book.content
        );


    if (
        book.cover
    ) {

        $("#coverPreview")
            .innerHTML = `

                <img
                    src="${escapeAttribute(
                        book.cover
                    )}"
                    alt="Preview cover"
                >

            `;

    } else {

        resetCoverPreview();

    }


    $("#bookFormTitle")
        .textContent =
        "Edit Buku";


    openModal(
        "bookFormModal"
    );

}


/* =========================================================
   COVER PREVIEW
========================================================= */

function previewCover(
    event
) {

    const file =
        event.target.files[0];


    if (
        !file
    ) {

        return;

    }


    if (
        !file.type.startsWith(
            "image/"
        )
    ) {

        showNotification(
            "File tidak valid",
            "Pilih file gambar.",
            "error"
        );

        return;

    }


    const reader =
        new FileReader();


    reader.onload =
        function () {

            selectedCoverData =
                reader.result;


            $("#coverPreview")
                .innerHTML = `

                    <img
                        src="${escapeAttribute(
                            selectedCoverData
                        )}"
                        alt="Preview cover"
                    >

                `;

        };


    reader.readAsDataURL(
        file
    );

}


function resetCoverPreview() {

    selectedCoverData =
        null;


    if (
        $("#coverPreview")
    ) {

        $("#coverPreview")
            .innerHTML = `
                <i class="fa-solid fa-image"></i>
            `;

    }

}


/* =========================================================
   SAVE BOOK FORM
========================================================= */

async function saveBookFromForm(
    event
) {

    event.preventDefault();


    if (
        currentUser?.role !==
        "admin"
    ) {

        showNotification(
            "Akses ditolak",
            "Hanya admin yang dapat mengelola buku.",
            "error"
        );

        return;

    }


    const title =
        $("#bookTitle")
            .value
            .trim();


    const author =
        $("#bookAuthor")
            .value
            .trim();


    const genre =
        $("#bookGenre")
            .value;


    const year =
        Number(
            $("#bookYear").value
        );


    const pages =
        Number(
            $("#bookPages").value
        ) || 0;


    const description =
        $("#bookDescription")
            .value
            .trim();


    const content =
        $("#bookContent")
            .value
            .trim();


    if (
        !title ||
        !author ||
        !genre ||
        !year ||
        !description ||
        !content
    ) {

        showNotification(
            "Data belum lengkap",
            "Isi semua bagian wajib buku.",
            "warning"
        );

        return;

    }


    let cover =
        selectedCoverData;


    if (
        !cover &&
        editingBookId
    ) {

        const oldBook =
            books.find(
                book =>
                    String(
                        book.id
                    ) ===
                    String(
                        editingBookId
                    )
            );


        cover =
            oldBook?.cover ||
            getDefaultCover();

    }


    if (
        !cover
    ) {

        cover =
            getDefaultCover();

    }


    let bookToSave;


    if (
        editingBookId
    ) {

        const index =
            books.findIndex(
                book =>
                    String(
                        book.id
                    ) ===
                    String(
                        editingBookId
                    )
            );


        if (
            index === -1
        ) {

            return;

        }


        books[index] = {

            ...books[index],

            title,

            author,

            genre,

            year,

            pages,

            description,

            content:
                convertTextToHTML(
                    content
                ),

            cover,

            updatedAt:
                Date.now()

        };


        bookToSave =
            books[index];


        saveBooks();


        showNotification(
            "Buku diperbarui",
            "Perubahan buku berhasil disimpan.",
            "success"
        );


        /*
            Kalau ID numeric, update langsung.
            Kalau bukan numeric, insert sebagai buku baru.
        */

        if (
            isSupabaseId(
                bookToSave.id
            )
        ) {

            const success =
                await updateBookInSupabase(
                    bookToSave
                );


            if (
                !success
            ) {

                showNotification(
                    "Supabase belum diperbarui",
                    "Perubahan tersimpan lokal, tetapi database online gagal diperbarui.",
                    "warning"
                );

            }

        } else {

            const inserted =
                await insertBookToSupabase(
                    bookToSave
                );


            if (
                inserted
            ) {

                books[index].id =
                    String(
                        inserted.id
                    );

                saveBooks();

            }

        }

    } else {

        const newBook = {

            /*
                ID sementara.

                ID ini tidak dikirim ke
                kolom id Supabase.
            */

            id:
                "book-" +
                Date.now(),

            title,

            author,

            genre,

            year,

            pages,

            description,

            content:
                convertTextToHTML(
                    content
                ),

            cover,

            createdAt:
                Date.now(),

            updatedAt:
                Date.now()

        };


        books.unshift(
            newBook
        );


        saveBooks();


        const inserted =
            await insertBookToSupabase(
                newBook
            );


        if (
            inserted
        ) {

            newBook.id =
                String(
                    inserted.id
                );


            saveBooks();


            showNotification(
                "Buku berhasil ditambahkan",
                "Buku tersimpan di Supabase dan dapat dimuat perangkat lain.",
                "success"
            );

        } else {

            showNotification(
                "Buku tersimpan lokal",
                "Penyimpanan online gagal. Data tetap tersimpan di browser ini.",
                "warning"
            );

        }

    }


    closeModal(
        "bookFormModal"
    );


    renderHomeBooks();

    renderLibrary();

    renderAdmin();

    updateStatistics();


    editingBookId =
        null;

    selectedCoverData =
        null;

}


/* =========================================================
   DELETE BOOK
========================================================= */

async function deleteBook(
    bookId
) {

    if (
        currentUser?.role !==
        "admin"
    ) {

        return;

    }


    const index =
        books.findIndex(
            book =>
                String(
                    book.id
                ) ===
                String(
                    bookId
                )
        );


    if (
        index === -1
    ) {

        return;

    }


    const book =
        books[index];


    const confirmed =
        confirm(
            `Hapus buku "${book.title}"?`
        );


    if (
        !confirmed
    ) {

        return;

    }


    if (
        isSupabaseId(
            book.id
        )
    ) {

        const deleted =
            await deleteBookFromSupabase(
                book.id
            );


        if (
            !deleted
        ) {

            showNotification(
                "Gagal menghapus",
                "Buku tidak dapat dihapus dari Supabase.",
                "error"
            );

            return;

        }

    }


    books.splice(
        index,
        1
    );


    saveBooks();


    renderHomeBooks();

    renderLibrary();

    renderAdmin();

    updateStatistics();


    showNotification(
        "Buku dihapus",
        "Buku berhasil dihapus dari koleksi.",
        "success"
    );

}


/* =========================================================
   READER
========================================================= */

function setupReader() {

    $("#closeReaderButton")
        ?.addEventListener(
            "click",
            closeReader
        );


    $("#readerTextIncrease")
        ?.addEventListener(
            "click",
            () => {

                currentReaderSize =
                    Math.min(
                        currentReaderSize +
                            1,
                        28
                    );


                updateReaderFont();

            }
        );


    $("#readerTextDecrease")
        ?.addEventListener(
            "click",
            () => {

                currentReaderSize =
                    Math.max(
                        currentReaderSize -
                            1,
                        14
                    );


                updateReaderFont();

            }
        );

}


function openReader(
    bookId
) {

    const book =
        books.find(
            item =>
                String(
                    item.id
                ) ===
                String(
                    bookId
                )
        );


    if (
        !book
    ) {

        showNotification(
            "Buku tidak ditemukan",
            "Buku tersebut tidak tersedia.",
            "error"
        );

        return;

    }


    selectedBookId =
        book.id;


    $("#readerTitle")
        .textContent =
        book.title;


    $("#readerAuthor")
        .textContent =
        book.author;


    $("#readerContent")
        .innerHTML =
        book.content;


    currentReaderSize =
        18;


    updateReaderFont();


    $("#readerModal")
        ?.classList.remove(
            "hidden"
        );


    document.body.style.overflow =
        "hidden";

}


function closeReader() {

    $("#readerModal")
        ?.classList.add(
            "hidden"
        );


    document.body.style.overflow =
        "";

}


function updateReaderFont() {

    const reader =
        $("#readerContent");


    if (
        !reader
    ) {

        return;

    }


    reader.style.fontSize =
        `${currentReaderSize}px`;

}


/* =========================================================
   MUSIC / SPOTIFY
========================================================= */

function setupMusic() {

    $("#spotifySearchButton")
        ?.addEventListener(
            "click",
            searchSpotify
        );


    $("#spotifySearchInput")
        ?.addEventListener(
            "keydown",
            event => {

                if (
                    event.key ===
                    "Enter"
                ) {

                    searchSpotify();

                }

            }
        );

}


function searchSpotify() {

    const input =
        $("#spotifySearchInput");


    const query =
        input
            .value
            .trim();


    if (
        !query
    ) {

        showNotification(
            "Masukkan lagu",
            "Ketik judul lagu atau nama artis.",
            "warning"
        );

        return;

    }


    const spotifyURL =
        "https://open.spotify.com/search/" +
        encodeURIComponent(
            query
        );


    renderSpotifyResult(
        query,
        spotifyURL
    );

}


function renderSpotifyResult(
    query,
    url
) {

    $("#musicResults")
        .innerHTML = `

        <div class="music-search-result">

            <div class="music-result-icon">

                <i class="fa-brands fa-spotify"></i>

            </div>


            <div class="music-result-info">

                <strong>
                    ${escapeHTML(
                        query
                    )}
                </strong>

                <span>
                    Buka hasil pencarian di Spotify
                </span>

            </div>


            <button
                type="button"
                class="spotify-open-button"
                id="openSpotifyButton"
            >

                <i class="fa-brands fa-spotify"></i>

                Buka Spotify

            </button>

        </div>

    `;


    $("#openSpotifyButton")
        ?.addEventListener(
            "click",
            () => {

                window.open(
                    url,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

}


/* =========================================================
   PASSWORD TOGGLE
========================================================= */

function setupPasswordToggle() {

    $all(
        ".password-toggle"
    ).forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const target =
                        document.getElementById(
                            button.dataset.target
                        );


                    if (
                        !target
                    ) {

                        return;

                    }


                    const icon =
                        button.querySelector(
                            "i"
                        );


                    if (
                        target.type ===
                        "password"
                    ) {

                        target.type =
                            "text";


                        icon.className =
                            "fa-solid fa-eye-slash";

                    } else {

                        target.type =
                            "password";


                        icon.className =
                            "fa-solid fa-eye";

                    }

                }
            );

        }
    );

}


/* =========================================================
   STATISTICS
========================================================= */

function updateStatistics() {

    const genres =
        new Set(
            books.map(
                book =>
                    book.genre
            )
        );


    const bookCount =
        books.length;


    const genreCount =
        genres.size;


    if (
        $("#heroBookCount")
    ) {

        $("#heroBookCount")
            .textContent =
            bookCount;

    }


    if (
        $("#heroGenreCount")
    ) {

        $("#heroGenreCount")
            .textContent =
            genreCount;

    }


    if (
        $("#adminBookCount")
    ) {

        $("#adminBookCount")
            .textContent =
            bookCount;

    }


    if (
        $("#adminGenreCount")
    ) {

        $("#adminGenreCount")
            .textContent =
            genreCount;

    }


    if (
        $("#adminUserCount")
    ) {

        $("#adminUserCount")
            .textContent =
            users.length;

    }

}


/* =========================================================
   DEFAULT COVER
========================================================= */

function getDefaultCover() {

    return (
        "https://images.unsplash.com/" +
        "photo-1544947950-fa07a98d237f" +
        "?auto=format&fit=crop&w=600&q=80"
    );

}


/* =========================================================
   TEXT -> HTML
========================================================= */

function convertTextToHTML(
    text
) {

    const safeText =
        escapeHTML(
            text
        );


    const paragraphs =
        safeText
            .split(
                /\n\s*\n/
            )
            .map(
                paragraph =>
                    paragraph.trim()
            )
            .filter(
                Boolean
            );


    if (
        paragraphs.length ===
        0
    ) {

        return `
            <p>
                ${safeText}
            </p>
        `;

    }


    return paragraphs
        .map(
            paragraph =>
                `<p>${paragraph.replace(
                    /\n/g,
                    "<br>"
                )}</p>`
        )
        .join("");

}


/* =========================================================
   STRIP HTML
========================================================= */

function stripHTML(
    html
) {

    const temporary =
        document.createElement(
            "div"
        );


    temporary.innerHTML =
        html || "";


    return (
        temporary.textContent ||
        temporary.innerText ||
        ""
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(
    value
) {

    return String(
        value ?? ""
    )
        .replaceAll(
            "&",
            "&amp;"
        )
        .replaceAll(
            "<",
            "&lt;"
        )
        .replaceAll(
            ">",
            "&gt;"
        )
        .replaceAll(
            '"',
            "&quot;"
        )
        .replaceAll(
            "'",
            "&#039;"
        );

}


function escapeAttribute(
    value
) {

    return escapeHTML(
        value
    );

}


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
        ) {

            if (
                !$("#bookModal")
                    ?.classList.contains(
                        "hidden"
                    )
            ) {

                closeModal(
                    "bookModal"
                );

            }


            if (
                !$("#bookFormModal")
                    ?.classList.contains(
                        "hidden"
                    )
            ) {

                closeModal(
                    "bookFormModal"
                );

            }


            if (
                !$("#readerModal")
                    ?.classList.contains(
                        "hidden"
                    )
            ) {

                closeReader();

            }

        }

    }
);


/* =========================================================
   DEFAULT BOOK CHECK
========================================================= */

function ensureDefaultBooks() {

    const current =
        localStorage.getItem(
            STORAGE.books
        );


    if (
        !current
    ) {

        books =
            [...DEFAULT_BOOKS];


        saveBooks();

    }

}


/* =========================================================
   START
========================================================= */

ensureDefaultBooks();