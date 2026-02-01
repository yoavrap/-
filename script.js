document.addEventListener('DOMContentLoaded', () => {
    const goodBtn = document.getElementById('good-btn');
    const missBtn = document.getElementById('miss-btn');
    const responseMessage = document.getElementById('response-message');

    goodBtn.addEventListener('click', () => {
        responseMessage.textContent = "That's great to hear! ❤️";
    });

    missBtn.addEventListener('click', () => {
        responseMessage.textContent = "I miss you too! Let's hang out soon. 😘";
    });
});
