// 九天华章 - 主要JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    
    // 初始化粒子系统
    initParticles();
    
    // 初始化打字机效果
    initTypewriter();
    
    // 初始化滚动动画
    initScrollAnimations();
    
    // 初始化导航滚动
    initSmoothScroll();
    
    // 初始化文字分割动画
    initTextSplitting();
    
    // 初始化鼠标跟随效果
    initMouseFollow();
});

// 粒子系统
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // 随机位置
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // 随机动画延迟
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
    
    container.appendChild(particle);
    
    // 动画结束后移除并重新创建粒子
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            createParticle(container);
        }
    }, 8000);
}

// 打字机效果
function initTypewriter() {
    const typedElement = document.getElementById('typed-text');
    if (!typedElement) return;
    
    const messages = [
        '于数字时代，谱写创新华章',
        '技术为笔，文化为墨',
        '传承千年智慧，引领科技未来',
        '融合传统美学，创造数字价值'
    ];
    
    let messageIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentMessage = messages[messageIndex];
        
        if (isDeleting) {
            typedElement.textContent = currentMessage.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedElement.textContent = currentMessage.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentMessage.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            messageIndex = (messageIndex + 1) % messages.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

// 滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // 观察服务卡片
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
    
    // 观察案例卡片
    const caseCards = document.querySelectorAll('.case-card');
    caseCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-50px)';
        card.style.transition = `all 0.8s ease ${index * 0.15}s`;
        observer.observe(card);
    });
    
    // 添加动画类时的样式
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) translateX(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// 平滑滚动
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // 考虑导航栏高度
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 文字分割动画
function initTextSplitting() {
    const splitElements = document.querySelectorAll('[data-splitting]');
    
    splitElements.forEach(element => {
        Splitting({ target: element, by: 'chars' });
        
        const chars = element.querySelectorAll('.char');
        chars.forEach((char, index) => {
            char.style.opacity = '0';
            char.style.transform = 'translateY(50px)';
            char.style.transition = `all 0.5s ease ${index * 0.05}s`;
        });
        
        // 当元素进入视窗时触发动画
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const chars = entry.target.querySelectorAll('.char');
                    chars.forEach(char => {
                        char.style.opacity = '1';
                        char.style.transform = 'translateY(0)';
                    });
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(element);
    });
}

// 鼠标跟随效果
function initMouseFollow() {
    const heroSection = document.querySelector('.hero-bg');
    if (!heroSection) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let particles = [];
    
    // 创建鼠标跟随粒子
    function createMouseParticle(x, y) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(200, 16, 46, 0.8)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.transition = 'all 1s ease-out';
        
        heroSection.appendChild(particle);
        
        // 粒子消散动画
        setTimeout(() => {
            particle.style.transform = 'scale(0)';
            particle.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1100);
    }
    
    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
        
        // 限制粒子创建频率
        if (Math.random() > 0.8) {
            createMouseParticle(mouseX, mouseY);
        }
    });
}

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(17, 24, 39, 0.95)';
        nav.style.backdropFilter = 'blur(20px)';
    } else {
        nav.style.background = 'rgba(17, 24, 39, 0.8)';
        nav.style.backdropFilter = 'blur(10px)';
    }
});

// 服务卡片悬停效果增强
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
        this.style.boxShadow = '0 25px 50px rgba(200, 16, 46, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'none';
    });
});

// 案例卡片点击效果
document.querySelectorAll('.case-card').forEach(card => {
    card.addEventListener('click', function() {
        // 添加点击波纹效果
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(200, 16, 46, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.marginLeft = '-50px';
        ripple.style.marginTop = '-50px';
        
        this.style.position = 'relative';
        this.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    });
});

// 添加波纹动画样式
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// 页面加载完成后的欢迎动画
window.addEventListener('load', function() {
    setTimeout(() => {
        const welcomeOverlay = document.createElement('div');
        welcomeOverlay.style.position = 'fixed';
        welcomeOverlay.style.top = '0';
        welcomeOverlay.style.left = '0';
        welcomeOverlay.style.width = '100%';
        welcomeOverlay.style.height = '100%';
        welcomeOverlay.style.background = 'linear-gradient(45deg, #1a1a2e, #c8102e)';
        welcomeOverlay.style.display = 'flex';
        welcomeOverlay.style.alignItems = 'center';
        welcomeOverlay.style.justifyContent = 'center';
        welcomeOverlay.style.zIndex = '9999';
        welcomeOverlay.style.opacity = '0';
        welcomeOverlay.style.transition = 'opacity 1s ease';
        
        const welcomeText = document.createElement('div');
        welcomeText.innerHTML = `
            <h1 class="text-6xl font-bold chinese-font text-white mb-4">九天华章</h1>
            <p class="text-xl text-gray-300">于数字时代，谱写创新华章</p>
        `;
        welcomeText.style.textAlign = 'center';
        
        welcomeOverlay.appendChild(welcomeText);
        document.body.appendChild(welcomeOverlay);
        
        // 淡入显示
        setTimeout(() => {
            welcomeOverlay.style.opacity = '1';
        }, 100);
        
        // 淡出移除
        setTimeout(() => {
            welcomeOverlay.style.opacity = '0';
            setTimeout(() => {
                if (welcomeOverlay.parentNode) {
                    welcomeOverlay.parentNode.removeChild(welcomeOverlay);
                }
            }, 1000);
        }, 2000);
    }, 500);
});

// 性能优化：节流函数
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 优化滚动性能
const optimizedScrollHandler = throttle(function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
}, 16); // 约60fps

window.addEventListener('scroll', optimizedScrollHandler);