/* ============================================
   SENI ÖZLEDİM — script.js
   Şifre Kontrol + Ekran Geçişi + Scroll Reveal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ——— ELEMENTLER ——— */
    const loginScreen = document.getElementById('login-screen');
    const mainScreen = document.getElementById('main-screen');
    const passwordInput = document.getElementById('password-input');
    const loginBtn = document.getElementById('login-btn');
    const errorMsg = document.getElementById('error-msg');
    const inputWrapper = document.getElementById('input-wrapper');

    /* ——— ŞİFRE KONTROL MANTIĞI ——— */
    /* Doğru şifre: 30.08.2025💙 VEYA sadece 30.08.2025 (telefonda emoji yazmak zor) */
    const checkPass = (val) =>
        val === '30.08.2025\uD83D\uDC99' || val === '30.08.2025';

    /* Şifreyi temizle ve kontrol et */
    const checkPassword = () => {
        const entered = passwordInput.value.trim();

        if (checkPass(entered)) {
            /* — DOĞRU ŞİFRE: Ekranlar arası geçiş — */
            handleSuccess();

            /* — MÜSLÜM BABA ŞARKIYI BAŞLAT — */
            document.getElementById("muslum-baba").play();

        } else {
            /* — YANLIŞ ŞİFRE: Hata göster, salla — */
            handleError();
        }
    };

    /* Başarı: Login kaybolur, main belirir */
    const handleSuccess = () => {
        /* Hata mesajını gizle */
        hideError();

        /* Login ekranını fade-out yap */
        loginScreen.classList.remove('active');

        /* Kısa gecikme sonrası main ekranı fade-in */
        setTimeout(() => {
            /* Main ekranı visible ve aktif yap */
            mainScreen.classList.add('active');

            /* Sayfayı en üste al */
            window.scrollTo({ top: 0, behavior: 'instant' });

            /* Scroll reveal başlat */
            initScrollReveal();
        }, 1200); /* 1.2s — CSS transition süresiyle eşit */
    };

    /* Hata: Input sarsar, mesaj gösterilir */
    const handleError = () => {
        /* Hata mesajını göster */
        showError('Üzgünüm, bu doğru tarih değil...');

        /* Input kırmızı shake animasyonu */
        inputWrapper.classList.remove('shake'); /* Resetle */
        void inputWrapper.offsetWidth;           /* Reflow */
        inputWrapper.classList.add('shake');

        /* Animasyon bitince sınıfı kaldır */
        setTimeout(() => inputWrapper.classList.remove('shake'), 500);

        /* Input'u temizle ve tekrar odaklan */
        passwordInput.value = '';
        setTimeout(() => passwordInput.focus(), 100);
    };

    const showError = (msg) => {
        errorMsg.textContent = msg;
        errorMsg.classList.add('visible');
    };

    const hideError = () => {
        errorMsg.classList.remove('visible');
        errorMsg.textContent = '';
    };

    /* ——— OLAY DİNLEYİCİLER ——— */
    loginBtn.addEventListener('click', checkPassword);

    /* Enter tuşu ile de giriş yapılabilsin */
    passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            checkPassword();
        }
        /* Hata mesajını yazmaya başlayınca gizle */
        if (e.key !== 'Enter') hideError();
    });

    /* ——— SCROLL REVEAL ANİMASYON MANTIĞI ——— */
    const initScrollReveal = () => {
        /* Tüm .reveal elementlerini bul */
        const reveals = document.querySelectorAll('.reveal');

        const checkVisibility = () => {
            const viewportH = window.innerHeight;
            /* Ekranın altından 70px önce tetikle — mobilde daha erken görünsün */
            const triggerPoint = viewportH - 70;

            reveals.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < triggerPoint) {
                    el.classList.add('visible');
                }
            });
        };

        /* Scroll dinleyicisi (passive = akıcı kaydırma) */
        window.addEventListener('scroll', checkVisibility, { passive: true });

        /* Hemen bir kontrol yap — viewport'ta zaten görünen elementler için */
        checkVisibility();

        /* Görseller yüklendikten sonra bir daha kontrol et */
        setTimeout(checkVisibility, 400);
        setTimeout(checkVisibility, 1000);
    };

    /* ——— BAŞLANGIÇTA LOGIN EKRANINI AKTİF YAP ——— */
    /* Küçük gecikme: CSS geçişinin çalışması için */
    setTimeout(() => {
        loginScreen.classList.add('active');
    }, 50);

});
