document.getElementById('greetBtn').addEventListener('click', function() {
    const message = document.getElementById('message');
    message.textContent = '🎉 Hello! You clicked the button!';
    message.style.fontWeight = 'bold';
    message.style.color = '#ffeb3b';
});
