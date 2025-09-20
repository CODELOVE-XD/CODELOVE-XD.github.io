

        let userName = '';
        let messageInterval;
        
const flowerMessages = [
    "✨ Este 21 de septiembre florece el mundo porque existes tú, {name} ✨",
    "🌸 Tu esencia es un poema que ninguna primavera podría igualar, {name} 🌸",
    "🎵 Eres la melodía que convierte lo sencillo en eterno, {name} 🎵",
    "⭐ En tu interior habita una luz más grande que todas las estrellas, {name} ⭐",
    "🌺 Cada flor amarilla palidece ante la belleza de tu ser, {name} 🌺",
    "💫 Tú eres el milagro que vuelve dorado hasta lo más gris, {name} 💫",
    "🎶 Tu presencia es la música que enciende los corazones, {name} 🎶",
    "🌟 No hay sol más brillante que la fuerza que llevas dentro, {name} 🌟",
    "🦋 Como un verso eterno, tu alma deja huella en cada instante, {name} 🦋",
    "🌙 El cielo guarda tu reflejo para recordarnos lo sagrado de tu existir, {name} 🌙",
    "🌻 Eres raíz, pétalo y cielo; un universo en forma de mujer, {name} 🌻",
    "✨ Donde tú caminas, la vida florece y el tiempo se vuelve poesía, {name} ✨"
];

        const bee = document.getElementById('bee');
        const modal = document.getElementById('nameModal');
        const nameInput = document.getElementById('nameInput');
        const submitButton = document.getElementById('submitName');

        bee.addEventListener('click', () => {
            modal.classList.add('active');
            nameInput.focus();
        });

        function handleNameSubmit() {
            userName = nameInput.value.trim();
            if (userName) {
                modal.classList.remove('active');
                startFlowerMessages();
            }
        }

        submitButton.addEventListener('click', handleNameSubmit);
        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleNameSubmit();
            }
        });

        function showFlowerMessage() {
            const randomMessage = flowerMessages[Math.floor(Math.random() * flowerMessages.length)];
            const personalizedMessage = randomMessage.replace('{name}', userName);
            
            const messageElement = document.createElement('div');
            messageElement.className = 'floating-message';
            messageElement.textContent = personalizedMessage;
            
            // Posiciones aleatorias optimizadas para diferentes pantallas
            const isMobile = window.innerWidth <= 768;
            const positions = isMobile ? [
                { left: '10%', top: '20%' },
                { left: '65%', top: '25%' },
                { left: '15%', top: '70%' },
                { left: '60%', top: '65%' },
                { left: '35%', top: '15%' },
                { left: '40%', top: '75%' }
            ] : [
                { left: '15%', top: '20%' },
                { left: '75%', top: '25%' },
                { left: '20%', top: '70%' },
                { left: '70%', top: '65%' },
                { left: '45%', top: '15%' },
                { left: '30%', top: '75%' },
                { left: '65%', top: '45%' },
                { left: '25%', top: '50%' }
            ];
            
            const randomPosition = positions[Math.floor(Math.random() * positions.length)];
            messageElement.style.left = randomPosition.left;
            messageElement.style.top = randomPosition.top;
            
            document.body.appendChild(messageElement);
            
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, 6000);
        }

        function startFlowerMessages() {
            // Primer mensaje de bienvenida personalizado
            setTimeout(() => {
                const welcomeMsg = document.createElement('div');
                welcomeMsg.className = 'floating-message';
                welcomeMsg.textContent = `🎉 ¡Bienvenida al jardín mágico, ${userName}! 🎉`;
                welcomeMsg.style.left = '50%';
                welcomeMsg.style.top = '85%';
                welcomeMsg.style.transform = 'translateX(-50%)';
                document.body.appendChild(welcomeMsg);
                
                setTimeout(() => {
                    if (welcomeMsg.parentNode) {
                        welcomeMsg.remove();
                    }
                }, 6000);
            }, 1000);
            
            // Mensajes periódicos cada 8-15 segundos
            messageInterval = setInterval(() => {
                if (Math.random() < 0.8) {
                    showFlowerMessage();
                }
            }, Math.random() * 7000 + 8000);
        }

        // Inicialización al cargar
        window.addEventListener('load', () => {
            try {
                if (!document.body.classList.contains('container')) {
                    document.body.classList.add('container');
                }
                
                console.log('Jardín Nocturno - 21 de Septiembre cargado correctamente');
                
                // Mensaje de bienvenida después de 5 segundos
                setTimeout(() => {
                    if (!userName) {
                        const welcomeMessage = document.createElement('div');
                        welcomeMessage.className = 'floating-message';
                        welcomeMessage.textContent = '🐝 Haz click en la abeja para comenzar la celebración 🐝';
                        welcomeMessage.style.left = '50%';
                        welcomeMessage.style.top = '85%';
                        welcomeMessage.style.transform = 'translateX(-50%)';
                        document.body.appendChild(welcomeMessage);
                        
                        setTimeout(() => {
                            if (welcomeMessage.parentNode) {
                                welcomeMessage.remove();
                            }
                        }, 6000);
                    }
                }, 5000);
                
            } catch (err) {
                console.error('Error en la inicialización:', err);
            }
        });

        // Efecto hover en las flores
        document.querySelectorAll('.flower').forEach(flower => {
            flower.addEventListener('mouseenter', () => {
                flower.style.transform += ' scale(1.05)';
                flower.style.transition = 'transform 0.3s ease';
            });
            
            flower.addEventListener('mouseleave', () => {
                flower.style.transform = flower.style.transform.replace(' scale(1.05)', '');
            });
        });

        // Efecto de click en cualquier lugar para mostrar efectos especiales
        let clickCount = 0;
        document.addEventListener('click', (e) => {
            if (e.target === bee || e.target.closest('.modal')) return;
            
            clickCount++;
            
            // Crear efecto de partículas en el click
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = e.clientX + 'px';
            particle.style.top = e.clientY + 'px';
            particle.style.width = '20px';
            particle.style.height = '20px';
            particle.style.background = 'var(--accent)';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '999';
            particle.style.animation = 'light-ans 2s forwards';
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 2000);
            
            // Mensaje especial cada 5 clicks
            if (userName && clickCount % 5 === 0) {
                const specialMsg = document.createElement('div');
                specialMsg.className = 'floating-message';
                specialMsg.textContent = `🌟 ¡Que mágico es tenerte aquí, ${userName}! 🌟`;
                specialMsg.style.left = (Math.random() * 60 + 20) + '%';
                specialMsg.style.top = (Math.random() * 40 + 30) + '%';
                document.body.appendChild(specialMsg);
                
                setTimeout(() => {
                    if (specialMsg.parentNode) {
                        specialMsg.remove();
                    }
                }, 6000);
            }
        });

        // Limpiar intervalos al cerrar
        window.addEventListener('beforeunload', () => {
            if (messageInterval) {
                clearInterval(messageInterval);
            }
        });
   