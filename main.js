class JARVISApp {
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
                this.processUserCommand(command);
            });
        });
    }

    initializeJARVIS() {
        // Check if running in Electron
        const isElectron = typeof window !== 'undefined' && 
                          window.process && 
                          window.process.versions && 
                          window.process.versions.electron;
        
        if (isElectron) {
            this.addMessage('jarvis', '⚡ Electron Mode: Direct PC Access Enabled\nSystem initialized. Sab systems operational. "Jarvis" keh kar command bolo.');
        } else {
            this.addMessage('jarvis', '🌐 Browser Mode: Limited Access\nSystem initialized. For full PC access, run as Electron app.');
        }
        
        // Initialize voice
        if (window.VoiceSynthesis) {
            window.VoiceSynthesis.initialize();
        }
        
        // Initialize system integration
        if (window.SystemIntegration) {
            window.SystemIntegration.initialize();
        }
    }

    sendCommand() {
        const command = this.commandInput.value.trim();
        if (command) {
            this.processUserCommand(command);
            this.commandInput.value = '';
        }
    }

    async processUserCommand(command) {
        if (!command || !this.isActive) {
            if (!this.isActive) {
                this.addMessage('jarvis', 'System standby mode mein hai. Power on karo.');
            }
            return;
        }
        
        // User message add karo
        this.addMessage('user', command);
        
        try {
            let response = await this.executeCommand(command);
            this.addMessage('jarvis', response);
            
            // Speak response
            if (!this.isMuted && window.speakText) {
                window.speakText(response);
            }
            
        } catch (error) {
            console.error('Command error:', error);
            this.addMessage('jarvis', `Error: ${error.message}`);
        }
    }

    async executeCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        // Open applications
        if (lowerCommand.includes('open ')) {
            const appMatch = command.match(/open (.+)/i);
            if (appMatch && appMatch[1]) {
                const appName = appMatch[1].trim();
                
                if (window.SystemIntegration) {
                    const result = await window.SystemIntegration.openApplication(appName);
                    return result;
                }
            }
            return 'Konsa application open karna hai?';
        }
        
        // PC Scan
        else if (lowerCommand.includes('scan pc') || lowerCommand.includes('scan computer')) {
            if (window.SystemIntegration) {
                const result = await window.SystemIntegration.scanPC();
                return result;
            }
            return 'Scanning your PC...';
        }
        
        // System status
        else if (lowerCommand.includes('system status')) {
            return `System Status:
- AI Core: Operational
- Power: 100%
- Voice: Active
- PC Access: ${window.SystemIntegration && window.SystemIntegration.isElectron ? 'Enabled' : 'Limited'}
- All systems green.`;
        }
        
        // Stop voice
        else if (lowerCommand.includes('stop voice') || lowerCommand.includes('quiet')) {
            this.stopVoiceOutput();
            return 'Voice output band ho gaya.';
        }
        
        // Time
        else if (lowerCommand.includes('time')) {
            return `Current time: ${new Date().toLocaleTimeString()}`;
        }
        
        // Date
        else if (lowerCommand.includes('date')) {
            return `Today: ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
        }
        
        // Hello
        else if (lowerCommand.includes('hello') || lowerCommand.includes('hi')) {
            const hour = new Date().getHours();
            if (hour < 12) return "Good morning, sir. Kaise help karun?";
            else if (hour < 18) return "Good afternoon. Sab systems operational.";
            else return "Good evening. J.A.R.V.I.S. apki service mein.";
        }
        
        // List apps
        else if (lowerCommand.includes('list apps') || lowerCommand.includes('what can you open')) {
            if (window.SystemIntegration) {
                return window.SystemIntegration.listApplications();
            }
            return 'Notepad, Calculator, Paint, Chrome, etc. open kar sakta hoon.';
        }
        
        // Shutdown commands
        else if (lowerCommand.includes('shutdown') || lowerCommand.includes('restart') || lowerCommand.includes('sleep')) {
            let action = 'shutdown';
            if (lowerCommand.includes('restart')) action = 'restart';
            else if (lowerCommand.includes('sleep')) action = 'sleep';
            else if (lowerCommand.includes('lock')) action = 'lock';
            
            if (window.SystemIntegration) {
                const result = await window.SystemIntegration.shutdownPC(action);
                return result;
            }
            return `Cannot ${action} from browser.`;
        }
        
        // Default
        else {
            return `Command received: "${command}".\nMain ye commands samajhta hoon:\n- Open [application]\n- Scan PC\n- System Status\n- Stop Voice\n- Time/Date`;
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
            <div class="message-content">${content}</div>
        `;
        
        this.conversationDisplay.appendChild(messageElement);
        this.conversationDisplay.scrollTop = this.conversationDisplay.scrollHeight;
    }

    togglePower() {
        this.isActive = !this.isActive;
        if (this.isActive) {
            this.powerBtn.innerHTML = '<i class="fas fa-power-off"></i>';
            this.powerBtn.style.background = 'linear-gradient(145deg, #00ff88, #00cc6a)';
            this.addMessage('jarvis', 'System on. J.A.R.V.I.S. operational.');
        } else {
            this.powerBtn.innerHTML = '<i class="fas fa-play"></i>';
            this.powerBtn.style.background = 'linear-gradient(145deg, #ff4757, #ff3838)';
            this.addMessage('jarvis', 'Standby mode.');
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
            this.addMessage('jarvis', 'Audio unmuted.');
        }
    }

    clearConversation() {
        this.conversationDisplay.innerHTML = '';
        this.conversation = [];
        this.addMessage('jarvis', 'Conversation clear. New commands ke liye ready.');
    }

    stopVoiceOutput() {
        if (window.speechSynthesis) {
            speechSynthesis.cancel();
        }
        if (window.VoiceSynthesis) {
            window.VoiceSynthesis.cancelAllSpeech();
        }
    }

    startVoiceRecognition() {
        if (!('webkitSpeechRecognition' in window)) {
            this.addMessage('jarvis', 'Voice recognition supported nahi hai.');
            return;
        }
        
        const recognition = new webkitSpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;
        
        this.isListening = true;
        this.voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Listening...</span>';
        this.voiceBtn.classList.add('voice-listening');
        
        recognition.start();
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            this.processUserCommand(transcript);
            this.isListening = false;
            this.voiceBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Command</span>';
            this.voiceBtn.classList.remove('voice-listening');
        };
        
        recognition.onerror = (event) => {
            console.error('Voice error:', event.error);
            this.addMessage('jarvis', 'Voice recognition error. Try again.');
            this.isListening = false;
            this.voiceBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Command</span>';
            this.voiceBtn.classList.remove('voice-listening');
        };
        
        recognition.onend = () => {
            this.isListening = false;
            this.voiceBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Command</span>';
            this.voiceBtn.classList.remove('voice-listening');
        };
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    window.JARVISApp = new JARVISApp();
    console.log('JARVIS System Initialized');
});