/* ========================================
   STRATEGYAI - Generator JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
    initGenerator();
    checkUrlParams();
});

let currentStep = 1;
const totalSteps = 4;
const formData = {};

function initGenerator() {
    const form = document.getElementById('generatorForm');

    // Next step buttons
    const nextBtns = document.querySelectorAll('.next-step');
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateCurrentStep()) {
                saveStepData();
                if (currentStep === 3) {
                    // Last input step - start generating
                    startGeneration();
                } else {
                    goToStep(currentStep + 1);
                }
            }
        });
    });

    // Previous step buttons
    const prevBtns = document.querySelectorAll('.prev-step');
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            goToStep(currentStep - 1);
        });
    });

    // Download buttons
    const downloadFreeBtn = document.getElementById('downloadFree');
    const orderPremiumBtn = document.getElementById('orderPremium');
    const contactImplementation = document.getElementById('contactImplementation');

    if (downloadFreeBtn) {
        downloadFreeBtn.addEventListener('click', () => downloadPlan('free'));
    }

    if (orderPremiumBtn) {
        orderPremiumBtn.addEventListener('click', () => downloadPlan('premium'));
    }

    if (contactImplementation) {
        contactImplementation.addEventListener('click', (e) => {
            e.preventDefault();
            downloadPlan('implementation');
        });
    }
}

function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const email = urlParams.get('email');

    if (email) {
        const emailInput = document.getElementById('downloadEmail');
        if (emailInput) {
            emailInput.value = email;
        }
    }
}

function goToStep(step) {
    if (step < 1 || step > totalSteps) return;

    // Update current step
    currentStep = step;

    // Update form steps visibility
    const formSteps = document.querySelectorAll('.form-step');
    formSteps.forEach((s, index) => {
        s.classList.toggle('active', index + 1 === step);
    });

    // Update progress bar
    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = `${(step / totalSteps) * 100}%`;

    // Update progress steps
    const progressSteps = document.querySelectorAll('.progress-step');
    progressSteps.forEach((s, index) => {
        const stepNum = index + 1;
        s.classList.toggle('active', stepNum === step);
        s.classList.toggle('completed', stepNum < step);
    });

    // Scroll to top of form
    document.querySelector('.generator-main').scrollIntoView({ behavior: 'smooth' });
}

function validateCurrentStep() {
    const currentStepEl = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const requiredInputs = currentStepEl.querySelectorAll('[required]');
    let isValid = true;

    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            showInputError(input, 'Este campo es obligatorio');
        } else {
            input.classList.remove('error');
            removeInputError(input);
        }
    });

    // Step 2: Check at least one goal is selected
    if (currentStep === 2) {
        const goals = document.querySelectorAll('input[name="goals"]:checked');
        if (goals.length === 0) {
            isValid = false;
            showNotification('Por favor, selecciona al menos un objetivo', 'error');
        }
    }

    return isValid;
}

function showInputError(input, message) {
    let errorEl = input.parentNode.querySelector('.input-error');
    if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'input-error';
        errorEl.style.cssText = 'color: #ef4444; font-size: 0.75rem; margin-top: 0.25rem; display: block;';
        input.parentNode.appendChild(errorEl);
    }
    errorEl.textContent = message;
    input.style.borderColor = '#ef4444';
}

function removeInputError(input) {
    const errorEl = input.parentNode.querySelector('.input-error');
    if (errorEl) errorEl.remove();
    input.style.borderColor = '';
}

function saveStepData() {
    switch (currentStep) {
        case 1:
            formData.businessName = document.getElementById('businessName').value;
            formData.businessSector = document.getElementById('businessSector').value;
            formData.businessLocation = document.getElementById('businessLocation').value;
            formData.businessSize = document.getElementById('businessSize').value;
            formData.businessDescription = document.getElementById('businessDescription').value;
            break;
        case 2:
            formData.goals = Array.from(document.querySelectorAll('input[name="goals"]:checked')).map(i => i.value);
            formData.mainGoal = document.getElementById('mainGoal').value;
            break;
        case 3:
            formData.budget = document.getElementById('budget').value;
            formData.timeAvailable = document.getElementById('timeAvailable').value;
            formData.channels = Array.from(document.querySelectorAll('input[name="channels"]:checked')).map(i => i.value);
            formData.competitors = document.getElementById('competitors').value;
            break;
    }

    // Save to localStorage for persistence
    localStorage.setItem('strategyai_form', JSON.stringify(formData));
}

async function startGeneration() {
    goToStep(4);

    const generatingState = document.getElementById('generatingState');
    const resultsState = document.getElementById('resultsState');
    const taskItems = document.querySelectorAll('.task-item');
    const statusEl = document.getElementById('generatingStatus');

    generatingState.style.display = 'block';
    resultsState.classList.add('hidden');

    const tasks = [
        { text: 'Analizando tu sector y ubicación', delay: 1500 },
        { text: 'Estudiando tendencias de mercado', delay: 2000 },
        { text: 'Diseñando estrategia de canales', delay: 2500 },
        { text: 'Creando calendario de acciones', delay: 2000 },
        { text: 'Generando tu plan personalizado', delay: 1500 }
    ];

    // Animate tasks
    for (let i = 0; i < tasks.length; i++) {
        taskItems[i].classList.add('active');
        taskItems[i].querySelector('.task-icon').textContent = '⚡';
        statusEl.textContent = tasks[i].text + '...';

        await delay(tasks[i].delay);

        taskItems[i].classList.remove('active');
        taskItems[i].classList.add('completed');
        taskItems[i].querySelector('.task-icon').textContent = '✅';
    }

    // Show results
    await delay(500);
    generatingState.style.display = 'none';
    resultsState.classList.remove('hidden');

    // Populate results
    populateResults();
}

function populateResults() {
    document.getElementById('resultBusinessName').textContent = formData.businessName || 'tu negocio';

    // Sector name mapping
    const sectorNames = {
        'salud': 'Salud y bienestar',
        'retail': 'Comercio minorista',
        'hosteleria': 'Hostelería',
        'servicios-profesionales': 'Servicios profesionales',
        'tecnologia': 'Tecnología',
        'educacion': 'Educación',
        'inmobiliaria': 'Inmobiliaria',
        'turismo': 'Turismo',
        'belleza': 'Belleza y estética',
        'automocion': 'Automoción',
        'construccion': 'Construcción',
        'ecommerce': 'E-commerce',
        'fitness': 'Fitness',
        'legal': 'Servicios legales',
        'finanzas': 'Finanzas',
        'otro': 'Otro'
    };

    document.getElementById('resultSector').textContent = sectorNames[formData.businessSector] || formData.businessSector;

    // Location formatting
    const location = formData.businessLocation?.replace(/-/g, ' ');
    document.getElementById('resultLocation').textContent = location ?
        location.charAt(0).toUpperCase() + location.slice(1) : '-';

    // Budget formatting
    const budgetNames = {
        '0-100': '0€ - 100€/mes',
        '100-300': '100€ - 300€/mes',
        '300-500': '300€ - 500€/mes',
        '500-1000': '500€ - 1.000€/mes',
        '1000-2000': '1.000€ - 2.000€/mes',
        '2000+': '+2.000€/mes'
    };
    document.getElementById('resultBudget').textContent = budgetNames[formData.budget] || formData.budget;

    // Recommended channels based on goals and sector
    const recommendedChannels = getRecommendedChannels();
    document.getElementById('resultChannels').textContent = recommendedChannels.join(', ');

    // Pre-fill email if available
    const urlParams = new URLSearchParams(window.location.search);
    const email = urlParams.get('email');
    if (email) {
        document.getElementById('downloadEmail').value = email;
    }
}

function getRecommendedChannels() {
    const channels = [];
    const sector = formData.businessSector;
    const goals = formData.goals || [];

    // Base recommendations by sector
    const sectorChannels = {
        'salud': ['Google Business', 'Instagram', 'SEO Local'],
        'retail': ['Instagram', 'Facebook', 'Google Ads'],
        'hosteleria': ['Instagram', 'Google Business', 'TripAdvisor'],
        'servicios-profesionales': ['LinkedIn', 'SEO', 'Google Ads'],
        'tecnologia': ['LinkedIn', 'Content Marketing', 'SEO'],
        'educacion': ['Facebook', 'Instagram', 'Email'],
        'inmobiliaria': ['Portales inmobiliarios', 'Google Ads', 'Instagram'],
        'turismo': ['Instagram', 'SEO', 'Google Ads'],
        'belleza': ['Instagram', 'Google Business', 'TikTok'],
        'automocion': ['Google Ads', 'SEO', 'YouTube'],
        'construccion': ['SEO Local', 'Google Business', 'Facebook'],
        'ecommerce': ['Google Shopping', 'Instagram', 'Email'],
        'fitness': ['Instagram', 'TikTok', 'YouTube'],
        'legal': ['SEO', 'Google Ads', 'LinkedIn'],
        'finanzas': ['LinkedIn', 'SEO', 'Email']
    };

    if (sectorChannels[sector]) {
        channels.push(...sectorChannels[sector]);
    } else {
        channels.push('Instagram', 'Google Business', 'SEO');
    }

    // Limit to 3 channels
    return channels.slice(0, 3);
}

async function downloadPlan(type) {
    const emailInput = document.getElementById('downloadEmail');
    const email = emailInput.value;

    if (!email || !isValidEmail(email)) {
        showInputError(emailInput, 'Introduce un email válido');
        emailInput.focus();
        return;
    }

    formData.email = email;
    formData.planType = type;

    const btn = type === 'free' ? document.getElementById('downloadFree') :
        type === 'premium' ? document.getElementById('orderPremium') : null;

    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="loading-spinner"></span> Procesando...';
        btn.disabled = true;

        // Add spinner styles if not exists
        addSpinnerStyles();

        // Simulate API call
        await delay(2000);

        btn.innerHTML = originalText;
        btn.disabled = false;
    }

    if (type === 'implementation') {
        // Show implementation contact form/modal
        showSuccessModal(email, 'implementation');
        return;
    }

    if (type === 'premium') {
        // Redirect to payment
        showNotification('Redirigiendo al pago...', 'info');
        // In production: window.location.href = '/checkout?plan=premium&email=' + encodeURIComponent(email);
        await delay(1500);
        showSuccessModal(email, 'premium');
        return;
    }

    // Free download
    showSuccessModal(email, 'free');

    // Generate and download PDF (simulated)
    generatePDF();
}

function generatePDF() {
    // In a real implementation, this would generate an actual PDF
    // For now, we'll create a simple text file as demonstration

    const planContent = `
===========================================
PLAN DE MARKETING ESTRATÉGICO
Generado por StrategyAI
===========================================

DATOS DEL NEGOCIO
-----------------
Nombre: ${formData.businessName}
Sector: ${formData.businessSector}
Ubicación: ${formData.businessLocation}
Tamaño: ${formData.businessSize}

OBJETIVOS
---------
${formData.goals?.join(', ')}

Objetivo principal:
${formData.mainGoal}

RECURSOS DISPONIBLES
-------------------
Presupuesto: ${formData.budget}
Tiempo disponible: ${formData.timeAvailable}
Canales actuales: ${formData.channels?.join(', ')}

ESTRATEGIA RECOMENDADA
---------------------
Basándonos en tu sector (${formData.businessSector}) y ubicación (${formData.businessLocation}), 
recomendamos centrarte en los siguientes canales:

${getRecommendedChannels().map((ch, i) => `${i + 1}. ${ch}`).join('\n')}

CALENDARIO DE ACCIONES (3 MESES)
-------------------------------

MES 1: FUNDAMENTOS
- Optimizar presencia en Google Business
- Crear/actualizar perfiles en redes sociales
- Definir identidad visual coherente
- Configurar herramientas de analítica

MES 2: CONTENIDO
- Crear calendario de contenidos
- Publicar contenido regularmente (3-5/semana)
- Iniciar campañas de email marketing
- Implementar estrategia SEO básica

MES 3: CRECIMIENTO
- Lanzar primera campaña de publicidad pagada
- Analizar métricas y optimizar
- Implementar programa de fidelización
- Evaluar resultados y ajustar estrategia

KPIs A MONITORIZAR
-----------------
- Visitas web mensuales
- Seguidores en redes sociales
- Engagement rate
- Leads generados
- Conversión de leads a clientes
- Coste por adquisición (CPA)
- ROI de campañas

===========================================
© ${new Date().getFullYear()} StrategyAI
Este plan ha sido generado automáticamente.
Para implementación profesional, contacta: info@strategyai.es
===========================================
  `;

    // Create blob and download
    const blob = new Blob([planContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Plan_Marketing_${formData.businessName?.replace(/\s+/g, '_') || 'StrategyAI'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function showSuccessModal(email, type) {
    const modal = document.getElementById('successModal');
    const modalEmail = document.getElementById('modalEmail');

    modalEmail.textContent = email;
    modal.classList.remove('hidden');

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
    <span>${message}</span>
    <button class="notification-close">&times;</button>
  `;

    notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 16px 24px;
    background: ${type === 'success' ? 'linear-gradient(135deg, #22c55e, #16a34a)' :
            type === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)' :
                'linear-gradient(135deg, #667eea, #764ba2)'};
    color: white;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;

    addNotificationStyles();

    document.body.appendChild(notification);

    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => notification.remove());

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function addNotificationStyles() {
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        opacity: 0.8;
        transition: opacity 0.2s;
      }
      .notification-close:hover { opacity: 1; }
    `;
        document.head.appendChild(style);
    }
}

function addSpinnerStyles() {
    if (!document.querySelector('#spinner-styles')) {
        const style = document.createElement('style');
        style.id = 'spinner-styles';
        style.textContent = `
      .loading-spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255,255,255,0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `;
        document.head.appendChild(style);
    }
}
