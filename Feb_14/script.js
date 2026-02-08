const envelope = document.getElementById('envelope');
const btnOpen = document.getElementById('open');
const bgMusic = document.getElementById('bgMusic');

btnOpen.addEventListener('click', () => {
    if (envelope.classList.contains('open')) {
        // Close it
        envelope.classList.remove('open');
        btnOpen.textContent = 'Open Letter';

    } else {
        
        envelope.classList.add('open');
        btnOpen.textContent = 'Close Letter';
        bgMusic.play().catch(e => console.log("Music blocked by browser. Click again!"));
    }
});


