/*
 * Nhạc nền dùng chung cho cả 2 trang (index.html và love/love.html).
 * - Cố gắng phát ngay khi mở trang.
 * - Trình duyệt (nhất là iPhone/Safari) thường chặn tự phát có tiếng khi người dùng
 *   chưa chạm vào trang, nên nếu bị chặn thì nhạc sẽ phát ở lần chạm/click đầu tiên.
 * - Khi chuyển từ trang đầu sang trang thư, nhạc phát tiếp từ đúng đoạn đang nghe.
 */
(function () {
    var KEY = 'totinhcrush_music_time';
    var script = document.currentScript;
    var audio = new Audio(new URL('audio/nhac-nen.mp3', script.src).href);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.7;

    // phát tiếp từ vị trí đã nghe ở trang trước
    var resumeAt = 0;
    try { resumeAt = parseFloat(sessionStorage.getItem(KEY)) || 0; } catch (e) {}
    if (resumeAt > 0) {
        audio.addEventListener('loadedmetadata', function () {
            if (audio.duration && resumeAt < audio.duration) {
                audio.currentTime = resumeAt;
            }
        }, { once: true });
    }

    function saveTime() {
        try { sessionStorage.setItem(KEY, String(audio.currentTime || 0)); } catch (e) {}
    }
    audio.addEventListener('timeupdate', saveTime);
    window.addEventListener('pagehide', saveTime);

    // dòng gợi ý nhỏ, chỉ hiện khi trình duyệt chặn tự phát nhạc
    var hint = null;
    function showHint() {
        if (hint || !document.body) return;
        hint = document.createElement('div');
        hint.textContent = 'Chạm để bật nhạc 🎵';
        hint.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);' +
            'z-index:2147483647;padding:8px 16px;border-radius:20px;background:rgba(244,118,121,.92);' +
            'color:#fff;font:500 14px Roboto,Arial,sans-serif;pointer-events:none;' +
            'box-shadow:0 2px 8px rgba(0,0,0,.25);white-space:nowrap;';
        document.body.appendChild(hint);
    }
    function hideHint() {
        if (hint) { hint.remove(); hint = null; }
    }

    var wantPlay = true;       // người dùng chưa tắt gì, nên luôn muốn phát
    var gestureEvents = ['pointerup', 'touchend', 'click', 'keydown'];

    function removeGestureListeners() {
        gestureEvents.forEach(function (ev) {
            document.removeEventListener(ev, onGesture, true);
        });
    }
    function onGesture() {
        tryPlay();
    }
    function addGestureListeners() {
        gestureEvents.forEach(function (ev) {
            document.addEventListener(ev, onGesture, true);
        });
    }

    function tryPlay() {
        if (!wantPlay) return;
        var p = audio.play();
        if (p && p.then) {
            p.then(function () {
                removeGestureListeners();
                hideHint();
            }).catch(function () {
                // bị chặn tự phát -> đợi lần chạm đầu tiên
                removeGestureListeners();
                addGestureListeners();
                if (!document.hidden) showHint();
            });
        }
    }

    // tắt nhạc khi chuyển tab / khóa màn hình, bật lại khi quay về
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            audio.pause();
        } else {
            tryPlay();
        }
    });

    tryPlay();
})();
