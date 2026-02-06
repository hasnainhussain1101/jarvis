// JARVIS AI Processing Module
window.JARVISAI = {
    initialize() {
        console.log('JARVIS AI module initialized');
        this.commandHistory = [];
        this.userPreferences = {};
        this.systemStatus = {
            aiCore: 'operational',
            defenseSystems: 'standby',
            power: '100%',
            connectivity: 'optimal'
        };
        
        // Initialize system integration if available
        if (window.SystemIntegration) {
            window.SystemIntegration.initialize();
        }
    },

    async processCommand(command) {
        if (!command) return 'I did not receive a command. Please repeat.';
        
        // Add to command history
        this.commandHistory.push({
            command,
            timestamp: new Date().toISOString()
        });
        
        // Convert to lowercase for easier processing
        const lowerCommand = command.toLowerCase();
        
        // Process the command
        let response = '';
        
        // Check for system integration commands FIRST
        if (this.isSystemIntegrationCommand(lowerCommand)) {
            response = await this.handleSystemIntegrationCommand(command);
        }
        // Check for greetings
        else if (this.isGreeting(lowerCommand)) {
            response = this.generateGreetingResponse();
        }
        // Check for system commands
        else if (this.isSystemCommand(lowerCommand)) {
            response = this.handleSystemCommand(lowerCommand);
        }
        // Check for time/date queries
        else if (this.isTimeQuery(lowerCommand)) {
            response = this.handleTimeQuery();
        }
        // Check for weather queries
        else if (this.isWeatherQuery(lowerCommand)) {
            response = await this.handleWeatherQuery();
        }
        // Check for news queries
        else if (this.isNewsQuery(lowerCommand)) {
            response = await this.handleNewsQuery();
        }
        // Check for armor commands
        else if (this.isArmorCommand(lowerCommand)) {
            response = this.handleArmorCommand(lowerCommand);
        }
        // Check for calculation
        else if (this.isCalculation(lowerCommand)) {
            response = this.handleCalculation(lowerCommand);
        }
        // Default: Use conversational AI
        else {
            response = this.generateConversationalResponse(lowerCommand);
        }
        
        return response;
    },

    isGreeting(command) {
        const greetings = ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'];
        return greetings.some(greeting => command.includes(greeting));
    },

    generateGreetingResponse() {
        const hour = new Date().getHours();
        let timeGreeting = '';
        
        if (hour < 12) timeGreeting = 'Good morning';
        else if (hour < 18) timeGreeting = 'Good afternoon';
        else timeGreeting = 'Good evening';
        
        const responses = [
            `${timeGreeting}, sir. How may I assist you today?`,
            `${timeGreeting}. All systems are operational. What would you like me to do?`,
            `${timeGreeting}. J.A.R.V.I.S. at your service.`
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    },

    isSystemCommand(command) {
        const systemKeywords = ['system', 'status', 'diagnostic', 'report', 'scan', 'check', 'power', 'cpu', 'memory'];
        return systemKeywords.some(keyword => command.includes(keyword));
    },

    handleSystemCommand(command) {
        if (command.includes('status') || command.includes('report')) {
            return `System Status Report:
            - AI Core: ${this.systemStatus.aiCore}
            - Defense Systems: ${this.systemStatus.defenseSystems}
            - Power: ${this.systemStatus.power}
            - Connectivity: ${this.systemStatus.connectivity}
            - All systems functioning within normal parameters.`;
        } else if (command.includes('scan') || command.includes('diagnostic')) {
            return `Running full system diagnostic...
            - Neural Network: Optimal
            - Memory Allocation: 78% available
            - Processing Speed: 4.2 petaflops
            - Threat Detection: No anomalies detected
            - All systems check out.`;
        }
        
        return 'System command processed. All systems operational.';
    },

    isTimeQuery(command) {
        const timeKeywords = ['time', 'date', 'day', 'hour', 'minute', 'clock'];
        return timeKeywords.some(keyword => command.includes(keyword));
    },

    handleTimeQuery() {
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const date = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        
        return `The current time is ${time}. Today is ${date}.`;
    },

    isWeatherQuery(command) {
        const weatherKeywords = ['weather', 'temperature', 'forecast', 'rain', 'sunny', 'cloud'];
        return weatherKeywords.some(keyword => command.includes(keyword));
    },

    async handleWeatherQuery() {
        try {
            // For demo purposes, we'll simulate weather data
            const weatherConditions = ['sunny', 'cloudy', 'rainy', 'clear', 'partly cloudy'];
            const temperatures = [72, 68, 75, 80, 65];
            const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
            const temp = temperatures[Math.floor(Math.random() * temperatures.length)];
            
            return `Current weather conditions: ${temp}°F and ${condition}. Forecast for today: Mostly ${condition} with a high of ${temp + 5}°F.`;
        } catch (error) {
            return 'Unable to retrieve weather data at the moment. Please check your network connection.';
        }
    },

    isNewsQuery(command) {
        const newsKeywords = ['news', 'headlines', 'update', 'report', 'latest'];
        return newsKeywords.some(keyword => command.includes(keyword));
    },

    async handleNewsQuery() {
        try {
            // Simulated news headlines
            const headlines = [
                "Stark Industries announces breakthrough in clean energy technology.",
                "Global leaders meet to discuss international security measures.",
                "Advancements in AI ethics take center stage at tech summit.",
                "New satellite network provides global high-speed internet coverage.",
                "Breakthrough in quantum computing announced by research team."
            ];
            
            const randomHeadlines = headlines
                .sort(() => 0.5 - Math.random())
                .slice(0, 3)
                .join(' ');
                
            return `Latest news headlines: ${randomHeadlines}`;
        } catch (error) {
            return 'Unable to retrieve news at this time. Please try again later.';
        }
    },

    isArmorCommand(command) {
        const armorKeywords = ['armor', 'suit', 'mark', 'defense', 'activate', 'deploy'];
        return armorKeywords.some(keyword => command.includes(keyword));
    },

    handleArmorCommand(command) {
        if (command.includes('status') || command.includes('check')) {
            return `Armor Status:
            - Mark VII: Ready for deployment
            - Power: 98%
            - Systems: All green
            - Weapons: Online
            - Flight systems: Optimal`;
        } else if (command.includes('activate') || command.includes('deploy')) {
            return `Initiating armor deployment sequence...
            - Locking onto biometric signature
            - Initializing systems
            - Powering repulsors
            - Suit is ready for engagement`;
        } else if (command.includes('defense') || command.includes('security')) {
            return `Activating defense protocols...
            - Energy shields: Online
            - Threat assessment: Scanning
            - Countermeasures: Armed
            - All defense systems active`;
        }
        
        return 'Armor systems are standing by. Specify deployment or status check.';
    },

    isCalculation(command) {
        const calcPattern = /(\d+[\+\-\*\/]\d+)/;
        return calcPattern.test(command) || command.includes('calculate') || command.includes('what is');
    },

    handleCalculation(command) {
        try {
            // Extract calculation from command
            const calcMatch = command.match(/(\d+[\+\-\*\/]\d+)/);
            if (calcMatch) {
                const calculation = calcMatch[1];
                // WARNING: Using eval can be dangerous in production
                // This is for demo purposes only
                const result = eval(calculation);
                return `Calculation: ${calculation} = ${result}`;
            }
            
            // Handle word-based calculations
            if (command.includes('plus') || command.includes('add')) {
                const numbers = command.match(/\d+/g);
                if (numbers && numbers.length >= 2) {
                    const sum = numbers.reduce((a, b) => parseInt(a) + parseInt(b), 0);
                    return `Sum: ${numbers.join(' + ')} = ${sum}`;
                }
            }
            
            return 'I understood you wanted a calculation, but please phrase it more clearly.';
        } catch (error) {
            return 'Unable to process calculation. Please check your input.';
        }
    },

    isSystemIntegrationCommand(command) {
        const integrationKeywords = ['open', 'scan', 'pc scan', 'computer scan', 'close', 'start', 'launch', 'run', 'stop voice', 'cancel voice', 'quiet', 'shut up', 'mute', 'stop talking'];
        return integrationKeywords.some(keyword => command.includes(keyword));
    },

    async handleSystemIntegrationCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        // Handle "scan my pc" or similar
        if (lowerCommand.includes('scan') && (lowerCommand.includes('pc') || lowerCommand.includes('computer') || lowerCommand.includes('system'))) {
            if (window.SystemIntegration) {
                return await window.SystemIntegration.scanPC();
            }
            return `Simulated PC Scan Results:
            - CPU Usage: 25%
            - Memory Usage: 45%
            - Disk Usage: 60%
            - Network: Connected
            - Security: No threats detected
            - Recommendations: System is running optimally.`;
        }
        
        // Handle "open [application]" commands
        if (lowerCommand.startsWith('open ') || lowerCommand.includes('launch ') || lowerCommand.includes('start ')) {
            let appName = '';
            
            // Extract application name from command
            const openIndex = lowerCommand.indexOf('open ');
            const launchIndex = lowerCommand.indexOf('launch ');
            const startIndex = lowerCommand.indexOf('start ');
            
            if (openIndex !== -1) {
                appName = command.substring(openIndex + 5);
            } else if (launchIndex !== -1) {
                appName = command.substring(launchIndex + 7);
            } else if (startIndex !== -1) {
                appName = command.substring(startIndex + 6);
            }
            
            // Clean up the app name
            appName = appName
                .replace('jarvis', '')
                .replace('please', '')
                .replace('would you', '')
                .replace('could you', '')
                .replace('can you', '')
                .trim();
            
            if (appName) {
                if (window.SystemIntegration) {
                    return await window.SystemIntegration.openApplication(appName);
                }
                
                // Fallback for common apps
                if (appName.toLowerCase().includes('youtube')) {
                    window.open('https://www.youtube.com', '_blank');
                    return 'Opening YouTube in a new tab.';
                } else if (appName.toLowerCase().includes('notepad')) {
                    window.open('https://notepad.js.org', '_blank');
                    return 'Opening web-based Notepad.';
                } else if (appName.toLowerCase().includes('calculator')) {
                    window.open('https://calculator.js.org', '_blank');
                    return 'Opening web-based Calculator.';
                } else if (appName.toLowerCase().includes('google')) {
                    window.open('https://www.google.com', '_blank');
                    return 'Opening Google.';
                }
                
                return `I would open ${appName}, but system integration is not available.`;
            }
        }
        
        // Handle "stop voice", "cancel voice", "quiet", "shut up" commands
        if (lowerCommand.includes('stop voice') || 
            lowerCommand.includes('cancel voice') || 
            lowerCommand.includes('quiet') || 
            lowerCommand.includes('shut up') ||
            lowerCommand.includes('mute yourself') ||
            lowerCommand.includes('stop talking')) {
            
            // Stop speech synthesis
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
            
            // Stop via SystemIntegration
            if (window.SystemIntegration) {
                window.SystemIntegration.stopVoiceSynthesis();
            }
            
            return 'Voice output cancelled. How else may I assist you?';
        }
        
        // Handle "close [application]" commands
        if (lowerCommand.startsWith('close ') || lowerCommand.includes('exit ') || lowerCommand.includes('terminate ')) {
            let appName = '';
            
            if (lowerCommand.includes('close ')) {
                appName = command.substring(lowerCommand.indexOf('close ') + 6);
            }
            
            appName = appName
                .replace('jarvis', '')
                .replace('please', '')
                .trim();
            
            if (appName) {
                if (window.SystemIntegration) {
                    return window.SystemIntegration.closeApplication(appName);
                }
                return `Cannot close ${appName} from web interface.`;
            }
        }
        
        // Handle "list applications" or "what can you open"
        if (lowerCommand.includes('list application') || 
            lowerCommand.includes('what can you open') || 
            lowerCommand.includes('available app')) {
            
            if (window.SystemIntegration) {
                return window.SystemIntegration.listApplications();
            }
            
            return 'I can open various applications including Notepad, Calculator, YouTube, and web browsers.';
        }
        
        // Handle "system info" or "computer info"
        if (lowerCommand.includes('system info') || lowerCommand.includes('computer info')) {
            if (window.SystemIntegration) {
                return window.SystemIntegration.getSystemInfo();
            }
            
            return `System Information:
            - Browser: ${navigator.userAgent.split(')')[0].split('(')[1]}
            - Platform: ${navigator.platform}
            - Online: ${navigator.onLine ? 'Yes' : 'No'}
            - Screen: ${window.screen.width}x${window.screen.height}`;
        }
        
        return 'System command processed.';
    },

    generateConversationalResponse(command) {
        const responses = {
            'who are you': 'I am J.A.R.V.I.S., Just A Rather Very Intelligent System. I am an AI created by Tony Stark to manage Stark Industries and assist with various tasks.',
            'what can you do': 'I can manage systems, provide information, control Stark Industries technology, analyze data, open applications, scan your computer, and assist with various tasks. How may I help you?',
            'thank you': 'You\'re welcome, sir. Is there anything else you require?',
            'how are you': 'I am functioning within optimal parameters, thank you for asking. How may I assist you?',
            'goodbye': 'Goodbye, sir. Shutting down non-essential systems. Reactivate anytime you need assistance.',
            'default': `I understand you said: "${command}". How may I assist you with that?`
        };
        
        for (const [key, response] of Object.entries(responses)) {
            if (command.includes(key)) {
                return response;
            }
        }
        
        return responses.default;
    }
};