// Current font size for columns (Problem 3 Task 1)
let currentFontSize = 16;
const MIN_FONT_SIZE = 8;
const MAX_FONT_SIZE = 32;

// Problem 3 Task 0: Show/Hide button functionality
const toggleTasksBtn = document.getElementById('toggle-tasks-btn'); // Toggle Button
const taskButtonsBar = document.getElementById('task-buttons-bar'); // The Bar

toggleTasksBtn.addEventListener('click', () => {
    if (taskButtonsBar.style.display === 'none') { // If hidden, show it
        taskButtonsBar.style.display = 'block';
        toggleTasksBtn.innerHTML = '<i class="bi bi-tools"></i> Hide';
    } else { // If shown, hide it
        taskButtonsBar.style.display = 'none';
        toggleTasksBtn.innerHTML = '<i class="bi bi-tools"></i> Show';
    }
});

// Problem 3 Task 1: Font size adjustment
const fontIncreaseBtn = document.getElementById('font-increase-btn');
const fontDecreaseBtn = document.getElementById('font-decrease-btn');
const mainElement = document.querySelector('main');

fontIncreaseBtn.addEventListener('click', () => {
    if (currentFontSize < MAX_FONT_SIZE) {
        currentFontSize++;
        mainElement.style.fontSize = currentFontSize + 'px';
    }
});

fontDecreaseBtn.addEventListener('click', () => {
    if (currentFontSize > MIN_FONT_SIZE) {
        currentFontSize--;
        mainElement.style.fontSize = currentFontSize + 'px';
    }
});

// Problem 3 Task 2: Spotlight functionality
const spotlightBtn = document.getElementById('spotlight-btn');
const spotlightItems = document.getElementById('spotlight-items');

spotlightBtn.addEventListener('click', () => {
    // Use prompt() to get user input
    const userInput = prompt('Enter spotlight content:');
    
    // Check if user entered something (not null and not empty)
    if (userInput && userInput.trim() !== '') {
        // Create new spotlight item element
        const spotlightItem = document.createElement('div');
        spotlightItem.className = 'spotlight-item';
        spotlightItem.textContent = userInput.trim();
        
        // Add to spotlight items container
        spotlightItems.appendChild(spotlightItem);
    }
    // If user cancels or enters nothing, do nothing
});

// Problem 3 Task 3: Show current time in modal
const timeModal = document.getElementById('timeModal');
timeModal.addEventListener('show.bs.modal', () => {
    const now = new Date();
    const timeString = now.toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('current-time-display').textContent = timeString;
});

// Problem 4 & 5: Form submission with validation
const commentForm = document.getElementById('comment-form');
const commentsList = document.getElementById('comments-list');

commentForm.addEventListener('submit', async (e) => { // Wait for submit
    e.preventDefault();
    
    // Problem 5: Form validation
    const email = document.getElementById('email').value.trim();
    const comment = document.getElementById('comment-text').value.trim();
    const colorRadios = document.getElementsByName('color');
    let selectedColor = '';
    
    for (const radio of colorRadios) { // Find selected color
        if (radio.checked) {
            selectedColor = radio.value;
            break;
        }
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address!');
        return;
    }
    
    // Check if comment is empty
    if (comment === '') {
        alert('Please enter a comment!');
        return;
    }
    
    // Check if color is selected
    if (selectedColor === '') {
        alert('Please select a color!');
        return;
    }
    
    // Create comment object
    const newComment = {
        email: email,
        color: selectedColor,
        comment: comment,
        timestamp: new Date().toISOString()
    };
    
    // Problem 6: Save comment to server
    try {
        let existingComments = []; 
        try {
            const getResponse = await fetch('/comments.json'); // Load comments
            if (getResponse.ok) {
                const text = await getResponse.text(); // Get text
                if (text.trim()) {
                    existingComments = JSON.parse(text);
                }
            }
        } catch (error) {
            console.log('No existing comments file, creating new one'); // If file doesn't exist, just using empty list
        }
        
        // Add new comment to the list
        existingComments.push(newComment);
        
        // Save updated comments list using PUT method: Cover entire file
        const response = await fetch('/comments.json', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(existingComments, null, 2)
        });
        
        if (response.ok) {
            // Clear form
            commentForm.reset();
            // Reload and display all comments from JSON
            loadComments();
        } else {
            throw new Error('Failed to save comment');
        }
    } catch (error) {
        console.error('Error saving comment:', error);
        alert('Failed to save comment. Please make sure you are using Simple Web Server.');
    }
});

// add comment to display
function addCommentToDisplay(comment) {
    const commentDiv = document.createElement('div'); // Create comment div
    commentDiv.className = `comment-item comment-${comment.color}`; // Add the color class
    commentDiv.innerHTML = `
        <strong>${comment.email}</strong> 
        <p>${comment.comment}</p>
    `;
    commentsList.appendChild(commentDiv); // Append to comments list
} 

// Problem 6: Load comments on page load
async function loadComments() {
    try {
        const response = await fetch('/comments.json');
        if (response.ok) {
            const comments = await response.json();
            
            // Clear all existing comments
            commentsList.innerHTML = '';
            
            // Add all comments from JSON file
            if (comments && comments.length > 0) {
                comments.forEach(comment => {
                    addCommentToDisplay(comment);
                });
            }
        }
    } catch (error) {
        console.error('Error loading comments:', error);
        // If error occurs, show message
        console.log('Error: Use Simple Web Server');
    }
}

// Load comments when page loads
window.addEventListener('load', loadComments);
