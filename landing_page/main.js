document.addEventListener('DOMContentLoaded', () => {

    // === 1. Preloader (محاكاة إقلاع النظام) ===
    const preloader = document.getElementById('preloader');
    const progressBar = document.querySelector('.progress');
    const body = document.body;

    setTimeout(() => { progressBar.style.width = '70%'; }, 500);
    setTimeout(() => { progressBar.style.width = '100%'; }, 1500);

    setTimeout(() => {
        preloader.style.opacity = '0';
        body.classList.remove('loading');
        setTimeout(() => { preloader.style.display = 'none'; }, 500);
    }, 2000);

    // === 2. Custom Cursor ===
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        cursorOutline.animate({ left: `${posX}px`, top: `${posY}px` }, { duration: 500, fill: "forwards" });
    });

    // Hover Effects
    const interactables = document.querySelectorAll('a, button, .glass-card, .metric, .sec-card');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });

    // === 3. Scroll Animations (Reveal on Scroll) ===
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll('.glass-card, .pipeline-step, .split-side, .sec-card, .cap-visual, .detail-item, .ccie-layer, .terminal-window, .treasure-card, .ip-card, .org-card, .ev-step, .sos-card, .clinical-card, .scf-sub-card, .cib-card, .cib-evolution, .gits-card, .hcg-card, .slc-header, .pm-card, .invest-row, .roadmap-container, .grand-cta-box');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s cubic-bezier(0.5, 0, 0, 1) ${index * 0.1}s`; // Staggered delay
        observer.observe(el);
    });

    // === 4. Number Counters Animation (Hero Metrics) ===
    // Simple counter animation when hero loads
    const counters = document.querySelectorAll('.metric-val');
    setTimeout(() => {
        counters.forEach(counter => {
            const target = counter.innerText;
            // This is a simplified visual effect, meant to look like data stabilizing
            counter.animate([
                { opacity: 0, transform: 'scale(0.8)' },
                { opacity: 1, transform: 'scale(1)' }
            ], { duration: 1000, fill: 'forwards' });
        });
    }, 2200);

    // === Active Link Highlight ===
    const sections = document.querySelectorAll('section');
    const navLi = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (scrollY >= (section.offsetTop - 300)) {
                current = section.getAttribute('id');
            }
        });
        navLi.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // === SOS Role Switcher Logic ===
    const roleBtns = document.querySelectorAll('.role-btn');
    const chartLine = document.querySelector('.chart-line');
    const dashWidgets = {
        title: document.querySelector('.dash-widget.w-large h4'),
        invTitle: document.querySelectorAll('.dash-widget.w-small h4')[0],
        invVal: document.querySelector('.inv-counter'),
        actTitle: document.querySelectorAll('.dash-widget.w-small h4')[1]
    };

    const roleData = {
        owner: {
            title: "نمو الإيرادات (Revenue Growth)",
            invTitle: "حركة المخزون",
            invVal: "1,240,500 <span class='unit'>Op/Mo</span>",
            actTitle: "نشاط العيادات",
            lineColor: "linear-gradient(to top, rgba(37,99,235,0.2), transparent)",
            borderColor: "#3b82f6"
        },
        accountant: {
            title: "صافي الأرباح (Net Profit)",
            invTitle: "فواتير معلقة",
            invVal: "45 <span class='unit'>Invoice</span>",
            actTitle: "الامتثال الضريبي",
            lineColor: "linear-gradient(to top, rgba(16, 185, 129, 0.2), transparent)",
            borderColor: "#10b981"
        },
        pharmacist: {
            title: "مستويات المخزون (Stock Levels)",
            invTitle: "تنبيهات الصلاحية",
            invVal: "3 <span class='unit'>Expiring</span>",
            actTitle: "طلبات الصرف",
            lineColor: "linear-gradient(to top, rgba(245, 158, 11, 0.2), transparent)",
            borderColor: "#f59e0b"
        }
    };

    roleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            roleBtns.forEach(b => b.classList.remove('active'));
            // Add active class
            btn.classList.add('active');

            // Update Data
            const role = btn.getAttribute('data-role');
            const data = roleData[role];

            if (data) {
                // Animate transition (simple fade simulation)
                const dashBody = document.querySelector('.dash-body');
                dashBody.style.opacity = 0.5;

                setTimeout(() => {
                    if (dashWidgets.title) dashWidgets.title.textContent = data.title;
                    if (dashWidgets.invTitle) dashWidgets.invTitle.textContent = data.invTitle;
                    if (dashWidgets.invVal) dashWidgets.invVal.innerHTML = data.invVal;
                    if (dashWidgets.actTitle) dashWidgets.actTitle.textContent = data.actTitle;

                    if (chartLine) {
                        chartLine.style.background = data.lineColor;
                        chartLine.style.borderTopColor = data.borderColor;
                    }

                    dashBody.style.opacity = 1;
                }, 200);
            }
        });
    });

    // === CIB Particles Logic ===
    const cibContainer = document.getElementById('cib-particles');
    if (cibContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            // Random positions
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 5 + 2;
            const delay = Math.random() * 5;
            const duration = Math.random() * 10 + 10;

            particle.style.left = `${x}%`;
            particle.style.top = `${y}%`;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;

            cibContainer.appendChild(particle);
        }
    }

    // === Mega Counter Animation ===
    // We can reuse the intersection observer or create a simple one for this specific counter
    const megaCounter = document.querySelector('.mc-val.count-up');
    if (megaCounter) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = +megaCounter.getAttribute('data-target');
                    const duration = 2000;
                    const increment = target / (duration / 16);

                    let current = 0;
                    const updateCount = () => {
                        current += increment;
                        if (current < target) {
                            megaCounter.innerText = '+' + Math.ceil(current).toLocaleString();
                            requestAnimationFrame(updateCount);
                        } else {
                            megaCounter.innerText = '+' + target.toLocaleString();
                        }
                    };
                    updateCount();
                    obs.unobserve(entry.target);
                }
            });
        });
        obs.observe(megaCounter);
    }


    // === GITS Live Latency Simulator ===
    const latencyEl = document.querySelector('.hud-stat');
    if (latencyEl) {
        setInterval(() => {
            // Simulate realistic server latency fluctuation between 8ms and 24ms
            const jitter = Math.floor(Math.random() * 16) + 8;
            latencyEl.innerText = `Latency: ${jitter}ms`;

            // Occasionally spike to show "correction"
            if (Math.random() > 0.95) {
                latencyEl.style.color = '#f59e0b'; // Warn color
                setTimeout(() => latencyEl.style.color = '#10b981', 200);
            }
        }, 2000);
    }

    // --- Sovereign Partnership Modal Logic ---
    const modal = document.getElementById('partnership-modal');
    const ctaBtn = document.querySelector('.gold-cta-btn');
    const closeBtn = document.querySelector('.close-modal');
    const modalForm = document.querySelector('.modal-form');

    if (ctaBtn && modal) {
        ctaBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Lock scroll
        });

        const closeModal = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Unlock scroll
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        window.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        if (modalForm) {
            modalForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const submitBtn = modalForm.querySelector('button');
                submitBtn.textContent = '... جاري إرسال الطلب السيادي';
                submitBtn.disabled = true;

                setTimeout(() => {
                    const content = modal.querySelector('.modal-content');
                    if (content) {
                        content.innerHTML = `
                            <div style="text-align: center; padding: 40px;">
                                <i class="fa-solid fa-check-circle" style="font-size: 4rem; color: #d4af37; margin-bottom: 20px;"></i>
                                <h3 style="color: #0f172a;">تم استلام طلبكم بنجاح</h3>
                                <p style="color: #64748b;">سيتواصل معكم أحد المؤسسين خلال 48 ساعة لمراجعة الفرصة الاستراتيجية.</p>
                                <button onclick="location.reload()" style="background: #0f172a; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">إغلاق</button>
                            </div>
                        `;
                    }
                }, 2000);
            });
        }
    }

    // --- Sovereign Interaction Logic ---
    const sovereignNav = document.querySelector('.sovereign-nav');
    const readingProgress = document.querySelector('.reading-progress');
    const floatingCTA = document.getElementById('floatingCTA');
    const complianceBadges = document.querySelectorAll('.badge-item');

    window.addEventListener('scroll', () => {
        const scrollYVal = window.scrollY;
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollYVal / windowHeight) * 100;

        // 1. Reading Progress
        if (readingProgress) {
            readingProgress.style.width = `${scrollPercent}%`;
        }

        // 2. Header Shrink & Glass Intensity
        if (sovereignNav) {
            if (scrollYVal > 50) {
                sovereignNav.classList.add('scrolled');
            } else {
                sovereignNav.classList.remove('scrolled');
            }
        }

        // 3. Floating CTA Visibility (Appear after Hero)
        if (floatingCTA) {
            if (scrollYVal > 600) {
                floatingCTA.classList.add('visible');
            } else {
                floatingCTA.classList.remove('visible');
            }
        }
    });

    // 4. Sequential Compliance Badge Glow
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                complianceBadges.forEach((badge, index) => {
                    setTimeout(() => {
                        badge.classList.add('glow');
                    }, index * 400); // Sequential delay
                });
                footerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const footerNode = document.querySelector('.sovereign-footer');
    if (footerNode) footerObserver.observe(footerNode);

    // 5. Floating CTA Modal Trigger
    const floatingDemoBtn = document.getElementById('floatingDemoBtn');
    if (floatingDemoBtn && modal) {
        floatingDemoBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
});

