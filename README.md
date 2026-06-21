# Francify - AI French Immersion Simulator

Francify is a web-based AI French learning simulator designed to provide immersive conversational practice in various real-world scenarios.

## Features
- **Scenario-Based Learning:** Practice French in a Cafe, Restaurant, Airport, Hotel, University, Interview, or while Traveling.
- **Difficulty Levels:** Choose between Beginner, Intermediate, and Advanced.
- **Voice Recognition:** Speak French naturally using the browser's Web Speech API.
- **Real-time Grammar Correction:** Receives tips on how to sound more natural (e.g., using "Je voudrais" instead of "Je veux").
- **Learning Statistics:** Track conversations, study time, and review a notebook of past mistakes.
- **No Backend Required:** Completely static SPA (Single Page Application) utilizing `localStorage` to save user data.

## Technologies Used
- HTML5
- CSS3 (Vanilla, custom design system using CSS variables, Flexbox/Grid)
- JavaScript (Vanilla, ES6+)
- **Web Speech API** for Speech-to-Text (`webkitSpeechRecognition`)
- FontAwesome (Icons) & Google Fonts (Outfit)

## How to Run Locally
1. Clone the repository or download the files.
2. Ensure you have `index.html`, `style.css`, and `script.js` in the same directory.
3. Open `index.html` in any modern web browser (Google Chrome or Edge is recommended for Web Speech API support).
   *Note: For the microphone feature to work, you may need to serve the files over localhost (e.g., using VSCode Live Server or python `http.server`) due to browser security policies regarding microphone access on `file://` protocols.*

## Future OpenAI API Integration
Currently, the app uses a `getMockAiResponse()` function to provide immediate, scenario-based French replies for demonstration purposes.

To integrate a real AI backend (like OpenAI GPT-4):
1. Create a simple backend server (e.g., Node.js/Express) to safely store your OpenAI API keys.
2. In `script.js`, locate the `handleSendMessage` function.
3. Uncomment the `fetch` API block provided in the comments to send the user's message, scenario, and history to your backend endpoint.
4. Replace the mock response with the data returned from your server.

**DO NOT** hardcode your OpenAI API keys directly into `script.js`, as it will be visible to the public.

## GitHub Pages Deployment Instructions
Deploying this static site to GitHub Pages is extremely straightforward:
1. Initialize a Git repository in your project folder.
2. Commit `index.html`, `style.css`, `script.js`, and `README.md`.
3. Create a new repository on GitHub and push your code.
4. Go to your repository **Settings** > **Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select the `main` (or `master`) branch and click **Save**.
7. In a few minutes, your site will be live at `https://[your-username].github.io/[repo-name]/`.

## Disclaimer
This project is an MVP demo created for educational/demonstration purposes.
