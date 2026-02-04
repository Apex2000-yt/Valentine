function nextPage() {
    // This runs when they click "Yes"
    // It clears the screen and shows the "Yay" message
    document.body.innerHTML = `
        <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh; background-color: #f9e3e3;">
            <h1 style="font-size: 50px; color: #d32f2f; font-family: Arial, sans-serif;">Yay! I knew you would say yes! ❤️</h1>
            <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" alt="Bear Kiss" style="width: 200px; border-radius: 15px;">
        </div>
    `;
}

function moveButton() {
    // This runs when they hover or click "No"
    var x = Math.random() * (window.innerWidth - document.getElementById('noButton').offsetWidth);
    var y = Math.random() * (window.innerHeight - document.getElementById('noButton').offsetHeight);
    
    // Optional: Make the "No" button run away to a random spot
    // document.getElementById('noButton').style.left = `${x}px`;
    // document.getElementById('noButton').style.top = `${y}px`;
    
    // The "Growing Yes" Logic
    var yesButton = document.getElementById('yesButton');
    var currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    var newSize = currentSize * 1.2; // Grows by 20% each time
    yesButton.style.fontSize = newSize + 'px';
    
    // Optional: Increase padding too to make it look balanced
    var currentPadding = parseFloat(window.getComputedStyle(yesButton).padding);
    yesButton.style.padding = (currentPadding * 1.1) + 'px';
    
    // Change the text of the "No" button to guilt trip them
    var noButton = document.getElementById('noButton');
    const phrases = [
        "No",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you absolutely certain?",
        "Have a heart!",
        "Don't be so cold!",
        "Change of heart?",
        "Wouldn't you reconsider?",
        "Is that your final answer?",
        "You're breaking my heart ;(",
    ];
    
    // Pick a random phrase or cycle through them
    let index = Math.floor(Math.random() * phrases.length);
    noButton.innerText = phrases[index];
}
