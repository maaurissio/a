const playButton = document.getElementById('playButton');
        const videoBackground = document.getElementById('videoBackground');
        const video = document.getElementById('backgroundVideo');
        const copyright = document.getElementById('copyright');
        const mainContainer = document.getElementById('mainContainer');

        playButton.addEventListener('click', function() {
            playButton.classList.add('hidden');
            copyright.classList.add('hidden');
            
            video.play();
            
            setTimeout(() => {
                videoBackground.classList.add('show');
            }, 100);
            
            setTimeout(() => {
                mainContainer.style.display = 'none';
            }, 500);
        });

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