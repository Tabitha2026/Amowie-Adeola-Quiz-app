# General Knowledge Quiz

A simple, responsive quiz app built with HTML, CSS, and JavaScript. It asks a series of general knowledge questions and shows the user's score at the end.

## Features

- Five multiple-choice questions
- Questions on Nigeria, web development, and computer knowledge
- Live progress and score display
- Green highlighting for the correct answer and red highlighting for a wrong answer
- Final score summary
- Restart button to play the quiz again
- Responsive layout that works on desktop and mobile screens

## Technologies Used

- **HTML** - Provides the quiz structure
- **CSS** - Handles the layout, colors, and responsive styling
- **JavaScript** - Controls questions, answers, scoring, and restarting

## Project Files

- `index.html` - Main HTML page
- `style.css` - Styles for the quiz interface
- `script.js` - Quiz questions and app logic

## How to Run

1. Download or clone this project.
2. Open the project folder.
3. Open `index.html` in a web browser.

No packages or build tools are required.

## How to Use

1. Read the displayed question.
2. Select one of the available answers.
3. The correct answer is highlighted in green.
4. A wrong selected answer is highlighted in red.
5. Select **Next Question** or **Finish Quiz** to continue.
6. View your final score and select **Restart Quiz** to play again.

## Customization

To change or add quiz questions, edit the `questions` array in `script.js`. Each question should include:

```javascript
{
    question: "Your question?",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    answer: "Correct option"
}
```
