const playButton = document.getElementById('playButton');
        const videoBackground = document.getElementById('videoBackground');
        const video = document.getElementById('backgroundVideo');
        const copyright = document.getElementById('copyright');
        const mainContainer = document.getElementById('mainContainer');

        playButton.addEventListener('click', function() {
            // Ocultar el botón y el copyright con animación
            playButton.classList.add('hidden');
            copyright.classList.add('hidden');
            
            // Reproducir el video
            video.play();
            
            // Mostrar el video de fondo con transición suave
            setTimeout(() => {
                videoBackground.classList.add('show');
            }, 100);
            
            // Opcional: remover completamente el contenedor después de la transición
            setTimeout(() => {
                mainContainer.style.display = 'none';
            }, 500);
        });

        // Opcional: hacer clic en cualquier parte para ocultar el video
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                videoBackground.classList.remove('show');
                video.pause();
                video.currentTime = 0;
                mainContainer.style.display = 'flex';
                playButton.classList.remove('hidden');
                copyright.classList.remove('hidden');
            }
        });