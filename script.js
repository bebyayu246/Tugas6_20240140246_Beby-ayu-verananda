function showAlert(type) {
    if(type === 'image') {
        const imgAlt = document.getElementById('profile-img').alt;
        alert("Interaksi Berhasil!\nInformasi Gambar: " + imgAlt);
    }
}

// Deteksi saat video dimainkan
const videoElement = document.querySelector('video');
if (videoElement) {
    videoElement.onplay = function() {
        console.log("Video mulai diputar...");
    };
}
