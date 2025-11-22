let gifPlaying = false;
let gifElement = document.getElementById('tokatGif');
let staticImage = document.getElementById('staticImage');
let videoElement = document.getElementById('tokatVideo');
let soundElement = document.getElementById('tokatSound');
let buttonElement = document.getElementById('tokatBtn');
let totalCountElement = document.getElementById('totalCount');
let useVideo = false;
let originalGifSrc = '';
let totalCount = 0;

// LocalStorage'dan toplam sayacı yükle
function loadTotalCount() {
    const savedCount = localStorage.getItem('tokatTotalCount');
    if (savedCount) {
        totalCount = parseInt(savedCount, 10);
    }
    updateCounter();
}

// Sayacı güncelle
function updateCounter() {
    totalCountElement.textContent = totalCount.toLocaleString('tr-TR');
}

// Sayacı artır ve kaydet
function incrementCounter() {
    totalCount++;
    localStorage.setItem('tokatTotalCount', totalCount.toString());
    updateCounter();
}

// Sayfa yüklendiğinde statik görsel göster, GIF'i gizle
document.addEventListener('DOMContentLoaded', function() {
    // Sayacı yükle
    loadTotalCount();
    
    originalGifSrc = gifElement.getAttribute('src') || gifElement.src;
    
    // Her iki görseli de görünür yap (absolute positioning ile üst üste)
    gifElement.style.display = 'block';
    gifElement.style.opacity = '0';
    staticImage.style.display = 'block';
    staticImage.style.opacity = '1';
    
    // GIF'i önceden yükle (kesintisiz geçiş için) - gizli olarak
    const cleanSrc = originalGifSrc.split('?')[0].split('&')[0];
    gifElement.src = cleanSrc;
    
    // Video var mı kontrol et
    if (videoElement) {
        videoElement.addEventListener('loadeddata', function() {
            // Video yüklendi, video kullan
            useVideo = true;
            videoElement.style.display = 'block';
            videoElement.style.opacity = '0';
            videoElement.pause();
            videoElement.currentTime = 0;
        });
        
        videoElement.addEventListener('error', function() {
            // Video yüklenemedi, GIF kullan
            useVideo = false;
            videoElement.style.display = 'none';
        });
        
        // Video yüklemeyi başlat
        videoElement.load();
    } else {
        // Video elementi yok, GIF kullan
        useVideo = false;
    }
});


// Tokat At butonuna tıklama olayı
buttonElement.addEventListener('click', function() {
    // Sayacı artır
    incrementCounter();
    
    // Ses dosyasını baştan başlat ve çal
    soundElement.currentTime = 0;
    soundElement.play().catch(error => {
        console.log('Ses çalınamadı:', error);
    });
    
    if (useVideo && videoElement) {
        // Video için: Opacity geçişi ile kesintisiz geçiş
        staticImage.style.opacity = '0';
        
        // Video'yu baştan başlat ve oynat
        videoElement.currentTime = 0;
        videoElement.play();
        
        // Opacity geçişi
        requestAnimationFrame(() => {
            videoElement.style.opacity = '1';
        });
        
        gifPlaying = true;
    } else {
        // GIF için: Opacity geçişi ile kesintisiz geçiş
        const cleanSrc = originalGifSrc.split('?')[0].split('&')[0];
        
        // GIF'i baştan başlatmak için src'yi yenile (cache'den hızlı yüklenecek)
        // Önce src'yi değiştir, sonra opacity geçişi yap
        const currentSrc = gifElement.src;
        gifElement.src = '';
        
        // Kısa bir gecikme ile src'yi yenile (GIF baştan başlar)
        requestAnimationFrame(() => {
            gifElement.src = cleanSrc + '?t=' + Date.now();
            
            // Statik görseli fade out, GIF'i fade in (aynı anda)
            staticImage.style.opacity = '0';
            
            // GIF yüklendiğinde veya zaten yüklüyse opacity'yi ayarla
            if (gifElement.complete) {
                requestAnimationFrame(() => {
                    gifElement.style.opacity = '1';
                });
                gifPlaying = true;
            } else {
                gifElement.onload = function() {
                    requestAnimationFrame(() => {
                        gifElement.style.opacity = '1';
                    });
                    gifPlaying = true;
                };
            }
        });
    }
});

// Sosyal medya paylaşım fonksiyonları
function getShareText() {
    return 'Tokat At! Bugüne kadar ' + totalCount.toLocaleString('tr-TR') + ' kere tokatlandı!';
}

// Twitter/X paylaşımı
document.getElementById('shareTwitter').addEventListener('click', function(e) {
    e.preventDefault();
    const shareUrl = encodeURIComponent(window.location.href);
    const shareText = encodeURIComponent(getShareText());
    const twitterUrl = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`;
    window.open(twitterUrl, 'Twitter Paylaş', 'width=600,height=400');
});

// Facebook paylaşımı
document.getElementById('shareFacebook').addEventListener('click', function(e) {
    e.preventDefault();
    const shareUrl = encodeURIComponent(window.location.href);
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
    window.open(facebookUrl, 'Facebook Paylaş', 'width=600,height=400');
});

// WhatsApp paylaşımı
document.getElementById('shareWhatsApp').addEventListener('click', function(e) {
    e.preventDefault();
    const shareUrl = encodeURIComponent(window.location.href);
    const shareText = encodeURIComponent(getShareText());
    const whatsappUrl = `https://wa.me/?text=${shareText}%20${shareUrl}`;
    window.open(whatsappUrl, 'WhatsApp Paylaş');
});

// E-posta paylaşımı
document.getElementById('shareEmail').addEventListener('click', function(e) {
    e.preventDefault();
    const shareUrl = window.location.href;
    const shareText = getShareText();
    const emailSubject = encodeURIComponent('Tokat At - Eğlenceli Bir Web Sitesi');
    const emailBody = encodeURIComponent(`Merhaba,\n\nBu eğlenceli web sitesini kontrol et: ${shareUrl}\n\n${shareText}`);
    const emailUrl = `mailto:?subject=${emailSubject}&body=${emailBody}`;
    window.location.href = emailUrl;
});

