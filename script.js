document.addEventListener('DOMContentLoaded', () => {

    const startButton = document.getElementById('startButton');
    const continueButton = document.getElementById('continueButton');
    const watchButton = document.getElementById('watchButton');
    const textArea = document.getElementById('textArea');
    const finalMessage = document.getElementById('finalMessage');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    const delayPerSymbol = 60;

    const delayPerSymbol_etap1 = 128;
    const delayPerSymbol_etap2 = 4;
    const delayPerSymbol_etap3 = 220;

    var particlesInterval = 100;
    var etapNumber = 0;

    const REFER_URL = "https://www.youtube.com/watch?v=pkJpfVoEPwA";

    /* ================= TEXT ================= */

        const MESSAGE = 
    `Поздравляю с новым годом ✨
    Хочу пожелать тебе счастья, любви, здоровья
    успеха и всего наилучшего в твоей жизне.

    ❤️ Надеюсь твой новый год будет прекрасен ❤️`;

        const COMPLIMENTS_1 = `
    Спасибо тебе за всё, любимая.
    За твою любовь, внимание, заботу, время, усилия, поддержку, и всё остальное.
    Да и вообще...
        `;

        const COMPLIMENTS_2 = `
    ...И вообще, ТЫ ТАКАЯ
    УМНИЧКА, ЛЮБИМЕНЬКАЯ, КОТЕНОЧЕК,
    КРАСИВАЯ, ПОТРЯСАЮЩАЯ, УНИКАЛЬНАЯ,
    ДОБРАЯ, МИЛАЯ, СМЕШНАЯ,
    БОГИНЯ, КОРОЛЕВА, ПРИНЦЕССА,
    ЛЕДИ, МАДЕМУАЗЕЛЬ, ХОРОШАЯ ДЕВОЧКА,
    ЛУЧШАЯ ДЕВОЧКА, ЖЕНА, МОДЕЛЬ-ЗВЕЗДА,
    НЕОПИСУЕМАЯ, НЕОТРАЗИМАЯ, НЕПОДРАЖАЕМАЯ,
    ЗАБОТЛИВАЯ, ПОДДЕРЖИВАЮЩАЯ, С ДОБРЫМИ НАМЕРЕНИЯМИ,
    СИЯЮЩАЯ, СНОГСШИБАТЕЛЬНАЯ, ЗАХВАТЫВАЮЩАЯ ДУХ,
    ЭФИРНАЯ, ЭЛЕГАНТНАЯ, ГРАЦИОЗНАЯ,
    БЛЕСТЯЩАЯ, ЛУЧЕЗАРНАЯ, МАГНЕТИЧЕСКАЯ,
    СМЕЛАЯ, ДОБРАЯ, ИСКРЕННЯЯ,
    НЕУКРОТИМАЯ, ВНЕВРЕМЕННАЯ, УМНАЯ,
    ТВОРЧЕСКАЯ, ХАРИЗМАТИЧНАЯ, ОСТРОУМНАЯ,
    ОБАЯТЕЛЬНАЯ, АНГЕЛЬСКАЯ, УРАВНОВЕШЕННАЯ,
    СИЛЬНАЯ, ЯРКАЯ, ВДОХНОВЛЯЮЩАЯ,
    ОДАРЁННАЯ, МУДРАЯ, РЕДКАЯ,
    УНИКАЛЬНАЯ, СМЕЛАЯ, ОСЛЕПИТЕЛЬНАЯ,
    НЕЖНАЯ, НЕУКРОТИМАЯ, МИЛАЯ,
    СТИЛЬНАЯ, БЕЗМЯТЕЖНАЯ, МИЛАЯ,
    ПЛЕНЯЮЩАЯ, ОЧАРОВЫВАЮЩАЯ, ПОДЛИННАЯ,
    БЕССТРАШНАЯ, ТЕРПЕЛИВАЯ, СТОЙКАЯ,
    МИЛАЯ, ШИКАРНАЯ, СИЯЮЩАЯ,
    БОЖЕСТВЕННАЯ, КУЛЬТОВАЯ, ВОЛШЕБНАЯ,
    ЧИСТАЯ, УПОРНАЯ, ЦЕЛЕУСТРЕМЛЁННАЯ,
    СКРОМНАЯ, РАДОСТНАЯ, МИРНАЯ,
    ВЕРНАЯ, ЗАБОТЛИВАЯ, ВНИМАТЕЛЬНАЯ,
    СОСРЕДОТОЧЕННАЯ, АРТИСТИЧНАЯ, ЗАГОРЕЛАЯ,
    СПОКОЙНАЯ, ЖИВАЯ, ЯРКАЯ,
    УТОНЧЁННАЯ, ИЗЫСКАННАЯ, ПОТРЯСАЮЩАЯ,
    НЕВЕРОЯТНАЯ, ЧЕСТНАЯ, ИГРИВАЯ,
    ЖИВАЯ, МЯГКАЯ, МОЩНАЯ,
    ВЕЛИКОЛЕПНАЯ, ДРАГОЦЕННАЯ, ЗОЛОТАЯ,
    МЕЧТАТЕЛЬНАЯ, БЕССТРАШНАЯ, НЕУТОМИМАЯ,
    СОСРЕДОТОЧЕННАЯ, ДОСТОЙНАЯ, СПОСОБНАЯ,
    ВОСХИТИТЕЛЬНАЯ, ДИНАМИЧНАЯ, ВЕЛИЧЕСТВЕННАЯ,
    ЗАМЕЧАТЕЛЬНАЯ, ОСВЕЖАЮЩАЯ, ВЕЛИКОЛЕПНАЯ,
    ЗВЁЗДНАЯ, ПРЕВОСХОДНАЯ, НЕУДЕРЖИМАЯ,
    МНОГОГРАННАЯ, ДУШЕВНАЯ, ЮНАЯ,
    ПОЛНАЯ ЭНЕРГИИ, ИСКРИСТАЯ, УРАВНОВЕШЕННАЯ,
    СТИЛЬНАЯ, ИСКРЕННЯЯ, ИДЕАЛЬНАЯ,
    ОЧАРОВАТЕЛЬНАЯ, ПРИВЛЕКАТЕЛЬНАЯ, АМБИЦИОЗНАЯ,
    ДРУЖЕЛЮБНАЯ, ЗАБАВНАЯ, ПЫЛКАЯ,
    УВЕРЕННАЯ, ПОРАЗИТЕЛЬНАЯ, ПРОНИЦАТЕЛЬНАЯ,
    ДЕРЗКАЯ, ПОТРЯСАЮЩАЯ, СИЯЮЩАЯ,
    КРАСИВАЯ, ЛЮБИМАЯ, СЧАСТЛИВАЯ,
    БЕЗЗАБОТНАЯ, ДЕРЗКАЯ, ЖИВАЯ,
    ИГРИВАЯ, ЖИЗНЕРАДОСТНАЯ, СПОКОЙНАЯ,
    ОТКРОВЕННАЯ, ОСТОРОЖНАЯ, НЕБЕСНАЯ,
    ИНТЕЛЛЕКТУАЛЬНАЯ, БЛАГОРОДНАЯ, ОТБОРНАЯ,
    КЛАССИЧЕСКАЯ, ЧИСТАЯ, СООБРАЗИТЕЛЬНАЯ,
    ПОНИМАЮЩАЯ, ПОСЛЕДОВАТЕЛЬНАЯ, МИЛОВИДНАЯ,
    ПРЕДАННАЯ, СОБРАННАЯ, ЛАКОНИЧНАЯ,
    УВЕРЕННАЯ, ПРИЯТНАЯ, ПОСТОЯННАЯ,
    ДОВОЛЬНАЯ, КРУТАЯ, СЕРДЕЧНАЯ,
    ВЕЖЛИВАЯ, УЮТНАЯ, ЧЁТКАЯ,
    ОБРАЗОВАННАЯ, ХИТРАЯ, МИЛАЯ,
    ИЗЯЩНАЯ, ЩЕГОЛЕВАТАЯ, СМЕЛАЯ,
    ЭФФЕКТНАЯ, БЕССТРАШНАЯ, РЕШИТЕЛЬНАЯ,
    ЛОВКАЯ, ВОСХИТИТЕЛЬНАЯ, НЕЖНАЯ,
    ВОСХИТИТЕЛЬНАЯ, РОСКОШНАЯ, СКРОМНАЯ,
    ПРЕДАННАЯ, ЛОВКАЯ, ВЕЛИЧАВАЯ,
    ПРИЛЕЖНАЯ, ДИПЛОМАТИЧНАЯ, ПРОНИЦАТЕЛЬНАЯ,
    ОСОБЕННАЯ, РАЗНООБРАЗНАЯ, ПОСЛУШНАЯ,
    МЕЧТАТЕЛЬНАЯ, СЛАДКОЗВУЧНАЯ, ВЫНОСЛИВАЯ,
    ИСПОЛНИТЕЛЬНАЯ, РЕВНОСТНАЯ, СЕРЬЁЗНАЯ,
    ЗЕМНАЯ, НЕПРИНУЖДЁННАЯ, ЭКСЦЕНТРИЧНАЯ,
    ДЕРЗКАЯ, ОБРАЗОВАННАЯ, ИСКРИСТАЯ,
    ЭФФЕКТИВНАЯ, ЛЁГКАЯ, ОКРЫЛЁННАЯ,
    ЭЛЕКТРИЗУЮЩАЯ, ВОЗВЫШЕННАЯ, ЭЛИТНАЯ,
    ЭМПАТИЧНАЯ, УВЕРЕННАЯ, ЭНЕРГИЧНАЯ,
    ВОВЛЕЧЁННАЯ, ОБАЯТЕЛЬНАЯ, ПРОСВЕЩЁННАЯ,
    ОЖИВЛЁННАЯ, ЗАХВАТЫВАЮЩАЯ, ВОСТОРЖЕННАЯ,
    ЭПИЧЕСКАЯ, РОВНАЯ, СПРАВЕДЛИВАЯ,
    ЭРУДИРОВАННАЯ, ЭТИЧНАЯ, ВОСТОРЖЕННАЯ,
    МИМОЛЁТНАЯ, ТРЕБОВАТЕЛЬНАЯ, ВОЗВЫШЕННАЯ,
    ИСКЛЮЧИТЕЛЬНАЯ, ВОЛНУЮЩАЯ, ЭКСКЛЮЗИВНАЯ,
    ОБРАЗЦОВАЯ, ОКРЫЛЁННАЯ, ЭКЗОТИЧЕСКАЯ,
    МАСШТАБНАЯ, ОПЫТНАЯ, ИЗЫСКАННАЯ,
    ОСОБЕННАЯ, НЕОБЫКНОВЕННАЯ, БУРНАЯ,
    ПОТРЯСНАЯ, СКАЗОЧНАЯ, ЛЁГКАЯ,
    ПРЕКРАСНАЯ, ВЕРНАЯ, ЗНАМЕНИТАЯ,
    ИЗЫСКАННАЯ, ФАНТАСТИЧЕСКАЯ, УВЛЕКАТЕЛЬНАЯ,
    МОДНАЯ, ПРИВЕРЕДЛИВАЯ, ПРИВЛЕКАТЕЛЬНАЯ,
    ЛЮБИМАЯ, БОЙКАЯ, УДАЧНАЯ,
    ПЫЛКАЯ, ПРАЗДНИЧНАЯ, ПРЕКРАСНАЯ,
    ПОДТЯНУТАЯ, ЭПАТАЖНАЯ, БРОСКАЯ,
    БЕЗУПРЕЧНАЯ, ГИБКАЯ, ПЛАВНАЯ,
    БЕГЛАЯ, ЛЮБЯЩАЯ, ПРОЩАЮЩАЯ,
    ОФИЦИАЛЬНАЯ, УДАЧЛИВАЯ, ПРОГРЕССИВНАЯ,
    АРОМАТНАЯ, ОТКРОВЕННАЯ, СВОБОДНАЯ,
    СВЕЖАЯ, ДРУЖЕЛЮБНАЯ, ВЕСЁЛАЯ,
    СМЕШНАЯ, ФУТУРИСТИЧНАЯ, ГАЛАНТНАЯ,
    ЩЕДРАЯ, ПРИВЕТЛИВАЯ, ГЕНИАЛЬНАЯ,
    ЛЕГКОМЫСЛЕННАЯ, ДОВОЛЬНАЯ, ГЛАМУРНАЯ,
    БЛЕСТЯЩАЯ, МЕРЦАЮЩАЯ, ВЕЛИКОЛЕПНАЯ,
    ГЛЯНЦЕВАЯ, СИЯЮЩАЯ, ХОРОШАЯ,
    ВЕЛИЧЕСТВЕННАЯ, БЛАГОДАРНАЯ, ВЕЛИКАЯ,
    ОБЩИТЕЛЬНАЯ, СТОЙКАЯ, СТИЛЬНАЯ,
    СМЕЛАЯ, БЕЗМЯТЕЖНАЯ, СЧАСТЛИВАЯ,
    ВЫНОСЛИВАЯ, ГАРМОНИЧНАЯ, ЗДОРОВАЯ,
    РАЙСКАЯ, ОТЗЫВЧИВАЯ, ГЕРОИЧЕСКАЯ,
    МАЛЕНЬКАЯ, УМОРИТЕЛЬНАЯ, ЦЕЛОСТНАЯ,
    СВЯТАЯ, БЛАГОРОДНАЯ, ПОЛНАЯ НАДЕЖД,
    ГОСТЕПРИИМНАЯ, ГОРЯЧАЯ, ГУМАННАЯ,
    ГИПНОТИЧЕСКАЯ, ИДЕАЛЬНАЯ, ИДЕАЛИСТИЧНАЯ,
    С БОГАТЫМ ВООБРАЖЕНИЕМ, БЕЗУПРЕЧНАЯ, НЕПОСРЕДСТВЕННАЯ,
    ОГРОМНАЯ, БЕССМЕРТНАЯ, БЕСПРИСТРАСТНАЯ,
    СТРАСТНАЯ, ОЗОРНАЯ, ВАЖНАЯ,
    ВПЕЧАТЛЯЮЩАЯ, УЛУЧШАЮЩАЯСЯ, ПРОНИЦАТЕЛЬНАЯ,
    НЕСРАВНЕННАЯ, НЕЗАВИСИМАЯ, ИНДИГО,
    НЕСГИБАЕМАЯ, ТРУДОЛЮБИВАЯ, НЕВЫРАЗИМАЯ,
    БЕСКОНЕЧНАЯ, ВЛИЯТЕЛЬНАЯ, ИЗОБРЕТАТЕЛЬНАЯ,
    ЛЮБОЗНАТЕЛЬНАЯ, ПРОНИЦАТЕЛЬНАЯ, ИНСТИНКТИВНАЯ,
    ИНТЕЛЛЕКТУАЛЬНАЯ, УМНАЯ, ИНТЕНСИВНАЯ,
    ОСОЗНАННАЯ, ИНТЕРАКТИВНАЯ, ИНТЕРЕСНАЯ,
    БЕССТРАШНАЯ, ЗАМЫСЛОВАТАЯ, ИНТРИГУЮЩАЯ,
    ИНТУИТИВНАЯ, БЕСЦЕННАЯ, ИЗОБРЕТАТЕЛЬНАЯ,
    НЕПОБЕДИМАЯ, ПРИВЛЕКАТЕЛЬНАЯ, РАДУЖНАЯ,
    НЕОТРАЗИМАЯ, ДЖАЗОВАЯ, ШУТЛИВАЯ,
    ВЕСЁЛАЯ, ДОБРОДУШНАЯ, ЖИЗНЕРАДОСТНАЯ,
    ЛИКУЮЩАЯ, РАССУДИТЕЛЬНАЯ, СОЧНАЯ,
    ПРОНИЦАТЕЛЬНАЯ, РОДСТВЕННАЯ, ПОДВИЖНАЯ,
    КОРОЛЕВСКАЯ, ЗНАЮЩАЯ, ЖЕНСТВЕННАЯ,
    РОСКОШНАЯ, УЧЁНАЯ, ЗАКОННАЯ,
    ЗАКОННАЯ, НЕТОРОПЛИВАЯ, СНИСХОДИТЕЛЬНАЯ,
    ЛЬВИНАЯ, ЛИБЕРАЛЬНАЯ, РАСКРЕПОЩЁННАЯ,
    СВЕТЛАЯ, ГИБКАЯ, ЛОГИЧНАЯ,
    МИЛАЯ, СКРОМНАЯ, ЯСНАЯ,
    СЧАСТЛИВАЯ, ПРИБЫЛЬНАЯ, ЛУЧЕЗАРНАЯ,
    ПЫШНАЯ, БЛЕСТЯЩАЯ, РОСКОШНАЯ,
    ВОЛШЕБНАЯ, ВЕЛИКОДУШНАЯ, ВЕЛИКОЛЕПНАЯ,
    ГЛАВНАЯ, ПЛАСТИЧНАЯ, ВОСПИТАННАЯ,
    ИЗУМИТЕЛЬНАЯ, МАСТЕРСКАЯ, МАТЕРИНСКАЯ,
    ЗРЕЛАЯ, МАКСИМАЛЬНАЯ, ОСМЫСЛЕННАЯ,
    ЗАДУМЧИВАЯ, МЯГКАЯ, МЕЛОДИЧНАЯ,
    ЗАПОМИНАЮЩАЯСЯ, МИЛОСЕРДНАЯ, ПОХВАЛЬНАЯ,
    ВЕСЁЛАЯ, ЗАВОРАЖИВАЮЩАЯ, ТЩАТЕЛЬНАЯ,
    МОГУЧАЯ, ВНИМАТЕЛЬНАЯ, МИНИАТЮРНАЯ,
    ЧУДЕСНАЯ, СОВРЕМЕННАЯ, СКРОМНАЯ,
    НРАВСТВЕННАЯ, МОТИВИРОВАННАЯ, ТРОГАТЕЛЬНАЯ.
    `;

    const COMPLIMENTS_SLOW = `
    Да и вообще, 
    Не хватит всех слов
    Чтобы описать тебя и мою любовь к тебе...
    ❤️
    `;

    function typeText(text, element, msPerChar = 50) {
        return new Promise(resolve => {
            let index = 0;
            let lastTime = performance.now();
    
            function frame(now) {
                const delta = now - lastTime;
    
                if (delta >= msPerChar) {
                    element.textContent += text[index] || "";
                    element.scrollTop = element.scrollHeight;
                    index++;
                    lastTime = now;
                }
    
                if (index < text.length) {
                    requestAnimationFrame(frame);
                } else {
                    resolve();
                }
            }
    
            element.textContent = "";
            requestAnimationFrame(frame);
        });
    }

    function typeTextWithParticles(text, element, msPerChar = 50, particleMode = 'normal') {
        return new Promise(resolve => {
            let index = 0;
            let lastTime = performance.now();
    
            function frame(now) {
                const delta = now - lastTime;
    
                if (delta >= msPerChar) {
                    const char = text[index] || "";
                    element.textContent += char;
                    element.scrollTop = element.scrollHeight;
    
                    // каждый символ — частица
                    spawnParticles(particleMode);
    
                    index++;
                    lastTime = now;
                }
    
                if (index < text.length) {
                    requestAnimationFrame(frame);
                } else {
                    resolve();
                }
            }
    
            element.textContent = "";
            requestAnimationFrame(frame);
        });
    }
    


    /* ================= CANVAS ================= */

    function resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = innerWidth * dpr;
        canvas.height = innerHeight * dpr;
        ctx.setTransform(1,0,0,1,0,0); // сброс трансформации
        ctx.scale(dpr, dpr);
    }
    

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    /* ================= PARTICLES ================= */

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = Math.random() * -0.6;
            this.life = 1;
            this.size = Math.random() * 2 + 1;
            this.hue = 330 + Math.random() * 40; // розово-фиолетовый
        }

        update() {
            this.vy += 0.025;      // гравитация
            this.vx *= 0.99;      // drag
            this.vy *= 0.99;
            this.x += this.vx;
            this.y += this.vy;
            this.life -= 0.008;
        }

        draw(ctx) {
            ctx.beginPath();
            ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${this.life})`;
            ctx.shadowBlur = 15;
            ctx.shadowColor = `hsla(${this.hue}, 80%, 70%, ${this.life})`;
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const particles = [];

    function spawnParticles(mode = 'normal') {
        const rect = textArea.parentElement.getBoundingClientRect();
        const x = rect.left + Math.random() * rect.width;
        const y = rect.top + Math.random() * rect.height;

        const p = new Particle(x, y);
    
        switch(mode){
            case 'fastThoughts': // быстрые комплименты
                p.size = Math.random() * 1.5 + 0.5;
                p.hue = 320 + Math.random() * 50;
                p.vx *= 2;
                p.vy *= 2;
                break;
            case 'highlight': // цитата "неописуемо"
                p.size = Math.random() * 3 + 2;
                p.hue = 330 + Math.random() * 40;
                p.vx *= 0.5;
                p.vy *= 0.5;
                break;
            case 'finale': // финал
                p.size = Math.random() * 4 + 2;
                p.hue = 300 + Math.random() * 60;
                p.vx *= 2;
                p.vy *= 2;
                break;
            default: // обычные
                break;
        }
    
        particles.push(p);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.update();
            p.draw(ctx);

            if (p.life <= 0) particles.splice(i, 1);
        }

        requestAnimationFrame(animate);
    }

    animate();

    const intervalThread = setInterval(spawnParticles, particlesInterval);

    /* ================= FLOW ================= */

    startButton.addEventListener('click', async () => {
        if (etapNumber !== 0) return;
    
        startButton.style.display = 'none';
        await typeText(MESSAGE, textArea, delayPerSymbol);
        continueButton.parentElement.style.display = 'block';
        etapNumber = 1;
    });
    

    continueButton.addEventListener('click', async () => {
        if (etapNumber === 1) {
            continueButton.style.display = 'none';
    
            await typeTextWithParticles(COMPLIMENTS_1, textArea, delayPerSymbol_etap1, 'fastThoughts');
            await typeTextWithParticles(COMPLIMENTS_2, textArea, delayPerSymbol_etap2, 'fastThoughts');
            await new Promise(r => setTimeout(r, 2200));
            // Медленная эмоциональная цитата с визуальным акцентом
            textArea.classList.add('highlight');
            await typeTextWithParticles(COMPLIMENTS_SLOW, textArea, delayPerSymbol_etap3, 'highlight');

            continueButton.style.display = 'block';
            etapNumber = 2;
            return;
        }
    
        if (etapNumber === 2) {
            textArea.style.display = 'none';
            continueButton.style.display = 'none';
            finalMessage.style.display = 'block';
            const finaleInterval = setInterval(()=>spawnParticles('finale'), 40);
    setTimeout(()=>clearInterval(finaleInterval), 3000); // 3 сек финала
        }
    });    

    watchButton.addEventListener('click', () => {
        window.location.href = REFER_URL;
    });

});
