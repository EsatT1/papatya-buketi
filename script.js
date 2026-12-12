(() => {
    const startBtn = document.getElementById('start-btn');
    const introScreen = document.getElementById('intro-screen');
    const scene = document.getElementById('scene');
    const messageBox = document.querySelector('.message-box');
    const canvas = document.getElementById('bouquet-canvas');
    const ctx = canvas.getContext('2d');
    const audio = document.getElementById('bg-music');
    const musicPill = document.querySelector('.music-pill');
    const musicToggleBtn = document.getElementById('music-toggle-btn');
    const musicToggleIcon = document.getElementById('music-toggle-icon');

    const START_TIME_SEC = 20;
    const END_TIME_SEC = 64; // 1.04

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = null;
    let startTime = null;
    let messageShown = false;
    let initialSeekDone = false;
    let hasStarted = false;

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const progressAt = (t, start, duration) => clamp01((t - start) / duration);
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeOutBack = (t) => {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };
    const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

    const stemsConfig = [
        { bottomX: -0.075, tieX: -0.022, topX: -0.30, topY: 0.56, width: 3.2, delay: 0.05 },
        { bottomX: -0.050, tieX: -0.015, topX: -0.20, topY: 0.44, width: 3.5, delay: 0.10 },
        { bottomX: -0.025, tieX: -0.008, topX: -0.10, topY: 0.34, width: 3.7, delay: 0.15 },
        { bottomX:  0.000, tieX:  0.000, topX:  0.00, topY: 0.28, width: 3.9, delay: 0.18 },
        { bottomX:  0.025, tieX:  0.008, topX:  0.10, topY: 0.35, width: 3.7, delay: 0.15 },
        { bottomX:  0.050, tieX:  0.015, topX:  0.20, topY: 0.45, width: 3.5, delay: 0.11 },
        { bottomX:  0.075, tieX:  0.022, topX:  0.30, topY: 0.57, width: 3.2, delay: 0.06 },
    ];

    const leavesConfig = [
        { x: -0.28, y: 0.56, angle: -0.85, scale: 0.88, delay: 0.42 },
        { x:  0.28, y: 0.57, angle:  0.85, scale: 0.88, delay: 0.45 },
        { x: -0.29, y: 0.51, angle: -0.82, scale: 1.02, delay: 0.50 },
        { x:  0.29, y: 0.51, angle:  0.82, scale: 1.02, delay: 0.53 },
        { x: -0.23, y: 0.41, angle: -0.64, scale: 1.05, delay: 0.58 },
        { x:  0.23, y: 0.41, angle:  0.64, scale: 1.05, delay: 0.61 },
        { x: -0.15, y: 0.31, angle: -0.42, scale: 1.00, delay: 0.66 },
        { x:  0.15, y: 0.31, angle:  0.42, scale: 1.00, delay: 0.69 },
        { x: -0.07, y: 0.24, angle: -0.20, scale: 0.95, delay: 0.72 },
        { x:  0.07, y: 0.24, angle:  0.20, scale: 0.95, delay: 0.75 },
        { x:  0.00, y: 0.21, angle:  0.00, scale: 0.98, delay: 0.78 },
        { x: -0.18, y: 0.53, angle: -0.72, scale: 0.85, delay: 0.62 },
        { x:  0.18, y: 0.53, angle:  0.72, scale: 0.85, delay: 0.65 },
        { x: -0.10, y: 0.45, angle: -0.45, scale: 0.82, delay: 0.70 },
        { x:  0.10, y: 0.45, angle:  0.45, scale: 0.82, delay: 0.73 },
    ];

    const whiteSprigsConfig = [
        { x: -0.28, y: 0.45, angle: -0.58, scale: 1.02, delay: 1.05 },
        { x: -0.17, y: 0.32, angle: -0.34, scale: 1.08, delay: 1.15 },
        { x: -0.06, y: 0.23, angle: -0.12, scale: 1.12, delay: 1.24 },
        { x:  0.07, y: 0.23, angle:  0.14, scale: 1.12, delay: 1.28 },
        { x:  0.18, y: 0.33, angle:  0.35, scale: 1.08, delay: 1.18 },
        { x:  0.28, y: 0.46, angle:  0.58, scale: 1.02, delay: 1.10 },
        { x: -0.22, y: 0.55, angle: -0.70, scale: 0.90, delay: 1.32 },
        { x:  0.23, y: 0.55, angle:  0.70, scale: 0.90, delay: 1.35 },
    ];

    const daisiesConfig = [
        { x: -0.14, y: 0.34, radius: 29, petals: 15, tilt: -0.18, delay: 1.95 },
        { x:  0.00, y: 0.29, radius: 32, petals: 16, tilt:  0.02, delay: 2.05 },
        { x:  0.14, y: 0.34, radius: 29, petals: 15, tilt:  0.18, delay: 2.15 },
        { x: -0.22, y: 0.45, radius: 30, petals: 15, tilt: -0.26, delay: 2.25 },
        { x: -0.08, y: 0.41, radius: 34, petals: 16, tilt: -0.08, delay: 2.35 },
        { x:  0.08, y: 0.41, radius: 34, petals: 16, tilt:  0.08, delay: 2.45 },
        { x:  0.22, y: 0.45, radius: 30, petals: 15, tilt:  0.26, delay: 2.55 },
        { x: -0.13, y: 0.52, radius: 31, petals: 15, tilt: -0.15, delay: 2.65 },
        { x:  0.13, y: 0.52, radius: 31, petals: 15, tilt:  0.15, delay: 2.72 },
        { x:  0.00, y: 0.50, radius: 36, petals: 18, tilt:  0.00, delay: 2.82 },
    ];

    const sparkles = Array.from({ length: 28 }, (_, i) => ({
        xSeed: ((i * 73) % 100) / 100,
        ySeed: ((i * 41) % 100) / 100,
        size: 1.3 + (i % 4) * 0.75,
        speed: 0.4 + (i % 5) * 0.14,
        phase: i * 0.7,
    }));

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const fallbackW = window.innerWidth - 36;
        const fallbackH = Math.max(240, window.innerHeight * 0.58);
        width = rect.width > 50 ? rect.width : Math.max(300, fallbackW);
        height = rect.height > 50 ? rect.height : fallbackH;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getBouquetMetrics() {
        const minSide = Math.min(width, height);
        const scale = Math.max(0.72, Math.min(1.25, minSide / 410));
        const cx = width * 0.5;
        const baseY = height * 0.91;
        const topY = height * 0.13;
        const spanY = Math.max(220, baseY - topY);
        const spanX = Math.min(width * 0.45, 215 * scale);
        const tieY = baseY - 0.22 * spanY;
        return { cx, baseY, tieY, spanY, spanX, scale };
    }

    function drawStem(m, stem, t, sway) {
        const p = easeOutCubic(progressAt(t, stem.delay, 1.1));
        if (p <= 0) return;

        const p0x = m.cx + stem.bottomX * m.spanX;
        const p0y = m.baseY;
        const p1x = m.cx + stem.tieX * m.spanX + sway * 3;
        const p1y = m.tieY;
        const p2x = m.cx + stem.topX * m.spanX + sway * 10;
        const p2y = m.baseY - (1 - stem.topY) * m.spanY;

        ctx.save();
        ctx.strokeStyle = '#5c8d49';
        ctx.lineWidth = stem.width * m.scale;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        const seg1 = clamp01(p / 0.45);
        if (seg1 > 0) {
            ctx.beginPath();
            ctx.moveTo(p0x, p0y);
            ctx.lineTo(p0x + (p1x - p0x) * seg1, p0y + (p1y - p0y) * seg1);
            ctx.stroke();
        }

        const seg2 = clamp01((p - 0.45) / 0.55);
        if (seg2 > 0) {
            const ctrlX = p1x + (p2x - p1x) * 0.25;
            const ctrlY = p1y - (p1y - p2y) * 0.62;

            const curEndX = (1 - seg2) * (1 - seg2) * p1x + 2 * (1 - seg2) * seg2 * ctrlX + seg2 * seg2 * p2x;
            const curEndY = (1 - seg2) * (1 - seg2) * p1y + 2 * (1 - seg2) * seg2 * ctrlY + seg2 * seg2 * p2y;
            const curCtrlX = (1 - seg2) * p1x + seg2 * ctrlX;
            const curCtrlY = (1 - seg2) * p1y + seg2 * ctrlY;

            ctx.beginPath();
            ctx.moveTo(p1x, p1y);
            ctx.quadraticCurveTo(curCtrlX, curCtrlY, curEndX, curEndY);
            ctx.stroke();
        }

        ctx.restore();
    }

    function drawLeaf(m, leaf, t, sway) {
        const p = easeOutBack(progressAt(t, leaf.delay, 0.65));
        if (p <= 0) return;

        const x = m.cx + leaf.x * m.spanX + sway * 8;
        const y = m.baseY - (1 - leaf.y) * m.spanY;
        const s = leaf.scale * m.scale * p;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(leaf.angle + sway * 0.04);
        ctx.scale(s, s);

        const grad = ctx.createLinearGradient(0, 0, 0, -36);
        grad.addColorStop(0, '#497738');
        grad.addColorStop(0.55, '#689d4e');
        grad.addColorStop(1, '#84b866');

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-13, -11, -11, -27, 0, -36);
        ctx.bezierCurveTo(11, -27, 13, -11, 0, 0);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.lineTo(0, -31);
        ctx.strokeStyle = 'rgba(235, 250, 220, 0.36)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.restore();
    }

    function drawWhiteSprig(m, sprig, t, sway) {
        const p = easeOutCubic(progressAt(t, sprig.delay, 0.85));
        if (p <= 0) return;

        const x = m.cx + sprig.x * m.spanX + sway * 9;
        const y = m.baseY - (1 - sprig.y) * m.spanY;
        const len = 44 * sprig.scale * m.scale * p;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(sprig.angle + sway * 0.05);

        ctx.beginPath();
        ctx.moveTo(0, 12 * m.scale);
        ctx.quadraticCurveTo(4 * m.scale, -len * 0.5, 0, -len);
        ctx.strokeStyle = 'rgba(186, 210, 172, 0.82)';
        ctx.lineWidth = 1.35 * m.scale;
        ctx.stroke();

        const blossoms = [
            { bx: -7, by: -len * 0.35, r: 3.2 },
            { bx:  7, by: -len * 0.48, r: 3.5 },
            { bx: -6, by: -len * 0.72, r: 3.7 },
            { bx:  6, by: -len * 0.82, r: 3.3 },
            { bx:  0, by: -len * 1.02, r: 4.0 },
        ];

        blossoms.forEach((b, idx) => {
            const bp = clamp01((p - idx * 0.12) / 0.35);
            if (bp <= 0) return;

            ctx.save();
            ctx.translate(b.bx * m.scale, b.by);
            ctx.scale(bp, bp);

            for (let k = 0; k < 5; k++) {
                const ang = (k * Math.PI * 2) / 5;
                ctx.beginPath();
                ctx.arc(Math.cos(ang) * b.r * 0.65, Math.sin(ang) * b.r * 0.65, b.r * 0.55, 0, Math.PI * 2);
                ctx.fillStyle = '#fffdf9';
                ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(0, 0, b.r * 0.35, 0, Math.PI * 2);
            ctx.fillStyle = '#f5c451';
            ctx.fill();
            ctx.restore();
        });

        ctx.restore();
    }

    function drawDaisy(m, daisy, t, sway) {
        const p = progressAt(t, daisy.delay, 1.0);
        if (p <= 0) return;

        const x = m.cx + daisy.x * m.spanX + sway * 10;
        const y = m.baseY - (1 - daisy.y) * m.spanY;
        const r = daisy.radius * m.scale;
        const budScale = easeOutBack(clamp01(p / 0.45));
        const petalOpen = easeOutCubic(clamp01((p - 0.15) / 0.85));

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(daisy.tilt + sway * 0.045);

        ctx.beginPath();
        ctx.arc(0, 3, r * 0.85 * budScale, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(24, 4, 10, 0.14)';
        ctx.fill();

        for (let i = 0; i < daisy.petals; i++) {
            const angle = (i * Math.PI * 2) / daisy.petals + (petalOpen - 1) * 0.22;
            const reach = r * (0.28 + 0.72 * petalOpen) * budScale;
            const petalW = (r * Math.PI / daisy.petals) * 0.88 * budScale;

            ctx.save();
            ctx.rotate(angle);

            const petalGrad = ctx.createLinearGradient(0, 0, reach, 0);
            petalGrad.addColorStop(0, '#efe6dc');
            petalGrad.addColorStop(0.5, '#fffdf9');
            petalGrad.addColorStop(1, '#fff4e4');

            ctx.beginPath();
            ctx.moveTo(r * 0.16 * budScale, 0);
            ctx.quadraticCurveTo(reach * 0.55, -petalW, reach, 0);
            ctx.quadraticCurveTo(reach * 0.55, petalW, r * 0.16 * budScale, 0);
            ctx.fillStyle = petalGrad;
            ctx.fill();

            ctx.restore();
        }

        const innerCount = Math.max(8, Math.floor(daisy.petals * 0.75));
        for (let i = 0; i < innerCount; i++) {
            const angle = (i * Math.PI * 2) / innerCount + Math.PI / innerCount;
            const reach = r * 0.80 * petalOpen * budScale;
            const petalW = (r * Math.PI / innerCount) * 0.72 * budScale;

            ctx.save();
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.moveTo(r * 0.18 * budScale, 0);
            ctx.quadraticCurveTo(reach * 0.55, -petalW, reach, 0);
            ctx.quadraticCurveTo(reach * 0.55, petalW, r * 0.18 * budScale, 0);
            ctx.fillStyle = 'rgba(255, 252, 246, 0.95)';
            ctx.fill();
            ctx.restore();
        }

        const centerR = r * 0.26 * easeOutBack(clamp01((p - 0.25) / 0.65));
        if (centerR > 0) {
            const centerGrad = ctx.createRadialGradient(-centerR * 0.25, -centerR * 0.25, centerR * 0.1, 0, 0, centerR);
            centerGrad.addColorStop(0, '#ffe07d');
            centerGrad.addColorStop(0.65, '#f2b729');
            centerGrad.addColorStop(1, '#c88412');

            ctx.beginPath();
            ctx.arc(0, 0, centerR, 0, Math.PI * 2);
            ctx.fillStyle = centerGrad;
            ctx.fill();

            ctx.fillStyle = 'rgba(120, 68, 4, 0.28)';
            for (let d = 0; d < 9; d++) {
                const da = d * 2.39996;
                const dr = Math.sqrt(d / 9) * centerR * 0.72;
                ctx.beginPath();
                ctx.arc(Math.cos(da) * dr, Math.sin(da) * dr, Math.max(0.9, centerR * 0.08), 0, Math.PI * 2);
                ctx.fill();
            }
        }

        ctx.restore();
    }

    function drawRibbon(m, t, sway) {
        const p = easeOutCubic(progressAt(t, 3.05, 0.8));
        if (p <= 0) return;

        const knotX = m.cx + sway * 3;
        const knotY = m.tieY;
        const s = m.scale * p;

        ctx.save();
        ctx.translate(knotX, knotY);
        ctx.scale(s, s);

        const ribbonFill = '#f4c7c9';
        const ribbonShade = '#d99fa3';

        ctx.beginPath();
        ctx.moveTo(-4, 2);
        ctx.quadraticCurveTo(-20, 22, -28 * p, 42 * p);
        ctx.lineTo(-17 * p, 45 * p);
        ctx.quadraticCurveTo(-10, 22, 0, 5);
        ctx.closePath();
        ctx.fillStyle = ribbonShade;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(4, 2);
        ctx.quadraticCurveTo(20, 22, 28 * p, 42 * p);
        ctx.lineTo(17 * p, 45 * p);
        ctx.quadraticCurveTo(10, 22, 0, 5);
        ctx.closePath();
        ctx.fillStyle = ribbonShade;
        ctx.fill();

        ctx.beginPath();
        ctx.roundRect(-13, -3.5, 26, 7, 3.5);
        ctx.fillStyle = ribbonShade;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-22, -16, -32, 7, 0, 2);
        ctx.fillStyle = ribbonFill;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(22, -16, 32, 7, 0, 2);
        ctx.fillStyle = ribbonFill;
        ctx.fill();

        ctx.beginPath();
        ctx.roundRect(-6.5, -5.5, 13, 11, 4);
        ctx.fillStyle = '#fbe3e4';
        ctx.fill();

        ctx.restore();
    }

    function drawSparkles(t) {
        sparkles.forEach((sp) => {
            const fadeIn = clamp01((t - 2.3) / 1.5);
            if (fadeIn <= 0) return;

            const cycle = ((t * sp.speed * 0.08) + sp.ySeed) % 1;
            const x = (sp.xSeed * width) + Math.sin(t * 1.4 + sp.phase) * 14;
            const y = height * (1 - cycle);
            const alpha = Math.sin(cycle * Math.PI) * 0.65 * fadeIn;

            ctx.save();
            ctx.globalAlpha = Math.max(0, alpha);
            ctx.beginPath();
            ctx.arc(x, y, sp.size, 0, Math.PI * 2);
            ctx.fillStyle = '#ffe9b0';
            ctx.fill();
            ctx.restore();
        });
    }

    function updateMusicUI(isPlaying) {
        if (!musicPill || !musicToggleIcon) return;
        if (isPlaying) {
            musicPill.classList.remove('paused');
            musicToggleIcon.textContent = '❚❚';
        } else {
            musicPill.classList.add('paused');
            musicToggleIcon.textContent = '▶';
        }
    }

    function seekToStartSegment() {
        if (!audio) return;
        try {
            audio.currentTime = START_TIME_SEC;
        } catch (_) {}
    }

    function enforceSegmentBounds() {
        if (!audio) return;
        if (audio.currentTime >= END_TIME_SEC) {
            seekToStartSegment();
        }
    }

    if (audio) {
        audio.addEventListener('timeupdate', enforceSegmentBounds);
        audio.addEventListener('play', () => {
            if (!initialSeekDone) {
                initialSeekDone = true;
                if (audio.currentTime < START_TIME_SEC - 0.5 || audio.currentTime >= END_TIME_SEC) {
                    seekToStartSegment();
                }
            }
            updateMusicUI(true);
        });
        audio.addEventListener('pause', () => updateMusicUI(false));
    }

    if (musicToggleBtn && audio) {
        musicToggleBtn.addEventListener('click', () => {
            if (audio.paused) {
                if (audio.currentTime < START_TIME_SEC || audio.currentTime >= END_TIME_SEC) {
                    seekToStartSegment();
                }
                audio.play().catch(() => {});
            } else {
                audio.pause();
            }
        });
    }

    function render(now) {
        if (!startTime) startTime = now;
        if (!width || !height) resizeCanvas();
        const elapsed = (now - startTime) / 1000;

        enforceSegmentBounds();

        if (elapsed >= 3.65 && !messageShown) {
            messageShown = true;
            messageBox.classList.add('visible');
        }

        ctx.clearRect(0, 0, width, height);

        const metrics = getBouquetMetrics();
        const sway = elapsed > 3.1 ? easeInOutSine((Math.sin(elapsed * 1.35) + 1) / 2) - 0.5 : 0;

        drawSparkles(elapsed);

        stemsConfig.forEach((stem) => drawStem(metrics, stem, elapsed, sway));
        leavesConfig.forEach((leaf) => drawLeaf(metrics, leaf, elapsed, sway));
        whiteSprigsConfig.forEach((sprig) => drawWhiteSprig(metrics, sprig, elapsed, sway));
        daisiesConfig.forEach((daisy) => drawDaisy(metrics, daisy, elapsed, sway));
        drawRibbon(metrics, elapsed, sway);

        animationId = requestAnimationFrame(render);
    }

    function startExperience() {
        if (hasStarted) return;
        hasStarted = true;

        introScreen.classList.add('fade-out');
        scene.classList.remove('hidden');
        scene.classList.add('started');

        initialSeekDone = false;
        if (audio) {
            audio.volume = 0.75;
            const startAudio = () => {
                seekToStartSegment();
                initialSeekDone = true;
                audio.play().then(() => {
                    if (Math.abs(audio.currentTime - START_TIME_SEC) > 1.5) {
                        seekToStartSegment();
                    }
                    updateMusicUI(true);
                }).catch(() => {
                    updateMusicUI(false);
                });
            };

            if (audio.readyState >= 1) {
                startAudio();
            } else {
                audio.addEventListener('loadedmetadata', startAudio, { once: true });
                audio.load();
            }
        }

        if (animationId) cancelAnimationFrame(animationId);
        startTime = null;
        messageShown = false;
        messageBox.classList.remove('visible');

        requestAnimationFrame(() => {
            resizeCanvas();
            animationId = requestAnimationFrame(render);
        });
    }

    startBtn.addEventListener('click', startExperience);
    window.addEventListener('resize', () => {
        if (!scene.classList.contains('hidden')) {
            resizeCanvas();
        }
    });
})();