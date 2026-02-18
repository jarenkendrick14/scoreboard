function handleScoreUpdate(e){
    // 1. Get the button that was clicked
    const clickedButton = e.target;
    
    // 2. Go up to the big container that holds everything for the team
    // We go up to the grandparent <div> that holds both the score 
    // and the buttons for either Home or Guest.
    
    // > means 'direct child'
    const teamBox = clickedButton.closest('.container > div');
    
    // 3. Search inside ONLY that team's box for the score text.
    // This ensures clicking 'Home' doesn't accidentally update 'Guest'.
    const scoreDisplay = teamBox.querySelector('.score-text');
    
    
    // 4. Extract the points from the button text (e.g. "+2" -> 2)
    // parseInt converts the string "+2" into a math-ready number 2.
    if (scoreDisplay) {
        const pointsToAdd = parseInt(clickedButton.textContent);
        let currentScore = parseInt(scoreDisplay.textContent);
        scoreDisplay.textContent = currentScore + pointsToAdd;
        }
        updateHighlights();
    }
    
function updateHighlights(){
    // 1. Get the current numbers from the screen
    const homeScore = parseInt(document.getElementById('home-score').textContent);
    const guestScore = parseInt(document.getElementById('guest-score').textContent);
    
    // 2. Get the "containers" that we want to highlight
    const homeBox = document.getElementById('home-team');
    const guestBox = document.getElementById('guest-team');
    
    // 3. Remove the highlight from both first (reset)
    homeBox.classList.remove('winner');
    guestBox.classList.remove('winner');
    
    // classList allows classes to be removed/added from a particular html element
    
    // remember that the DOM needs to be modified directly (using the built in JS tools). variables u modify, no matter if you called .textContent, will not modify the HTML themselves
    
    // 4. The IF statement logic 
    if (guestScore < homeScore) {
        homeBox.classList.add('winner');
    } else if (guestScore > homeScore){
        guestBox.classList.add('winner');
    }
    // If it's a tie, neither get the class
}
    // 5. Get the current score from the H1 text and convert it to a number.
    document.querySelectorAll(".increment-btn").forEach(button =>{
        button.addEventListener('click', handleScoreUpdate);
    });