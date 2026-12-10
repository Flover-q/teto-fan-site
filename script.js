// ============================================================
//  KASANE TETO — функции работы страницы
// ============================================================

// --- КУРСОР (без инерции) ---
const cursorDot = document.getElementById('cursorDot');

document.addEventListener('mousemove', (e) => {
    if (cursorDot) cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    if (Math.random() > 0.8 && cursorDot) createParticle(e.clientX, e.clientY);
});

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.classList.add('cursor-particle');
    const size = Math.random() * 6 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.backgroundColor = Math.random() > 0.5
        ? 'var(--accent-red-light)'
        : 'var(--accent-secondary)';
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 800);
}

document.querySelectorAll('a, button, .glossary-header, .forum-reply-btn, .phrase-card h3').forEach(el => {
    if (cursorDot) {
        el.addEventListener('mouseenter', () => cursorDot.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorDot.classList.remove('hovering'));
    }
});

// --- ПАРАЛЛАКС HERO ---
const heroBgText = document.getElementById('heroBgText');
const heroContent = document.getElementById('heroContent');
const hero = document.getElementById('hero');

if (hero && heroBgText && heroContent) {
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        heroBgText.style.transform = `translate(calc(-50% + ${x * 0.02}px), calc(-50% + ${y * 0.02}px))`;
        heroContent.style.transform = `translate(${x * 0.01}px, ${y * 0.01}px)`;
    });

    hero.addEventListener('mouseleave', () => {
        heroBgText.style.transform = 'translate(-50%, -50%)';
        heroContent.style.transform = 'translate(0, 0)';
    });
}

// --- ПЕРЕКЛЮЧЕНИЕ ТЕМЫ ---
const themeToggleBtn = document.getElementById('themeToggle');
const body = document.body;
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        if (body.classList.contains('light-theme')) {
            themeToggleBtn.textContent = '☀'; 
        } else {
            themeToggleBtn.textContent = 'ִֶָ࣪☾'; 
        }
    });
}

// --- ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });

document.querySelectorAll(
    '.spec-card-new, .vb-card, .song-card, .fact-card, .timeline-item'
).forEach(el => observer.observe(el));

// --- АУДИО ---
const playBtn = document.getElementById('playBtn');
const memeAudio = document.getElementById('memeAudio');
let isPlaying = false;

if (playBtn && memeAudio) {
    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            memeAudio.pause();
            playBtn.textContent = '▶';
        } else {
            memeAudio.play();
            playBtn.textContent = '⏸';
        }
        isPlaying = !isPlaying;
    });

    memeAudio.addEventListener('ended', () => {
        playBtn.textContent = '▶';
        isPlaying = false;
    });
}

// --- СПРАВОЧНИК (аккордеон) ---
document.querySelectorAll('.glossary-header').forEach(header => {
    header.addEventListener('click', function () {
        this.parentElement.classList.toggle('active');
    });
});

// --- ФРАЗЫ (аккордеон + наклон) ---
document.querySelectorAll('.phrase-card h3').forEach(h => {
    h.addEventListener('click', function () {
        const card = this.parentElement;
        card.classList.toggle('active');
    });
});

// --- ЛОР ---
const loreBtn = document.getElementById('loreBtn');
const loreText = document.getElementById('loreText');
if (loreBtn && loreText) {
    loreBtn.addEventListener('click', () => {
        const isVisible = loreText.style.display === 'block';
        loreText.style.display = isVisible ? 'none' : 'block';
        loreBtn.textContent = isVisible ? 'Подробнее (Лор)' : 'Скрыть';
    });
}

// --- ФОРУМ (ОБСУЖДЕНИЕ) ---
const STORAGE_KEY = 'teto_forum_comments_v1';
const forumList = document.getElementById('forumList');
const submitBtn = document.getElementById('submitComment');
const nameInput = document.getElementById('commentName');
const textInput = document.getElementById('commentText');

function loadComments() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveComments(comments) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

function formatDate(ts) {
    const d = new Date(ts);
    return d.toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function renderComments() {
    const comments = loadComments();
    forumList.innerHTML = '';
    if (comments.length === 0) {
        forumList.innerHTML = '<div class="forum-empty">Пока нет комментариев. Будьте первым!</div>';
        return;
    }
    comments.forEach(c => {
        forumList.appendChild(createCommentEl(c));
    });
}

function createCommentEl(c) {
    const wrap = document.createElement('div');
    wrap.className = 'forum-comment';

    const header = document.createElement('div');
    header.className = 'forum-comment-header';
    const author = document.createElement('span');
    author.className = 'forum-comment-author';
    author.textContent = c.author;
    
    const date = document.createElement('span');
    date.className = 'forum-comment-date';
    date.textContent = formatDate(c.date);

    // Кнопка удаления основного комментария
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'forum-delete-btn';
    deleteBtn.innerHTML = '✖';
    deleteBtn.title = 'Удалить комментарий';
    deleteBtn.style.cssText = 'background:none; border:none; color:#FF2A4B; cursor:pointer; font-size:1.2rem; margin-left: 10px; padding: 0;';
    
    deleteBtn.addEventListener('click', async () => {
        const confirmed = await showCustomConfirm('Удалить комментарий?', 'Вы уверены, что хотите удалить этот комментарий?');
        if (confirmed) {
            let comments = loadComments();
            comments = comments.filter(comment => comment.id !== c.id);
            saveComments(comments);
            renderComments();
        }
    });

    header.appendChild(author);
    header.appendChild(date);
    header.appendChild(deleteBtn);

    const text = document.createElement('div');
    text.className = 'forum-comment-text';
    text.textContent = c.text;

    const replyBtn = document.createElement('button');
    replyBtn.className = 'forum-reply-btn';
    replyBtn.textContent = 'Ответить';

    const replyForm = document.createElement('div');
    replyForm.className = 'forum-reply-form';
    replyForm.innerHTML = `
        <input type="text" placeholder="Ваше имя" maxlength="40" class="reply-name">
        <textarea placeholder="Ваш ответ..." maxlength="1000" class="reply-text"></textarea>
        <button class="reply-submit">Отправить ответ</button>
    `;

    replyBtn.addEventListener('click', () => {
        replyForm.classList.toggle('active');
    });

    replyForm.querySelector('.reply-submit').addEventListener('click', async () => {
        const rName = replyForm.querySelector('.reply-name').value.trim();
        const rText = replyForm.querySelector('.reply-text').value.trim();
        if (!rName || !rText) {
            await showCustomConfirm('Ошибка', 'Заполните имя и текст ответа.');
            return;
        }
        const comments = loadComments();
        const target = comments.find(x => x.id === c.id);
        if (target) {
            target.replies = target.replies || [];
            target.replies.push({
                id: Date.now() + Math.random(),
                author: rName,
                text: rText,
                date: Date.now()
            });
            saveComments(comments);
            renderComments();
        }
    });

    const repliesWrap = document.createElement('div');
    repliesWrap.className = 'forum-replies';
    if (c.replies && c.replies.length > 0) {
        c.replies.forEach(r => {
            const rEl = document.createElement('div');
            rEl.className = 'forum-reply';
            
            const rHeader = document.createElement('div');
            rHeader.className = 'forum-comment-header';
            rHeader.innerHTML = `
                <span class="forum-comment-author">${escapeHtml(r.author)}</span>
                <span class="forum-comment-date">${formatDate(r.date)}</span>
            `;

            const rDeleteBtn = document.createElement('button');
            rDeleteBtn.innerHTML = '✖';
            rDeleteBtn.title = 'Удалить ответ';
            rDeleteBtn.style.cssText = 'background:none; border:none; color:#FF2A4B; cursor:pointer; font-size:1rem; margin-left: 10px; padding: 0;';
            rDeleteBtn.addEventListener('click', async () => {
                const confirmed = await showCustomConfirm('Удалить ответ?', 'Вы уверены, что хотите удалить этот ответ?');
                if (confirmed) {
                    let comments = loadComments();
                    const targetComment = comments.find(x => x.id === c.id);
                    if (targetComment && targetComment.replies) {
                        targetComment.replies = targetComment.replies.filter(reply => reply.id !== r.id);
                        saveComments(comments);
                        renderComments();
                    }
                }
            });
            rHeader.appendChild(rDeleteBtn);

            const rText = document.createElement('div');
            rText.className = 'forum-comment-text';
            rText.innerHTML = escapeHtml(r.text);

            rEl.appendChild(rHeader);
            rEl.appendChild(rText);
            repliesWrap.appendChild(rEl);
        });
    }

    wrap.appendChild(header);
    wrap.appendChild(text);
    wrap.appendChild(replyBtn);
    wrap.appendChild(replyForm);
    if (c.replies && c.replies.length > 0) wrap.appendChild(repliesWrap);

    return wrap;
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[s]));
}

if (submitBtn) {
    submitBtn.addEventListener('click', async () => {
        const name = nameInput.value.trim();
        const text = textInput.value.trim();
        if (!name || !text) {
            await showCustomConfirm('Ошибка', 'Заполните имя и комментарий.');
            return;
        }
        const comments = loadComments();
        comments.push({
            id: Date.now() + Math.random(),
            author: name,
            text,
            date: Date.now(),
            replies: []
        });
        saveComments(comments);
        nameInput.value = '';
        textInput.value = '';
        renderComments();
    });
}

renderComments();

// --- КАСТОМНОЕ ОКНО (ДЛЯ УДАЛЕНИЯ И ОШИБОК) ---
const modalHTML = `
<style>
    .custom-modal-overlay {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.7); backdrop-filter: blur(5px);
        display: flex; align-items: center; justify-content: center;
        z-index: 20000; opacity: 0; visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
    }
    .custom-modal-overlay.active { opacity: 1; visibility: visible; }
    .custom-modal-box {
        background: #241F1F; border: 2px solid #FF2A4B; border-radius: 20px;
        padding: 30px; max-width: 400px; width: 90%; text-align: center;
        box-shadow: 0 0 30px rgba(255, 42, 75, 0.4);
        transform: scale(0.9); transition: transform 0.3s ease;
        font-family: 'Montserrat', sans-serif; color: #fff;
    }
    .custom-modal-overlay.active .custom-modal-box { transform: scale(1); }
    .custom-modal-box h3 { font-family: 'Orbitron', sans-serif; color: #FF2A4B; margin-bottom: 15px; font-size: 1.3rem; }
    .custom-modal-box p { font-size: 0.95rem; color: #e0e0e0; margin-bottom: 25px; line-height: 1.5; }
    .custom-modal-actions { display: flex; justify-content: center; gap: 15px; }
    .custom-modal-btn {
        padding: 10px 25px; border-radius: 30px; font-family: 'Orbitron', sans-serif;
        font-size: 0.9rem; cursor: pointer; transition: 0.3s; border: 2px solid transparent;
    }
    .custom-modal-btn.cancel { background: transparent; border-color: #666; color: #aaa; }
    .custom-modal-btn.cancel:hover { border-color: #FF2A4B; color: #FF2A4B; }
    .custom-modal-btn.confirm { background: #FF2A4B; color: #fff; box-shadow: 0 0 15px rgba(255, 42, 75, 0.4); }
    .custom-modal-btn.confirm:hover { background: #d81b3b; box-shadow: 0 0 25px rgba(255, 42, 75, 0.6); }
    
    /* Светлая тема */
    body.light-theme .custom-modal-box { background: #ffffff; border-color: #FF2A4B; color: #1a1210; }
    body.light-theme .custom-modal-box h3 { color: #FF2A4B; }
    body.light-theme .custom-modal-box p { color: #4a3a35; }
    body.light-theme .custom-modal-btn.cancel { border-color: #ccc; color: #888; }
    body.light-theme .custom-modal-btn.cancel:hover { border-color: #FF2A4B; color: #FF2A4B; }
</style>
<div class="custom-modal-overlay" id="customModal">
    <div class="custom-modal-box">
        <h3 id="modalTitle">Удалить комментарий?</h3>
        <p id="modalMessage">Вы уверены, что хотите удалить этот комментарий?</p>
        <div class="custom-modal-actions">
            <button class="custom-modal-btn cancel" id="modalCancel">Отмена</button>
            <button class="custom-modal-btn confirm" id="modalConfirm">Удалить</button>
        </div>
    </div>
</div>
`;

const modalDiv = document.createElement('div');
modalDiv.innerHTML = modalHTML;
document.body.appendChild(modalDiv);

let modalResolve = null;

document.getElementById('modalCancel').addEventListener('click', () => {
    document.getElementById('customModal').classList.remove('active');
    if (modalResolve) { modalResolve(false); modalResolve = null; }
});

document.getElementById('modalConfirm').addEventListener('click', () => {
    document.getElementById('customModal').classList.remove('active');
    if (modalResolve) { modalResolve(true); modalResolve = null; }
});

function showCustomConfirm(title = 'Удалить комментарий?', message = 'Вы уверены, что хотите удалить этот комментарий?') {
    return new Promise((resolve) => {
        const titleEl = document.getElementById('modalTitle');
        const msgEl = document.getElementById('modalMessage');
        const cancelBtn = document.getElementById('modalCancel');
        const confirmBtn = document.getElementById('modalConfirm');
        
        if (titleEl) titleEl.textContent = title;
        if (msgEl) msgEl.textContent = message;

        // Если заголовок "Ошибка" — скрываем кнопку Отмена и меняем текст на "ОК"
        if (title === 'Ошибка') {
            cancelBtn.style.display = 'none';
            confirmBtn.textContent = 'ОК';
            confirmBtn.style.background = '#FF2A4B'; 
        } else {
            cancelBtn.style.display = 'block';
            confirmBtn.textContent = 'Удалить';
            confirmBtn.style.background = '#FF2A4B'; 
        }
        
        modalResolve = resolve;
        document.getElementById('customModal').classList.add('active');
    });
}

// --- КНОПКА "НАВЕРХ" ---
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    scrollTopBtn.addEventListener('mouseenter', () => {
        if (cursorDot) cursorDot.classList.add('hovering');
    });
    scrollTopBtn.addEventListener('mouseleave', () => {
        if (cursorDot) cursorDot.classList.remove('hovering');
    });
}

// --- БУРГЕР-МЕНЮ ---
const burgerBtn = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
if (burgerBtn && navLinks) {
    burgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// --- МОДАЛЬНОЕ ОКНО ДЛЯ ГАЛЕРЕИ ---
const galleryModal = document.createElement('div');
galleryModal.className = 'gallery-modal';
galleryModal.innerHTML = '<img src="" alt="Увеличенное изображение">';
document.body.appendChild(galleryModal);

const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
            galleryModal.querySelector('img').src = img.src;
            galleryModal.classList.add('active');
        }
    });
});

galleryModal.addEventListener('click', () => {
    galleryModal.classList.remove('active');
});

// --- МОДАЛЬНОЕ ОКНО "СВЯЗАТЬСЯ" ---
const contactOpenBtn = document.getElementById('contactOpenBtn');
const contactModal = document.getElementById('contactModal');
const contactCloseBtn = document.getElementById('contactCloseBtn');
const contactForm = document.getElementById('contactForm');

if (contactOpenBtn && contactModal) {
    // Открыть
    contactOpenBtn.addEventListener('click', () => {
        contactModal.classList.add('active');
    });
    
    // Закрыть по крестику
    if (contactCloseBtn) {
        contactCloseBtn.addEventListener('click', () => {
            contactModal.classList.remove('active');
        });
    }
    
    // Закрыть по клику на фон
    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) {
            contactModal.classList.remove('active');
        }
    });
}

// Отправка формы
// Отправка формы
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[name="name"]').value.trim();
        const email = contactForm.querySelector('input[name="email"]').value.trim();
        const message = contactForm.querySelector('textarea[name="message"]').value.trim();
        
        // Валидация
        if (!name || !email || !message) {
            await showCustomConfirm('Ошибка', 'Заполните все поля формы.');
            return;
        }
        
        // Меняем текст кнопки, чтобы показать, что идет отправка
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true;

        try {
            // Реальная отправка данных в Formspree
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                await showCustomConfirm('Успех', 'Сообщение отправлено!');
                contactForm.reset();
                contactModal.classList.remove('active');
            } else {
                await showCustomConfirm('Ошибка', 'Произошла ошибка при отправке. Попробуйте позже.');
            }
        } catch (error) {
            await showCustomConfirm('Ошибка', 'Ошибка сети. Проверьте подключение к интернету.');
        } finally {
            // Возвращаем кнопку в исходное состояние
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Делаем так, чтобы кастомный курсор реагировал на кнопку "Связаться"
if (contactOpenBtn) {
    contactOpenBtn.addEventListener('mouseenter', () => {
        if (cursorDot) cursorDot.classList.add('hovering');
    });
    contactOpenBtn.addEventListener('mouseleave', () => {
        if (cursorDot) cursorDot.classList.remove('hovering');
    });
}
/* ============================================================
   МОБИЛЬНЫЕ ДОПОЛНЕНИЯ (не меняет существующую логику)
   Добавить в КОНЕЦ script.js
   ============================================================ */

// --- 1. Отключаем кастомный курсор и частицы на тач-устройствах ---
const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

if (isTouchDevice) {
    // Прячем кастомный курсор
    if (cursorDot) cursorDot.style.display = 'none';
    // Возвращаем системный курсор
    document.body.style.cursor = 'auto';
    // Убираем обработчик mousemove для частиц (он бесполезен)
    // (переопределяем функцию-заглушкой — безопасно)
    createParticle = function () {};
}

// --- 2. Бургер-меню: закрытие по ссылке + смена иконки ---
if (burgerBtn && navLinks) {
    // Смена иконки при открытии/закрытии
    const updateBurgerIcon = () => {
        burgerBtn.textContent = navLinks.classList.contains('active') ? '✖' : '☰';
    };

    // Переопределяем существующий обработчик, добавляя смену иконки
    burgerBtn.addEventListener('click', updateBurgerIcon);

    // Закрытие меню при клике на любую ссылку
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            burgerBtn.textContent = '☰';
        });
    });

    // Закрытие меню при клике вне его (по фону)
    document.addEventListener('click', (e) => {
        if (!navLinks.classList.contains('active')) return;
        if (navLinks.contains(e.target) || burgerBtn.contains(e.target)) return;
        navLinks.classList.remove('active');
        burgerBtn.textContent = '☰';
    });

    // Закрытие при повороте экрана / ресайзе до десктопа
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            burgerBtn.textContent = '☰';
        }
    });
}

// --- 3. Улучшение showCustomConfirm для режима "Успех" ---
// Оборачиваем оригинальную функцию, не меняя её тело
const _origShowCustomConfirm = showCustomConfirm;

showCustomConfirm = function (title = 'Удалить комментарий?', message = '') {
    return new Promise((resolve) => {
        const titleEl = document.getElementById('modalTitle');
        const msgEl = document.getElementById('modalMessage');
        const cancelBtn = document.getElementById('modalCancel');
        const confirmBtn = document.getElementById('modalConfirm');

        if (titleEl) titleEl.textContent = title;
        if (msgEl) msgEl.textContent = message;

        if (title === 'Ошибка') {
            cancelBtn.style.display = 'none';
            confirmBtn.textContent = 'ОК';
            confirmBtn.style.background = '#FF2A4B';
        } else if (title === 'Успех') {
            // ⬅️ Новое: для успеха одна кнопка "ОК"
            cancelBtn.style.display = 'none';
            confirmBtn.textContent = 'ОК';
            confirmBtn.style.background = '#FF2A4B';
        } else {
            cancelBtn.style.display = 'block';
            confirmBtn.textContent = 'Удалить';
            confirmBtn.style.background = '#FF2A4B';
        }

        // Перехватываем resolve
        modalResolve = (val) => {
            // Восстанавливаем оригинальный обработчик кнопки
            resolve(val);
        };

        document.getElementById('customModal').classList.add('active');
    });
};