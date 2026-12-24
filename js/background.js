(function () {
  "use strict";
    function initializeNetworkBackground() {
        const canvas = document.getElementById('networkBackground');
        const context = canvas.getContext('2d');

        if (!context) {
            console.error('Unable to initialize the animated network background.');
            return;
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const maxConnectionDistance = 180;
        const codeSamples = [
            { text: 'const app = ready;', language: 'javascript' },
            { text: 'async function build()', language: 'javascript' },
            { text: 'return result;', language: 'javascript' },
            { text: 'items.map(item => item.name)', language: 'javascript' },
            { text: 'def create_app():', language: 'python' },
            { text: 'print("Hello, world")', language: 'python' },
            { text: 'for item in projects:', language: 'python' },
            { text: 'return {"status": "ok"}', language: 'python' },
            { text: '<main class="portfolio">', language: 'html' },
            { text: '<section id="projects">', language: 'html' },
            { text: '<button aria-label="Explore">', language: 'html' },
            { text: '</section>', language: 'html' },
            { text: 'display: grid;', language: 'css' },
            { text: 'gap: 1.25rem;', language: 'css' },
            { text: 'color: var(--primary);', language: 'css' },
            { text: '@media (max-width: 768px)', language: 'css' },
            { text: '0101 0010 1101', language: 'binary' },
            { text: '1010 1100 0101', language: 'binary' },
            { text: '0011 1010 0110', language: 'binary' },
            { text: '1101 0010 1001', language: 'binary' }
        ];
        const mobileCodeSamples = [
            { text: 'const', language: 'javascript' },
            { text: 'return', language: 'javascript' },
            { text: 'async', language: 'javascript' },
            { text: 'def()', language: 'python' },
            { text: 'print', language: 'python' },
            { text: 'for x', language: 'python' },
            { text: '<main>', language: 'html' },
            { text: '</div>', language: 'html' },
            { text: '<form>', language: 'html' },
            { text: 'grid', language: 'css' },
            { text: '@media', language: 'css' },
            { text: 'flex', language: 'css' },
            { text: '010101', language: 'binary' },
            { text: '101010', language: 'binary' }
        ];
        const languageOrder = ['javascript', 'python', 'html', 'css', 'binary'];
        let nodes = [];
        let codeParticles = [];
        let cosmicStars = [];
        let galaxies = [];
        let width = 0;
        let height = 0;
        let animationFrame = 0;
        let pointer = null;
        let sectionPulse = null;
        let lastPulseSide = 'right';

        function getCodeBandTop() {
            return height * (width <= 600 ? 0.86 : 0.79);
        }

        function encodeBinarySnippet(text) {
            const bits = Array.from(text, (character) => character.charCodeAt(0).toString(2).padStart(8, '0')).join('');
            return bits.slice(0, width <= 600 ? 6 : 16);
        }

        function resizeCanvas() {
            if (animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            }

            const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            const nodeCount = Math.min(100, Math.max(24, Math.round((width * height) / 11000)));
            nodes = Array.from({ length: nodeCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.36,
                vy: (Math.random() - 0.5) * 0.36
            }));

            const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
            const availableSamples = width <= 1000 ? mobileCodeSamples : codeSamples;
            const codeCount = width <= 600
                ? 8
                : Math.min(16, Math.max(12, Math.round((width * height) / 55000)));
            const codeBandTop = getCodeBandTop();
            codeParticles = Array.from({ length: codeCount }, (_, index) => {
                const sample = availableSamples[Math.floor(index * availableSamples.length / codeCount)];
                const size = 10.5 + Math.random() * 2.5;
                const side = index % 2 === 0 ? 'left' : 'right';
                const textWidth = sample.text.length * size * 0.62 + size;
                const edgeStart = side === 'left' ? 0 : width - edgeBandWidth;
                const edgeSpace = Math.max(0, edgeBandWidth - textWidth);

                return {
                    ...sample,
                    availableSamples,
                    binaryText: encodeBinarySnippet(sample.text),
                    x: edgeStart + Math.random() * edgeSpace,
                    y: codeBandTop + Math.random() * Math.max(0, height - codeBandTop - 14),
                    side,
                    textWidth,
                    nextLanguageChangeAt: performance.now() + 4000 + Math.random() * 2200,
                    pendingSample: null,
                    transitionStartedAt: 0,
                    transitionSampleApplied: false,
                    vx: (Math.random() - 0.5) * 0.18,
                    vy: (Math.random() - 0.5) * 0.18,
                    visibleChars: reducedMotion
                        ? sample.text.length
                        : sample.text.length * (0.45 + Math.random() * 0.5),
                    pauseFrames: 45 + Math.random() * 90,
                    opacity: 0.34 + Math.random() * 0.14,
                    size
                };
            });

            const starBandWidth = Math.min(260, Math.max(68, width * 0.19));
            const starCount = Math.min(48, Math.max(18, Math.round((width * height) / 36000)));
            cosmicStars = Array.from({ length: starCount }, (_, index) => {
                const isLeftStar = index % 2 === 0;
                return {
                    x: isLeftStar ? Math.random() * starBandWidth : width - Math.random() * starBandWidth,
                    y: Math.random() * height,
                    radius: 0.5 + Math.random() * 1.1,
                    opacity: 0.22 + Math.random() * 0.4,
                    phase: Math.random() * Math.PI * 2,
                    speed: 0.5 + Math.random() * 1.3,
                    colorIndex: index % 3
                };
            });

            const galaxyRadius = Math.min(72, Math.max(30, Math.min(width, height) * 0.085));
            galaxies = [
                { x: Math.max(galaxyRadius, width * 0.055), y: height * 0.28, radius: galaxyRadius, phase: 0.35, direction: 1 },
                { x: Math.min(width - galaxyRadius, width * 0.945), y: height * 0.72, radius: galaxyRadius * 0.82, phase: 1.8, direction: -1 }
            ];

            drawNetwork();
        }

        function drawNetwork() {
            const now = performance.now();
            context.clearRect(0, 0, width, height);
            const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
            const accentRgb = getComputedStyle(document.documentElement).getPropertyValue('--primary-rgb').trim();
            const endColor = getComputedStyle(document.documentElement).getPropertyValue('--palette-end-bright').trim()
                || getComputedStyle(document.documentElement).getPropertyValue('--palette-end').trim();
            const endRgb = getComputedStyle(document.documentElement).getPropertyValue('--palette-end-bright-rgb').trim()
                || getComputedStyle(document.documentElement).getPropertyValue('--palette-end-rgb').trim();
            const codeColors = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark'
                ? { javascript: endColor, python: accentColor, html: endColor, css: accentColor, binary: accentColor }
                : { javascript: accentColor, python: endColor, html: accentColor, css: endColor, binary: accentColor };
            const galaxyColors = [accentColor, endColor, accentColor];
            const codeBandTop = getCodeBandTop();
            const sectionPulseAge = sectionPulse ? now - sectionPulse.startedAt : Infinity;

            if (!reducedMotion && sectionPulseAge > 1500) {
                sectionPulse = null;
            }

            const sectionGlow = sectionPulse && sectionPulseAge < 1300
                ? 1 - sectionPulseAge / 1300
                : 0;
            galaxies.forEach((galaxy) => {
                const rotation = reducedMotion ? 0 : now * 0.000052 * galaxy.direction;
                const nebula = context.createRadialGradient(
                    galaxy.x, galaxy.y, 0,
                    galaxy.x, galaxy.y, galaxy.radius
                );
                nebula.addColorStop(0, `rgba(${accentRgb}, ${(document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 0.16 : 0.09})`);
                nebula.addColorStop(0.48, `rgba(${endRgb}, ${(document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 0.065 : 0.045})`);
                nebula.addColorStop(1, `rgba(${endRgb}, 0)`);
                context.globalAlpha = 1;
                context.fillStyle = nebula;
                context.fillRect(
                    galaxy.x - galaxy.radius,
                    galaxy.y - galaxy.radius,
                    galaxy.radius * 2,
                    galaxy.radius * 2
                );

                for (let arm = 0; arm < 2; arm += 1) {
                    for (let step = 1; step <= 20; step += 1) {
                        const progress = step / 20;
                        const angle = galaxy.phase + arm * Math.PI + progress * 4.6 + rotation;
                        const radius = progress * galaxy.radius * 0.78;
                        const x = galaxy.x + Math.cos(angle) * radius;
                        const y = galaxy.y + Math.sin(angle) * radius * 0.48;

                        context.globalAlpha = (0.11 + progress * 0.2) * (1 + sectionGlow * 0.65);
                        context.fillStyle = galaxyColors[arm];
                        context.beginPath();
                        context.arc(x, y, 0.55 + progress * 0.7, 0, Math.PI * 2);
                        context.fill();
                    }
                }

                context.globalAlpha = 0.22 + sectionGlow * 0.12;
                context.strokeStyle = galaxyColors[0];
                context.lineWidth = 1;
                context.beginPath();
                context.ellipse(
                    galaxy.x,
                    galaxy.y,
                    galaxy.radius * 0.88,
                    galaxy.radius * 0.3,
                    rotation,
                    0,
                    Math.PI * 2
                );
                context.stroke();

                const planetAngle = galaxy.phase + (reducedMotion ? 0 : now * 0.00030 * galaxy.direction);
                context.globalAlpha = 0.75 + sectionGlow * 0.2;
                context.fillStyle = galaxyColors[0];
                context.shadowColor = galaxyColors[0];
                context.shadowBlur = 10;
                context.beginPath();
                context.arc(
                    galaxy.x + Math.cos(planetAngle) * galaxy.radius * 0.88,
                    galaxy.y + Math.sin(planetAngle) * galaxy.radius * 0.3,
                    2,
                    0,
                    Math.PI * 2
                );
                context.fill();
                context.shadowBlur = 0;
            });

            cosmicStars.forEach((star) => {
                const twinkle = reducedMotion
                    ? 0.65
                    : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(now * 0.001 * star.speed + star.phase));
                context.globalAlpha = star.opacity * twinkle * (1 + sectionGlow * 0.45);
                context.fillStyle = galaxyColors[star.colorIndex];
                context.beginPath();
                context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                context.fill();

                if (star.radius > 1.25) {
                    context.globalAlpha *= 0.4;
                    context.strokeStyle = galaxyColors[star.colorIndex];
                    context.beginPath();
                    context.moveTo(star.x - star.radius * 2, star.y);
                    context.lineTo(star.x + star.radius * 2, star.y);
                    context.moveTo(star.x, star.y - star.radius * 2);
                    context.lineTo(star.x, star.y + star.radius * 2);
                    context.stroke();
                }
            });

            context.fillStyle = accentColor;
            context.strokeStyle = accentColor;
            context.lineWidth = 1.2;

            nodes.forEach((node, index) => {
                if (!reducedMotion) {
                    node.x += node.vx;
                    node.y += node.vy;

                    if (node.x < 0 || node.x > width) node.vx *= -1;
                    if (node.y < 0 || node.y > height) node.vy *= -1;
                }

                for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
                    const other = nodes[otherIndex];
                    const distance = Math.hypot(node.x - other.x, node.y - other.y);

                    if (distance < maxConnectionDistance) {
                        context.globalAlpha = (1 - distance / maxConnectionDistance) * 0.4 + 0.06;
                        context.beginPath();
                        context.moveTo(node.x, node.y);
                        context.lineTo(other.x, other.y);
                        context.stroke();
                    }
                }

                context.globalAlpha = 0.85;
                context.beginPath();
                context.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
                context.fill();
            });

            let hoveredCodeParticle = null;
            codeParticles.forEach((particle, index) => {
                let languageOpacity = 1;

                if (!reducedMotion) {
                    if (!particle.pendingSample && now >= particle.nextLanguageChangeAt) {
                        const languageIndex = languageOrder.indexOf(particle.language);
                        const nextLanguage = languageOrder[(languageIndex + 1) % languageOrder.length];
                        const nextSamples = particle.availableSamples.filter((sample) => sample.language === nextLanguage);

                        if (nextSamples.length) {
                            particle.pendingSample = nextSamples[Math.floor(Math.random() * nextSamples.length)];
                            particle.transitionStartedAt = now;
                            particle.transitionSampleApplied = false;
                        }
                    }

                    if (particle.pendingSample) {
                        const transitionAge = now - particle.transitionStartedAt;
                        const fadeDuration = 240;

                        if (transitionAge < fadeDuration) {
                            languageOpacity = 1 - transitionAge / fadeDuration;
                        } else {
                            if (!particle.transitionSampleApplied) {
                                particle.text = particle.pendingSample.text;
                                particle.language = particle.pendingSample.language;
                                particle.binaryText = encodeBinarySnippet(particle.text);
                                particle.visibleChars = 0;
                                particle.pauseFrames = 0;
                                particle.textWidth = particle.text.length * particle.size * 0.62 + particle.size;
                                particle.nextLanguageChangeAt = now + 5300 + Math.random() * 2200;
                                particle.transitionSampleApplied = true;

                                const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
                                const minX = particle.side === 'left' ? 0 : width - edgeBandWidth;
                                const maxX = Math.max(minX, (particle.side === 'left' ? edgeBandWidth : width) - particle.textWidth);
                                particle.x = Math.min(maxX, Math.max(minX, particle.x));
                            }

                            languageOpacity = Math.min(1, (transitionAge - fadeDuration) / fadeDuration);
                            if (transitionAge >= fadeDuration * 2) {
                                particle.pendingSample = null;
                                particle.transitionSampleApplied = false;
                            }
                        }
                    }

                    const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
                    const minX = particle.side === 'left' ? 0 : width - edgeBandWidth;
                    const maxX = (particle.side === 'left' ? edgeBandWidth : width) - particle.textWidth;
                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    if (particle.x < minX || particle.x > maxX) {
                        particle.x = Math.min(maxX, Math.max(minX, particle.x));
                        particle.vx *= -1;
                    }
                    if (particle.y < codeBandTop) particle.y = height + 12;
                    if (particle.y > height + 12) particle.y = codeBandTop;

                    if (sectionPulse && sectionPulseAge < 500) {
                        const bandHeight = height - codeBandTop;
                        const targetY = codeBandTop + bandHeight * 0.5
                            + ((index % 5) - 2) * Math.min(18, bandHeight * 0.12);
                        particle.y += (targetY - particle.y) * 0.06;
                    }

                    if (particle.visibleChars < particle.text.length) {
                        particle.visibleChars = Math.min(particle.text.length, particle.visibleChars + 0.09);
                    } else if (particle.pauseFrames > 0) {
                        particle.pauseFrames -= 1;
                    } else {
                        particle.visibleChars = 0;
                        particle.pauseFrames = 45 + Math.random() * 90;
                    }
                }

                let visibleText = particle.text.slice(0, Math.floor(particle.visibleChars));
                let showBinaryNodes = false;
                const pointerOverCode = !hoveredCodeParticle
                    && pointer
                    && pointer.x >= particle.x - 4
                    && pointer.x <= particle.x + Math.max(
                        particle.textWidth,
                        particle.binaryText.length * particle.size * 0.62 + particle.size
                    )
                    && pointer.y >= particle.y - particle.size * 1.25
                    && pointer.y <= particle.y + particle.size * 0.25;
                const projectTransformation = sectionPulse?.id === 'projects'
                    && particle.language === 'binary'
                    && sectionPulseAge < 1400
                    && !reducedMotion;

                if (projectTransformation) {
                    if (sectionPulseAge < 450) {
                        visibleText = particle.text;
                    } else if (sectionPulseAge < 900) {
                        visibleText = '';
                        showBinaryNodes = true;
                    } else {
                        visibleText = width <= 1000 ? '<proj>' : '</project>';
                    }
                }

                if (pointerOverCode) {
                    visibleText = particle.binaryText;
                    showBinaryNodes = false;
                    hoveredCodeParticle = {
                        particle,
                        text: particle.binaryText,
                        opacity: Math.min(0.9, particle.opacity + 0.28)
                    };
                }

                const typing = !reducedMotion && !pointerOverCode && particle.visibleChars < particle.text.length;
                const caret = typing && !projectTransformation && !pointerOverCode && Math.floor(now / 450) % 2 === 0 ? '|' : '';

                if (showBinaryNodes) {
                    const nodeX = particle.x + particle.textWidth * 0.5;
                    const nodeY = particle.y - 5;
                    context.globalAlpha = particle.opacity * languageOpacity * 1.8;
                    context.strokeStyle = codeColors.binary;
                    context.fillStyle = codeColors.binary;
                    context.beginPath();
                    context.moveTo(nodeX - 7, nodeY);
                    context.lineTo(nodeX, nodeY - 5);
                    context.lineTo(nodeX + 7, nodeY);
                    context.stroke();
                    [nodeX - 7, nodeX, nodeX + 7].forEach((x, nodeIndex) => {
                        context.beginPath();
                        context.arc(x, nodeY - (nodeIndex === 1 ? 5 : 0), 1.8, 0, Math.PI * 2);
                        context.fill();
                    });
                    context.strokeStyle = accentColor;
                    context.fillStyle = accentColor;
                }

                context.globalAlpha = pointerOverCode
                    ? Math.min(0.9, particle.opacity + 0.28)
                    : particle.opacity * languageOpacity;
                context.fillStyle = codeColors[pointerOverCode ? 'binary' : particle.language];
                context.font = `500 ${particle.size}px ui-monospace, SFMono-Regular, Consolas, monospace`;
                context.shadowColor = context.fillStyle;
                context.shadowBlur = pointerOverCode ? 9 : 5;
                if (!pointerOverCode && (visibleText || caret)) {
                    context.fillText(`${visibleText}${caret}`, particle.x, particle.y);
                }
                context.shadowBlur = 0;
            });

            if (sectionPulse && (reducedMotion || sectionPulseAge < 1500)) {
                const sectionTag = width <= 1000
                    ? `#${sectionPulse.id.slice(0, 4)}`
                    : `<${sectionPulse.id}>`;
                const visibleLength = reducedMotion
                    ? sectionTag.length
                    : Math.min(sectionTag.length, Math.floor(sectionPulseAge / 55));
                const visibleTag = sectionTag.slice(0, visibleLength);
                const fade = reducedMotion
                    ? 0.28
                    : Math.min(1, sectionPulseAge / 180) * Math.max(0, 1 - Math.max(0, sectionPulseAge - 900) / 600) * 0.45;

                context.font = '600 12px ui-monospace, SFMono-Regular, Consolas, monospace';
                context.globalAlpha = fade;
                context.fillStyle = codeColors.css;
                context.shadowColor = context.fillStyle;
                context.shadowBlur = 5;
                const tagX = sectionPulse.side === 'left' ? 8 : width - context.measureText(sectionTag).width - 8;
                context.fillText(visibleTag, tagX, height - 14);
                context.shadowBlur = 0;
            }

            if (pointer) {
                const pointerNetworkRadius = 240;
                const nearbyNodes = nodes
                    .map((node) => ({
                        node,
                        distance: Math.hypot(node.x - pointer.x, node.y - pointer.y)
                    }))
                    .filter(({ distance }) => distance < pointerNetworkRadius);

                context.save();
                context.lineCap = 'round';
                context.strokeStyle = galaxyColors[0];
                context.fillStyle = galaxyColors[0];
                context.shadowColor = galaxyColors[0];

                nearbyNodes.forEach(({ node, distance }) => {
                    const strength = 1 - distance / pointerNetworkRadius;
                    context.globalAlpha = 0.22 + strength * 0.58;
                    context.lineWidth = 0.8 + strength * 1.1;
                    context.shadowBlur = 3 + strength * 8;
                    context.beginPath();
                    context.moveTo(node.x, node.y);
                    context.lineTo(pointer.x, pointer.y);
                    context.stroke();

                    if (distance < 125) {
                        context.globalAlpha = 0.35 + strength * 0.5;
                        context.beginPath();
                        context.arc(node.x, node.y, 1.4 + strength * 1.2, 0, Math.PI * 2);
                        context.fill();
                    }
                });

                nearbyNodes.forEach((first, index) => {
                    nearbyNodes.slice(index + 1).forEach((second) => {
                        const distance = Math.hypot(first.node.x - second.node.x, first.node.y - second.node.y);
                        if (distance >= 125) return;

                        const strength = Math.min(
                            1 - first.distance / pointerNetworkRadius,
                            1 - second.distance / pointerNetworkRadius
                        );
                        context.globalAlpha = strength * 0.24;
                        context.lineWidth = 0.65;
                        context.shadowBlur = 2;
                        context.beginPath();
                        context.moveTo(first.node.x, first.node.y);
                        context.lineTo(second.node.x, second.node.y);
                        context.stroke();
                    });
                });

                context.globalAlpha = 1;
                context.shadowBlur = 14;
                context.beginPath();
                context.arc(pointer.x, pointer.y, 2.6, 0, Math.PI * 2);
                context.fill();
                context.restore();
            }

            if (hoveredCodeParticle) {
                context.save();
                context.globalAlpha = hoveredCodeParticle.opacity;
                context.fillStyle = codeColors.binary;
                context.font = `600 ${hoveredCodeParticle.particle.size}px ui-monospace, SFMono-Regular, Consolas, monospace`;
                context.shadowColor = context.fillStyle;
                context.shadowBlur = 10;
                context.fillText(
                    hoveredCodeParticle.text,
                    hoveredCodeParticle.particle.x,
                    hoveredCodeParticle.particle.y
                );
                context.restore();
            }

            context.globalAlpha = 1;

            if (!reducedMotion && !document.hidden) {
                animationFrame = window.requestAnimationFrame(drawNetwork);
            }
        }

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('pointermove', (event) => {
            if (event.pointerType === 'touch') return;

            pointer = { x: event.clientX, y: event.clientY };
            if (reducedMotion) drawNetwork();
        });
        window.addEventListener('pointerleave', () => {
            pointer = null;
            if (reducedMotion) drawNetwork();
        });
        window.addEventListener('portfolio:sectionchange', (event) => {
            const sectionId = event.detail?.sectionId;
            if (!sectionId) return;

            lastPulseSide = lastPulseSide === 'left' ? 'right' : 'left';
            sectionPulse = { id: sectionId, side: lastPulseSide, startedAt: performance.now() };
            if (reducedMotion) drawNetwork();
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            } else if (!document.hidden && !reducedMotion && !animationFrame) {
                animationFrame = window.requestAnimationFrame(drawNetwork);
            }
        });

        if (reducedMotion) {
            new MutationObserver(drawNetwork).observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['data-theme', 'data-palette']
            });
        }

        resizeCanvas();
    }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeNetworkBackground);
  } else {
    initializeNetworkBackground();
  }
})();
