// JARVIS Windows Native Control System
class JARVISWindows {
    constructor() {
        this.isActive = true;
        this.isMuted = false;
        this.isListening = false;
        this.conversation = [];
        this.initializeElements();
        this.initializeEventListeners();
        this.initializeJARVIS();
    }

    initializeElements() {
        this.commandInput = document.getElementById('commandInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.conversationDisplay = document.getElementById('conversation');
        this.voiceBtn = document.getElementById('voiceBtn');
        this.powerBtn = document.getElementById('powerBtn');
        this.muteBtn = document.getElementById('muteBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.stopVoiceBtn = document.getElementById('stopVoiceBtn');
        this.quickCommands = document.querySelectorAll('.quick-cmd');
    }

    initializeEventListeners() {
        this.sendBtn.addEventListener('click', () => this.sendCommand());
        this.commandInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendCommand();
        });
        
        this.voiceBtn.addEventListener('click', () => this.startVoiceRecognition());
        this.powerBtn.addEventListener('click', () => this.togglePower());
        this.muteBtn.addEventListener('click', () => this.toggleMute());
        this.clearBtn.addEventListener('click', () => this.clearConversation());
        this.stopVoiceBtn.addEventListener('click', () => this.stopVoiceOutput());
        
        this.quickCommands.forEach(button => {
            button.addEventListener('click', (e) => {
                const command = e.target.getAttribute('data-command');
                this.processCommand(command);
            });
        });
    }

    initializeJARVIS() {
        this.addMessage('jarvis', '✅ Windows Native Assistant Ready\nDirect system access enabled. Run as Administrator for best results.');
        
        // Check if running in Internet Explorer (for ActiveX)
        this.isIE = !!window.ActiveXObject || "ActiveXObject" in window;
        
        if (this.isIE) {
            this.addMessage('jarvis', '⚠️ Internet Explorer detected. ActiveX support available.');
        } else {
            this.addMessage('jarvis', '⚠️ Modern browser detected. Using PowerShell fallback.');
        }
    }

    sendCommand() {
        const command = this.commandInput.value.trim();
        if (command) {
            this.processCommand(command);
            this.commandInput.value = '';
        }
    }

    processCommand(command) {
        if (!command || !this.isActive) return;
        
        this.addMessage('user', command);
        
        const response = this.executeWindowsCommand(command);
        this.addMessage('jarvis', response);
        
        // Speak response
        if (!this.isMuted) {
            this.speak(response);
        }
    }

    executeWindowsCommand(command) {
        const lowerCmd = command.toLowerCase();
        
        // Open applications
        if (lowerCmd.includes('open ')) {
            const appMatch = command.match(/open (.+)/i);
            if (appMatch && appMatch[1]) {
                return this.openWindowsApp(appMatch[1].trim());
            }
        }
        
        // System commands
        else if (lowerCmd.includes('shutdown')) {
            return this.shutdownPC();
        }
        else if (lowerCmd.includes('restart')) {
            return this.restartPC();
        }
        else if (lowerCmd.includes('lock')) {
            return this.lockPC();
        }
        else if (lowerCmd.includes('sleep')) {
            return this.sleepPC();
        }
        
        // Information commands
        else if (lowerCmd.includes('time')) {
            return `Current time: ${new Date().toLocaleTimeString()}`;
        }
        else if (lowerCmd.includes('date')) {
            return `Today: ${new Date().toLocaleDateString()}`;
        }
        else if (lowerCmd.includes('hello') || lowerCmd.includes('hi')) {
            const hour = new Date().getHours();
            if (hour < 12) return "Good morning, sir. Windows assistant ready.";
            else if (hour < 18) return "Good afternoon. System operational.";
            else return "Good evening. How may I assist?";
        }
        else if (lowerCmd.includes('system info')) {
            return this.getSystemInfo();
        }
        
        // Help
        else if (lowerCmd.includes('help')) {
            return `Available Commands:
1. Open [application] - Open Windows apps
2. Shutdown - Turn off PC
3. Restart - Restart PC
4. Lock - Lock computer
5. Sleep - Put to sleep
6. Time/Date - Get current time
7. System Info - Get PC information`;
        }
        
        // Default
        else {
            return `Command: "${command}"\nTry: open notepad, shutdown, restart, lock, sleep`;
        }
    }

    openWindowsApp(appName) {
        const apps = {
            'notepad': 'notepad.exe',
            'calculator': 'calc.exe',
            'paint': 'mspaint.exe',
            'cmd': 'cmd.exe',
            'command prompt': 'cmd.exe',
            'powershell': 'powershell.exe',
            'explorer': 'explorer.exe',
            'file explorer': 'explorer.exe',
            'word': 'winword.exe',
            'excel': 'excel.exe',
            'powerpoint': 'powerpnt.exe',
            'chrome': 'chrome.exe',
            'firefox': 'firefox.exe',
            'edge': 'msedge.exe',
            'control panel': 'control.exe',
            'task manager': 'taskmgr.exe',
            'regedit': 'regedit.exe'
        };
        
        const appKey = appName.toLowerCase();
        const appPath = apps[appKey];
        
        if (appPath) {
            try {
                // Method 1: ActiveX (Internet Explorer)
                if (this.isIE) {
                    const shell = new ActiveXObject("WScript.Shell");
                    shell.Run(appPath);
                    return `Opening Windows ${appName}...`;
                }
                
                // Method 2: PowerShell command
                this.runPowerShell(`Start-Process "${appPath}"`);
                return `Opening Windows ${appName} via PowerShell...`;
                
            } catch (error) {
                // Method 3: Create and run VBScript
                return this.createAndRunVBS(appPath, appName);
            }
        } else {
            return `App "${appName}" not recognized. Try: notepad, calculator, paint, cmd, explorer`;
        }
    }

    createAndRunVBS(appPath, appName) {
        // Create a temporary VBScript file
        const vbsContent = `
Set objShell = CreateObject("WScript.Shell")
objShell.Run "${appPath}"
Set objShell = Nothing
`;
        
        const fileName = `open_${appName.replace(/\s+/g, '_')}.vbs`;
        const blob = new Blob([vbsContent], { type: 'text/vbs' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        return `VBScript created to open ${appName}. Run the downloaded .vbs file.`;
    }

    runPowerShell(command) {
        // Create PowerShell command file
        const psContent = command;
        const fileName = 'jarvis_command.ps1';
        
        const blob = new Blob([psContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        return `PowerShell script created. Run as Administrator: Right-click -> "Run with PowerShell"`;
    }

    shutdownPC() {
        const psCommand = 'Stop-Computer -Force';
        this.runPowerShell(psCommand);
        return 'Shutdown command sent. PC will turn off.';
    }

    restartPC() {
        const psCommand = 'Restart-Computer -Force';
        this.runPowerShell(psCommand);
        return 'Restart command sent. PC will reboot.';
    }

    lockPC() {
        const vbsCommand = `
Set objShell = CreateObject("WScript.Shell")
objShell.Run "rundll32.exe user32.dll,LockWorkStation"
`;
        
        const blob = new Blob([vbsCommand], { type: 'text/vbs' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lock_pc.vbs';
        a.click();
        
        return 'Lock script created. Run the .vbs file to lock PC.';
    }

    sleepPC() {
        const vbsCommand = `
Set objShell = CreateObject("WScript.Shell")
objShell.Run "rundll32.exe powrprof.dll,SetSuspendState 0,1,0"
`;
        
        const blob = new Blob([vbsCommand], { type: 'text/vbs' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sleep_pc.vbs';
        a.click();
        
        return 'Sleep script created. Run the .vbs file to sleep PC.';
    }

    getSystemInfo() {
        const psCommand = `
Get-ComputerInfo | Select-Object CsName, WindowsEditionId, OsArchitecture, OsVersion, 
CsNumberOfProcessors, CsTotalPhysicalMemory, WindowsProductName | Format-List
`;
        
        this.runPowerShell(psCommand);
        return 'System info script created. Run PowerShell script to see PC details.';
    }

    speak(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1.0;
            utterance.pitch = 0.9;
            speechSynthesis.speak(utterance);
        }
    }

    addMessage(sender, content) {
        const messageElement = document.createElement('div');
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageElement.className = `message ${sender}-message`;
        messageElement.innerHTML = `
            <div class="message-header">
                <span class="sender">${sender === 'jarvis' ? 'J.A.R.V.I.S.' : 'User'}</span>
                <span class="time">${time}</span>
            </div>
            <div class="message-content">${content.replace(/\n/g, '<br>')}</div>
        `;
        
        this.conversationDisplay.appendChild(messageElement);
        this.conversationDisplay.scrollTop = this.conversationDisplay.scrollHeight;
    }

    togglePower() {
        this.isActive = !this.isActive;
        if (this.isActive) {
            this.powerBtn.innerHTML = '<i class="fas fa-power-off"></i>';
            this.powerBtn.style.background = 'linear-gradient(145deg, #00ff88, #00cc6a)';
            this.addMessage('jarvis', 'System activated. Windows control ready.');
        } else {
            this.powerBtn.innerHTML = '<i class="fas fa-play"></i>';
            this.powerBtn.style.background = 'linear-gradient(145deg, #ff4757, #ff3838)';
            this.addMessage('jarvis', 'System standby. No commands will be processed.');
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i><span>Unmute</span>';
            this.muteBtn.style.background = 'linear-gradient(145deg, #747d8c, #57606f)';
            this.addMessage('jarvis', 'Audio muted.');
        } else {
            this.muteBtn.innerHTML = '<i class="fas fa-volume-up"></i><span>Mute</span>';
            this.muteBtn.style.background = 'linear-gradient(145deg, #ffa502, #ff7f00)';
            this.addMessage('jarvis', 'Audio enabled.');
        }
    }

    clearConversation() {
        this.conversationDisplay.innerHTML = '';
        this.conversation = [];
        this.addMessage('jarvis', 'Conversation cleared. Ready for commands.');
    }

    stopVoiceOutput() {
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
        }
        this.addMessage('jarvis', 'Voice stopped.');
    }

    startVoiceRecognition() {
        if (!('webkitSpeechRecognition' in window)) {
            this.addMessage('jarvis', 'Voice recognition not available.');
            return;
        }
        
        const recognition = new webkitSpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        
        this.isListening = true;
        this.voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Listening...</span>';
        this.voiceBtn.classList.add('voice-listening');
        
        recognition.start();
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            this.processCommand(transcript);
        };
        
        recognition.onerror = (event) => {
            this.addMessage('jarvis', 'Voice error. Try again.');
        };
        
        recognition.onend = () => {
            this.isListening = false;
            this.voiceBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Command</span>';
            this.voiceBtn.classList.remove('voice-listening');
        };
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.JARVIS = new JARVISWindows();
});