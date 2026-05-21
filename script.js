/* ==========================================================================
   Stake Jump Master Landing Page - JavaScript Business Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const navToggleBtn = document.getElementById('nav-toggle-btn');
    const mainNavigation = document.getElementById('main-navigation');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggleBtn && mainNavigation) {
        navToggleBtn.addEventListener('click', () => {
            navToggleBtn.classList.toggle('active');
            mainNavigation.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggleBtn.classList.remove('active');
                mainNavigation.classList.remove('active');
            });
        });
    }

    // --- 2. Real-time Tournament Countdown ---
    const countdownTimer = document.getElementById('countdown-timer');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (countdownTimer) {
        const targetDateStr = countdownTimer.getAttribute('data-target-date') || '2026-05-22T12:00:00Z';
        const targetDate = new Date(targetDateStr).getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            // If the countdown is finished, transition to the LIVE state
            if (distance < 0) {
                clearInterval(countdownInterval);
                setTournamentLive();
                return;
            }

            // Time calculations
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Output the results with zero-padding
            if (daysEl) daysEl.innerText = String(days).padStart(2, '0');
            if (hoursEl) hoursEl.innerText = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.innerText = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.innerText = String(seconds).padStart(2, '0');
        };

        // Render live state when countdown expires
        const setTournamentLive = () => {
            countdownTimer.innerHTML = `
                <div class="countdown-live-wrapper">
                    <div class="live-badge">
                        <span class="live-dot"></span>
                        TORNEIO A DECORRER!
                    </div>
                    <a href="https://stake.com" target="_blank" class="btn btn-primary btn-lg btn-glow" style="margin-top: 15px;">
                        JOGAR AGORA E SUBIR NO RANKING
                    </a>
                </div>
            `;
            // Update section title above if it exists
            const sectionTitle = countdownTimer.previousElementSibling;
            if (sectionTitle && sectionTitle.classList.contains('section-title-sm')) {
                sectionTitle.innerText = "NÃO PERCAS TEMPO:";
                sectionTitle.style.color = "var(--accent-red)";
            }
        };

        // Run immediately and then start interval
        updateCountdown();
        const countdownInterval = setInterval(updateCountdown, 1000);
    }

    // --- 3. Clipboard Promocode Copy ---
    const copyBtn = document.getElementById('copy-btn');
    const promoCodeText = document.getElementById('promo-code-text');
    const copyTooltip = document.getElementById('copy-tooltip');

    if (copyBtn && promoCodeText) {
        copyBtn.addEventListener('click', () => {
            const code = promoCodeText.innerText || 'EXEMPLO';

            // Use Clipboard API with fallbacks
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code)
                    .then(() => showCopySuccess())
                    .catch(err => fallbackCopyText(code));
            } else {
                fallbackCopyText(code);
            }
        });

        const showCopySuccess = () => {
            copyBtn.classList.add('success');
            
            // Switch button text/state dynamically
            const copyTextEl = copyBtn.querySelector('.copy-text');
            if (copyTextEl) {
                const originalText = copyTextEl.innerText;
                copyTextEl.innerText = 'Copiado!';
                setTimeout(() => {
                    copyTextEl.innerText = originalText;
                }, 2000);
            }

            // Remove success class after 2 seconds to hide tooltip
            setTimeout(() => {
                copyBtn.classList.remove('success');
            }, 2000);
        };

        const fallbackCopyText = (text) => {
            // Fallback for older browsers or systems without secure clipboard contexts
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed'; // Avoid scrolling to bottom
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();

            try {
                const successful = document.execCommand('copy');
                if (successful) {
                    showCopySuccess();
                } else {
                    console.error('Falha ao copiar código usando fallback.');
                }
            } catch (err) {
                console.error('Erro no fallback de cópia:', err);
            }

            document.body.removeChild(textArea);
        };
    }
});
