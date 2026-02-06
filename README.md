# J.A.R.V.I.S. - AI Assistant Recreation

A modern web-based recreation of Tony Stark's J.A.R.V.I.S. (Just A Rather Very Intelligent System) from the Avengers/Iron Man universe with system integration capabilities.

## Features

- **Voice Recognition**: Speak commands starting with "Jarvis" using your microphone
- **Text-to-Speech**: J.A.R.V.I.S. responds with synthesized voice
- **System Integration**: Open applications and websites with voice commands
- **PC Scanning**: Perform system diagnostics and get reports
- **Voice Cancellation**: Stop JARVIS from speaking with voice commands
- **Conversational AI**: Intelligent responses to various commands
- **System Monitoring**: Real-time system status display
- **Responsive Design**: Works on desktop and mobile devices
- **Visual HUD**: Heads-up display with scanning animation

## Voice Commands

### Wake Word:
Start all voice commands with "Jarvis" followed by your command.

### Examples:
- "Jarvis scan my PC"
- "Jarvis open YouTube"
- "Jarvis open Notepad"
- "Jarvis open Calculator"
- "Jarvis stop voice"
- "Jarvis system status"
- "Jarvis what time is it"
- "Jarvis open Google"

## File Structure

- `index.html` - Main HTML structure
- `styles.css` - All styling and visual design
- `main.js` - Main application controller
- `jarvis-ai.js` - AI processing and response generation
- `system-integration.js` - System integration for opening apps
- `voice-synthesis.js` - Text-to-speech functionality
- `commands.js` - Command processing utilities

## Setup Instructions

1. **Clone or download** the project files to your local machine
2. **Open** the `index.html` file in VS Code
3. **Install Live Server extension** (recommended):
   - Go to Extensions in VS Code (Ctrl+Shift+X)
   - Search for "Live Server" by Ritwick Dey
   - Click Install
4. **Run with Live Server**:
   - Right-click on `index.html` in VS Code
   - Select "Open with Live Server"
5. **Allow microphone access** when prompted for voice commands

## Usage

### Basic Controls:
- **Power Button**: Turn J.A.R.V.I.S. on/off
- **Voice Command**: Activate microphone for voice input (say "Jarvis" first)
- **Mute Button**: Toggle audio output
- **Stop Voice**: Immediately stop JARVIS from speaking
- **Clear Button**: Clear conversation history
- **Text Input**: Type commands manually
- **Quick Commands**: Click preset command buttons

### Supported Applications:
- **Web Apps**: YouTube, Google, Gmail, GitHub, Netflix, Spotify, etc.
- **Productivity**: Notepad, Calculator, Paint, Word, Excel, PowerPoint
- **Browsers**: Chrome, Firefox, Edge (in Electron environment)
- **System Tools**: Terminal, CMD, PowerShell, File Explorer

## Browser Compatibility

- **Chrome** (recommended for best voice recognition)
- **Firefox**
- **Edge**
- **Safari** (limited voice synthesis support)

**Note**: Some features like opening system applications require Electron.

## Technologies Used

- HTML5
- CSS3 with Flexbox and Grid
- Vanilla JavaScript (ES6+)
- Web Speech API (Speech Recognition & Synthesis)
- Font Awesome icons
- Google Fonts

## Customization

You can customize J.A.R.V.I.S. by:

1. **Modifying responses** in `jarvis-ai.js`
2. **Changing colors** in `styles.css`
3. **Adding new commands** in `commands.js`
4. **Adjusting voice settings** in `voice-synthesis.js`
5. **Adding new applications** in `system-integration.js`

## Important Security Notes

- This is a frontend-only demo application
- No data is stored or transmitted to external servers
- Voice recognition happens locally in your browser
- Application opening uses browser tabs for web apps
- For system app access, Electron build is required
- Always be cautious when granting microphone access

## Building as Electron App

To get full system access (opening real applications):

1. Install Electron: `npm install electron --save-dev`
2. Create `main.js` for Electron main process
3. Create `package.json` with Electron configuration
4. Build and package the application

## Credits

Created as a demonstration of modern web technologies and AI interface design.
Inspired by the J.A.R.V.I.S. AI from Marvel's Iron Man/Avengers franchise.

## License

This project is for educational purposes. Marvel characters are trademarks of Marvel Studios.