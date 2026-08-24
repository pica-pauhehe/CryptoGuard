const passwordInput = document.getElementById('password-input');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const generateBtn = document.getElementById('generate-btn');

const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');

const strengthText = document.getElementById('strength-text');
const feedbackText = document.getElementById('feedback-text');
const meterFill = document.getElementById('meter-fill');
const contactForm = document.getElementById('contact-form');

const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

lengthSlider.addEventListener('input', (e) => {
    lengthVal.textContent = e.target.value;
});

passwordInput.addEventListener('input', (e) => {
    const currentPassword = e.target.value;
    if (currentPassword.length === 0) {
        updateStrength(0, 'status-empty', 'Aguardando...', 'Insira pelo menos 6 caracteres para começar a análise.');
    } else {
        evaluateStrength(currentPassword);
    }
});

function generatePassword() {
    let allowedChars = '';
    if (uppercaseEl.checked) allowedChars += charSets.uppercase;
    if (lowercaseEl.checked) allowedChars += charSets.lowercase;
    if (numbersEl.checked) allowedChars += charSets.numbers;
    if (symbolsEl.checked) allowedChars += charSets.symbols;

    if (allowedChars === '') {
        passwordInput.value = '';
        updateStrength(0, 'status-empty', 'Aguardando...', 'Ative pelo menos uma opção para gerar!');
        return;
    }

    let password = '';
    const length = parseInt(lengthSlider.value);

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    passwordInput.value = password;
    evaluateStrength(password);
}

function evaluateStrength(password) {
    let score = 0;
    const length = password.length;

    if (length >= 8) score++;
    if (length >= 15) score++;

    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (length < 6) {
        updateStrength(15, 'fraca', 'Muito Curta ❌', 'Senhas com menos de 6 dígitos são facilmente decifradas em segundos.');
    } else if (score <= 2) {
        updateStrength(35, 'fraca', 'Fraca & Vulnerável ⚠️', 'Fácil de quebrar. Evite usar palavras comuns ou sequências lógicas.');
    } else if (score === 3 || score === 4) {
        updateStrength(60, 'media', 'Média & Razoável ⚖️', 'Bom progresso! Mas adicionar símbolos e letras alternadas traria mais blindagem.');
    } else if (score === 5) {
        updateStrength(85, 'forte', 'Altamente Segura 🔥', 'Muito forte! Robôs comuns de força bruta teriam extrema dificuldade aqui.');
    } else if (score === 6) {
        updateStrength(100, 'indestrutivel', 'Indestrutível & Militar 🛡️', 'Criptograficamente perfeita! Um supercomputador demoraria séculos para romper.');
    }
}

function updateStrength(width, className, label, feedback) {
    meterFill.style.width = `${width}%`;
    
    if (className === 'status-empty') meterFill.style.backgroundColor = '#1a1a26';
    if (className === 'fraca') meterFill.style.backgroundColor = '#ff3333';
    if (className === 'media') meterFill.style.backgroundColor = '#ffb703';
    if (className === 'forte') meterFill.style.backgroundColor = '#39ff14';
    if (className === 'indestrutivel') meterFill.style.backgroundColor = '#bd93f9';

    strengthText.textContent = label;
    strengthText.className = className;
    feedbackText.textContent = feedback;
}

copyBtn.addEventListener('click', () => {
    if (!passwordInput.value) return;
    navigator.clipboard.writeText(passwordInput.value);
    
    const originalIcon = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i class="fas fa-check" style="color: #39ff14"></i>';
    
    setTimeout(() => {
        copyBtn.innerHTML = originalIcon;
    }, 1800);
});

generateBtn.addEventListener('click', generatePassword);

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Mensagem enviada com sucesso!');
        contactForm.reset();
    });
}

generatePassword();