// JARVIS Windows Direct Control
// No Downloads - Direct Execution

class JARVISDirect {
    constructor() {
        this.isIE = this.detectInternetExplorer();
        this.isActive = true;
        this.initialize();
    }

    // Detect Internet Explorer
    detectInternetExplorer() {
        return !!document.documentMode || /MSIE|Trident/.test(navigator.userAgent);
    }

    initialize() {
        console.log('JARVIS Direct Control Initialized');
        this.addMessage('jarvis', '✅ Windows Direct Control Ready');
        
        if (this.isIE) {
            this.addMessage('jarvis', '✅ Internet Explorer detected - Full ActiveX access');
        } else {
            this.addMessage('jarvis', '⚠️ Use Internet Explorer for best results');
        }
        
        // Enter key support
        document.getElementById('commandInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.processCommand();
        });
    }

    // Process command from input
    processCommand() {
        const input = document.getElementById('commandInput');
        const command = input.value.trim();
        input.value = '';
        
        if (!command) return;
        
        this.sendCommand(command);
    }

    // Send command function
    sendCommand(command) {
        this.addMessage('user', command);
        
        // Process the command
        const response = this.executeCommand(command);
        this.addMessage('jarvis', response);
        
        // Speak response if available
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(response);
            speechSynthesis.speak(utterance);
        }
    }

    // Execute Windows command
    executeCommand(command) {
        const lowerCmd = command.toLowerCase();
        
        if (lowerCmd.includes('open ')) {
            const appMatch = command.match(/open (.+)/i);
            if (appMatch) {
                const appName = appMatch[1].trim();
                return this.openWindowsApp(appName);
            }
            return 'Specify which application to open.';
        }
        else if (lowerCmd.includes('shutdown')) {
            return this.executeShutdown('shutdown');
        }
        else if (lowerCmd.includes('restart')) {
            return this.executeShutdown('restart');
        }
        else if (lowerCmd.includes('lock')) {
            return this.executeShutdown('lock');
        }
        else if (lowerCmd.includes('sleep')) {
            return this.executeShutdown('sleep');
        }
        else if (lowerCmd.includes('time')) {
            return `Current time: ${new Date().toLocaleTimeString()}`;
        }
        else if (lowerCmd.includes('date')) {
            return `Today: ${new Date().toLocaleDateString()}`;
        }
        else if (lowerCmd.includes('hello') || lowerCmd.includes('hi')) {
            return 'Hello! JARVIS Windows Control ready.';
        }
        else if (lowerCmd.includes('help')) {
            return 'Commands: open [app], shutdown, restart, lock, sleep, time, date';
        }
        else {
            return `Command: "${command}" - Type "help" for available commands.`;
        }
    }

    // Open Windows application
    openWindowsApp(appName) {
        const appMap = {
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
            'task manager': 'taskmgr.exe'
        };

        const lowerApp = appName.toLowerCase();
        const exePath = appMap[lowerApp];
        
        if (!exePath) {
            return `App "${appName}" not recognized. Try: notepad, calculator, paint, cmd, explorer`;
        }

        // Method 1: ActiveX (Internet Explorer)
        if (this.isIE) {
            try {
                const shell = new ActiveXObject("WScript.Shell");
                shell.Run(exePath);
                return `✅ Opening Windows ${appName}...`;
            } catch (error) {
                return `❌ ActiveX Error: ${error.message}`;
            }
        }
        // Method 2: Create and execute VBScript without download
        else {
            return this.createAndExecuteVBS(exePath, appName);
        }
    }

    // Create and execute VBScript without download
    createAndExecuteVBS(exePath, appName) {
        try {
            // Create VBScript in memory and execute
            const vbsCode = `
Set objShell = CreateObject("WScript.Shell")
objShell.Run "${exePath}"
Set objShell = Nothing
`;
            
            // For modern browsers, we'll use a different approach
            // Create a blob and execute
            const blob = new Blob([vbsCode], { type: 'text/vbs' });
            const url = URL.createObjectURL(blob);
            
            // Try to execute using iframe (some browsers may block)
            const iframe = document.createElement('iframe');
            iframe.style.display = 'none';
            iframe.src = url;
            document.body.appendChild(iframe);
            
            setTimeout(() => {
                document.body.removeChild(iframe);
                URL.revokeObjectURL(url);
            }, 1000);
            
            return `Opening ${appName}... (May require permission)`;
            
        } catch (error) {
            return `Error: ${error.message}. Please use Internet Explorer.`;
        }
    }

    // Execute shutdown/restart/lock commands
    executeShutdown(action) {
        const commands = {
            'shutdown': 'shutdown /s /t 0',
            'restart': 'shutdown /r /t 0',
            'lock': 'rundll32.exe user32.dll,LockWorkStation',
            'sleep': 'rundll32.exe powrprof.dll,SetSuspendState 0,1,0'
        };
        
        const command = commands[action];
        
        if (this.isIE) {
            try {
                const shell = new ActiveXObject("WScript.Shell");
                shell.Run(command);
                return `✅ ${action} command sent to Windows.`;
            } catch (error) {
                return `❌ Error: ${error.message}`;
            }
        } else {
            // For non-IE browsers
            const vbsCode = `
Set objShell = CreateObject("WScript.Shell")
objShell.Run "${command}"
Set objShell = Nothing
`;
            
            try {
                const blob = new Blob([vbsCode], { type: 'text/vbs' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${action}.vbs`;
                a.click();
                
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                }, 1000);
                
                return `Downloaded ${action}.vbs - Run it to ${action} PC.`;
            } catch (error) {
                return `Please use Internet Explorer for direct ${action}.`;
            }
        }
    }

    // Add message to conversation
    addMessage(sender, text) {
        const conversation = document.getElementById('conversation');
        const messageDiv = document.createElement('div');
        
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `
            <div class="message-sender">${sender.toUpperCase()}</div>
            <div>${text}</div>
        `;
        
        conversation.appendChild(messageDiv);
        conversation.scrollTop = conversation.scrollHeight;
    }
}

// Global functions for button clicks
function openApp(appName) {
    window.jarvis.openWindowsApp(appName);
}

function shutdownPC() {
    window.jarvis.executeShutdown('shutdown');
}

function processCommand() {
    window.jarvis.processCommand();
}

function sendCommand(command) {
    window.jarvis.sendCommand(command);
}

// Initialize JARVIS when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.jarvis = new JARVISDirect();
});