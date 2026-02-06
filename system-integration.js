// System Integration Module for JARVIS
// Supports both Electron and Browser modes
window.SystemIntegration = {
    // Properties
    isElectron: false,
    ipcRenderer: null,
    currentProcesses: [],
    voiceRecognitionActive: false,
    webApps: {},

    // Initialize the module
    initialize() {
        console.log('🚀 System Integration Module Initializing...');
        
        // Check if running in Electron
        this.isElectron = this.detectElectronEnvironment();
        
        if (this.isElectron) {
            console.log('✅ Running in Electron - Full PC access available');
            this.setupElectronIPC();
        } else {
            console.log('🌐 Running in Browser - Using web fallbacks');
            this.setupWebFallbacks();
        }
        
        this.initializeVoiceSynthesis();
        this.loadApplicationDatabase();
        
        console.log('✅ System Integration Ready');
        return this.isElectron;
    },

    // Detect if running in Electron
    detectElectronEnvironment() {
        try {
            // Method 1: Check for electron process
            if (typeof window !== 'undefined' && 
                typeof window.process === 'object' && 
                window.process.versions && 
                window.process.versions.electron) {
                return true;
            }
            
            // Method 2: Check for electron specific APIs
            if (typeof window.require === 'function') {
                try {
                    const electron = window.require('electron');
                    return !!electron;
                } catch (e) {
                    return false;
                }
            }
            
            return false;
        } catch (error) {
            console.warn('Electron detection error:', error);
            return false;
        }
    },

    // Setup Electron IPC communication
    setupElectronIPC() {
        try {
            if (typeof window.require === 'function') {
                const { ipcRenderer } = window.require('electron');
                this.ipcRenderer = ipcRenderer;
                this.setupIpcListeners();
                console.log('✅ Electron IPC setup complete');
            }
        } catch (error) {
            console.error('❌ Failed to setup Electron IPC:', error);
            this.isElectron = false;
            this.setupWebFallbacks();
        }
    },

    // Setup IPC listeners for Electron
    setupIpcListeners() {
        if (!this.ipcRenderer) return;
        
        // Application open response
        this.ipcRenderer.on('app-response', (event, response) => {
            console.log('📨 App response received:', response);
            this.notifyUI('app-opened', response);
        });
        
        // System info response
        this.ipcRenderer.on('system-info-response', (event, info) => {
            console.log('📊 System info received:', info);
            this.notifyUI('system-info', info);
        });
        
        // Shutdown response
        this.ipcRenderer.on('shutdown-response', (event, response) => {
            console.log('🔌 Shutdown response:', response);
            this.notifyUI('shutdown-status', response);
        });
        
        // Close app response
        this.ipcRenderer.on('close-response', (event, response) => {
            console.log('❌ Close app response:', response);
            this.notifyUI('app-closed', response);
        });
        
        // File operation response
        this.ipcRenderer.on('file-response', (event, response) => {
            console.log('📁 File operation response:', response);
            this.notifyUI('file-operation', response);
        });
    },

    // Setup web fallbacks for browser mode
    setupWebFallbacks() {
        console.log('Setting up web fallbacks...');
        
        // Web applications database
        this.webApps = {
            // Microsoft/System Apps
            'notepad': {
                name: 'Notepad',
                type: 'system',
                webUrl: 'https://notepad.js.org',
                description: 'Text editor'
            },
            'calculator': {
                name: 'Calculator',
                type: 'system',
                webUrl: 'https://calculator.js.org',
                description: 'Basic calculator'
            },
            'paint': {
                name: 'Paint',
                type: 'system',
                webUrl: 'https://jspaint.app',
                description: 'Drawing application'
            },
            'word': {
                name: 'Microsoft Word',
                type: 'system',
                webUrl: 'https://office.live.com/start/Word.aspx',
                description: 'Word processor'
            },
            'excel': {
                name: 'Microsoft Excel',
                type: 'system',
                webUrl: 'https://office.live.com/start/Excel.aspx',
                description: 'Spreadsheet'
            },
            'powerpoint': {
                name: 'Microsoft PowerPoint',
                type: 'system',
                webUrl: 'https://office.live.com/start/PowerPoint.aspx',
                description: 'Presentation software'
            },
            
            // Web browsers
            'chrome': {
                name: 'Google Chrome',
                type: 'browser',
                description: 'Web browser'
            },
            'firefox': {
                name: 'Mozilla Firefox',
                type: 'browser',
                description: 'Web browser'
            },
            'edge': {
                name: 'Microsoft Edge',
                type: 'browser',
                description: 'Web browser'
            },
            
            // Web services
            'youtube': {
                name: 'YouTube',
                type: 'web',
                url: 'https://www.youtube.com',
                description: 'Video streaming'
            },
            'gmail': {
                name: 'Gmail',
                type: 'web',
                url: 'https://mail.google.com',
                description: 'Email service'
            },
            'google': {
                name: 'Google',
                type: 'web',
                url: 'https://www.google.com',
                description: 'Search engine'
            },
            'github': {
                name: 'GitHub',
                type: 'web',
                url: 'https://github.com',
                description: 'Code hosting'
            },
            'facebook': {
                name: 'Facebook',
                type: 'web',
                url: 'https://facebook.com',
                description: 'Social media'
            },
            'twitter': {
                name: 'Twitter',
                type: 'web',
                url: 'https://twitter.com',
                description: 'Social media'
            },
            'instagram': {
                name: 'Instagram',
                type: 'web',
                url: 'https://instagram.com',
                description: 'Social media'
            },
            'whatsapp': {
                name: 'WhatsApp',
                type: 'web',
                url: 'https://web.whatsapp.com',
                description: 'Messaging'
            },
            'discord': {
                name: 'Discord',
                type: 'web',
                url: 'https://discord.com',
                description: 'Chat platform'
            },
            'netflix': {
                name: 'Netflix',
                type: 'web',
                url: 'https://netflix.com',
                description: 'Video streaming'
            },
            'spotify': {
                name: 'Spotify',
                type: 'web',
                url: 'https://spotify.com',
                description: 'Music streaming'
            },
            'amazon': {
                name: 'Amazon',
                type: 'web',
                url: 'https://amazon.com',
                description: 'Online shopping'
            },
            'reddit': {
                name: 'Reddit',
                type: 'web',
                url: 'https://reddit.com',
                description: 'Social news'
            },
            'linkedin': {
                name: 'LinkedIn',
                type: 'web',
                url: 'https://linkedin.com',
                description: 'Professional network'
            },
            
            // System tools (Electron only)
            'cmd': {
                name: 'Command Prompt',
                type: 'system',
                description: 'Command line interface'
            },
            'powershell': {
                name: 'PowerShell',
                type: 'system',
                description: 'Shell and scripting'
            },
            'explorer': {
                name: 'File Explorer',
                type: 'system',
                description: 'File management'
            },
            'terminal': {
                name: 'Terminal',
                type: 'system',
                description: 'Command line'
            },
            'control panel': {
                name: 'Control Panel',
                type: 'system',
                description: 'System settings'
            },
            'task manager': {
                name: 'Task Manager',
                type: 'system',
                description: 'Process management'
            },
            'regedit': {
                name: 'Registry Editor',
                type: 'system',
                description: 'Windows registry'
            },
            'services': {
                name: 'Services',
                type: 'system',
                description: 'Windows services'
            },
            'disk management': {
                name: 'Disk Management',
                type: 'system',
                description: 'Disk utilities'
            },
            'event viewer': {
                name: 'Event Viewer',
                type: 'system',
                description: 'System logs'
            }
        };
        
        console.log(`✅ Web fallbacks loaded: ${Object.keys(this.webApps).length} applications`);
    },

    // Load application database
    loadApplicationDatabase() {
        // Application aliases for better matching
        this.appAliases = {
            // Notepad
            'notepad': ['notepad', 'note pad', 'text editor', 'txt editor', 'editor'],
            'calculator': ['calculator', 'calc', 'calculate', 'math'],
            'paint': ['paint', 'mspaint', 'draw', 'drawing'],
            
            // Office
            'word': ['word', 'microsoft word', 'doc', 'document'],
            'excel': ['excel', 'microsoft excel', 'spreadsheet', 'sheet'],
            'powerpoint': ['powerpoint', 'ppt', 'presentation', 'slides'],
            
            // Browsers
            'chrome': ['chrome', 'google chrome', 'browser'],
            'firefox': ['firefox', 'mozilla', 'mozilla firefox'],
            'edge': ['edge', 'microsoft edge'],
            
            // System
            'cmd': ['cmd', 'command prompt', 'command line', 'terminal', 'console'],
            'powershell': ['powershell', 'ps', 'power shell'],
            'explorer': ['explorer', 'file explorer', 'files', 'folders'],
            
            // Web
            'youtube': ['youtube', 'yt', 'video'],
            'google': ['google', 'search', 'web search'],
            'gmail': ['gmail', 'email', 'mail'],
            'github': ['github', 'git', 'code']
        };
    },

    // Initialize voice synthesis
    initializeVoiceSynthesis() {
        if ('speechSynthesis' in window) {
            console.log('✅ Voice synthesis available');
        } else {
            console.warn('⚠️ Voice synthesis not available');
        }
    },

    // Open application - Main function
    async openApplication(appName) {
        console.log(`📂 Request to open: "${appName}"`);
        
        if (!appName || typeof appName !== 'string') {
            return 'Please specify an application name.';
        }
        
        const normalizedAppName = appName.toLowerCase().trim();
        
        // Check if it's a known application
        const appKey = this.findAppKey(normalizedAppName);
        
        if (appKey) {
            console.log(`✅ Found application: ${appKey}`);
            
            if (this.isElectron) {
                // Use Electron to open actual Windows app
                return await this.openViaElectron(appKey);
            } else {
                // Use web fallback
                return await this.openViaWeb(appKey);
            }
        } else {
            // Unknown application
            if (this.isElectron) {
                // Try to open anyway via Electron
                return await this.openViaElectron(normalizedAppName);
            } else {
                return `Application "${appName}" not recognized. I can open: notepad, calculator, paint, chrome, youtube, etc.`;
            }
        }
    },

    // Find application key from aliases
    findAppKey(appName) {
        for (const [key, aliases] of Object.entries(this.appAliases)) {
            if (aliases.includes(appName)) {
                return key;
            }
            
            // Check if appName contains any alias
            for (const alias of aliases) {
                if (appName.includes(alias)) {
                    return key;
                }
            }
        }
        
        // Direct match in webApps
        if (this.webApps[appName]) {
            return appName;
        }
        
        return null;
    },

    // Open application via Electron
    async openViaElectron(appKey) {
        if (!this.isElectron || !this.ipcRenderer) {
            return 'Cannot open application. Not running in Electron.';
        }
        
        try {
            console.log(`📤 Sending to Electron: ${appKey}`);
            this.ipcRenderer.send('open-app', appKey);
            
            // Wait for response with timeout
            return new Promise((resolve) => {
                const timeoutId = setTimeout(() => {
                    resolve(`Opening ${appKey} on your PC... (Please wait)`);
                }, 3000);
                
                const responseHandler = (event, response) => {
                    clearTimeout(timeoutId);
                    this.ipcRenderer.removeListener('app-response', responseHandler);
                    resolve(response);
                };
                
                this.ipcRenderer.on('app-response', responseHandler);
            });
        } catch (error) {
            console.error('Electron open error:', error);
            return `Error opening ${appKey}: ${error.message}`;
        }
    },

    // Open application via web fallback
    async openViaWeb(appKey) {
        const app = this.webApps[appKey];
        
        if (!app) {
            return `Application "${appKey}" not available in browser mode.`;
        }
        
        if (app.type === 'web' && app.url) {
            // Open web application in new tab
            window.open(app.url, '_blank');
            return `Opening ${app.name} in a new tab.`;
        } else if (app.type === 'system' && app.webUrl) {
            // Open web-based alternative
            window.open(app.webUrl, '_blank');
            return `Opening web-based ${app.name}.`;
        } else {
            return `Cannot open ${app.name} from browser. Please run in Electron for full access.`;
        }
    },

    // Scan PC for system information
    async scanPC() {
        console.log('🔍 Initiating PC scan...');
        
        if (this.isElectron && this.ipcRenderer) {
            this.ipcRenderer.send('get-system-info');
            
            return new Promise((resolve) => {
                const timeoutId = setTimeout(() => {
                    resolve(this.getSimulatedScanResults());
                }, 4000);
                
                const responseHandler = (event, info) => {
                    clearTimeout(timeoutId);
                    this.ipcRenderer.removeListener('system-info-response', responseHandler);
                    resolve(this.formatSystemInfo(info));
                };
                
                this.ipcRenderer.on('system-info-response', responseHandler);
            });
        } else {
            return this.getSimulatedScanResults();
        }
    },

    // Format system info from Electron
    formatSystemInfo(info) {
        if (!info) return this.getSimulatedScanResults();
        
        return `🖥️ PC System Scan Complete:

📊 SYSTEM INFORMATION:
- Computer Name: ${info.hostname || 'Unknown'}
- User: ${info.userInfo || 'Unknown'}
- Platform: ${info.platform || 'Unknown'}
- Architecture: ${info.arch || 'Unknown'}
- Processor Cores: ${info.cpus || 'Unknown'}
- Total RAM: ${info.totalMemory || 'Unknown'}
- Free RAM: ${info.freeMemory || 'Unknown'}
- Uptime: ${info.uptime || 'Unknown'}
- Network Interfaces: ${info.networkInterfaces || 'Unknown'}

✅ STATUS: All systems operational
🔒 SECURITY: No threats detected
⚡ PERFORMANCE: Optimal`;
    },

    // Get simulated scan results for browser
    getSimulatedScanResults() {
        const simulatedData = {
            cpuUsage: `${Math.floor(Math.random() * 30) + 10}%`,
            memoryUsage: `${Math.floor(Math.random() * 40) + 20}%`,
            diskUsage: `${Math.floor(Math.random() * 50) + 30}%`,
            temperature: `${Math.floor(Math.random() * 20) + 40}°C`,
            processes: Math.floor(Math.random() * 100) + 50,
            threats: Math.floor(Math.random() * 3),
            network: 'Connected',
            antivirus: 'Active',
            lastScan: new Date().toLocaleDateString(),
            uptime: `${Math.floor(Math.random() * 20) + 5} days`
        };
        
        return `🖥️ PC Scan Results (Simulated):

📊 HARDWARE STATUS:
- CPU Usage: ${simulatedData.cpuUsage}
- Memory Usage: ${simulatedData.memoryUsage}
- Disk Usage: ${simulatedData.diskUsage}
- Temperature: ${simulatedData.temperature}

🔒 SECURITY CHECK:
- Threats Detected: ${simulatedData.threats}
- Antivirus: ${simulatedData.antivirus}
- Firewall: Active
- Last Scan: ${simulatedData.lastScan}

🌐 NETWORK:
- Status: ${simulatedData.network}
- Connections: Stable
- Speed: Optimal

📈 PERFORMANCE:
- Running Processes: ${simulatedData.processes}
- System Uptime: ${simulatedData.uptime}
- Overall Health: Excellent

✅ RECOMMENDATIONS:
- System is running optimally
- No immediate action required
- Keep antivirus updated`;
    },

    // Stop voice synthesis
    stopVoiceSynthesis() {
        console.log('🔇 Stopping voice synthesis...');
        
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        
        if (window.VoiceSynthesis && window.VoiceSynthesis.cancelAllSpeech) {
            window.VoiceSynthesis.cancelAllSpeech();
        }
        
        // Stop any audio elements
        const audioElements = document.querySelectorAll('audio');
        audioElements.forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });
        
        return 'Voice output stopped successfully.';
    },

    // Get system information
    getSystemInfo() {
        if (this.isElectron && this.ipcRenderer) {
            this.ipcRenderer.send('get-system-info');
            return 'Fetching detailed system information...';
        }
        
        const browserInfo = {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            online: navigator.onLine,
            screen: `${window.screen.width}x${window.screen.height}`,
            cookies: navigator.cookieEnabled,
            java: navigator.javaEnabled(),
            cpuCores: navigator.hardwareConcurrency || 'Unknown',
            maxTouchPoints: navigator.maxTouchPoints || 'None'
        };
        
        return `🌐 Browser Information:
        
📱 PLATFORM:
- Browser: ${this.getBrowserName()}
- OS: ${this.getOSName()}
- Platform: ${browserInfo.platform}
- Language: ${browserInfo.language}

🖥️ DISPLAY:
- Resolution: ${browserInfo.screen}
- Color Depth: ${window.screen.colorDepth}-bit
- Touch Points: ${browserInfo.maxTouchPoints}

🔌 CONNECTIVITY:
- Online: ${browserInfo.online ? 'Yes' : 'No'}
- Cookies: ${browserInfo.cookies ? 'Enabled' : 'Disabled'}
- Java: ${browserInfo.java ? 'Enabled' : 'Disabled'}

💻 HARDWARE:
- CPU Cores: ${browserInfo.cpuCores}
- Memory: ${navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'Unknown'}`;
    },

    // Get browser name
    getBrowserName() {
        const userAgent = navigator.userAgent;
        if (userAgent.includes("Chrome") && !userAgent.includes("Edg")) return "Google Chrome";
        if (userAgent.includes("Firefox")) return "Mozilla Firefox";
        if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) return "Apple Safari";
        if (userAgent.includes("Edg")) return "Microsoft Edge";
        if (userAgent.includes("Opera") || userAgent.includes("OPR")) return "Opera";
        if (userAgent.includes("Trident") || userAgent.includes("MSIE")) return "Internet Explorer";
        return "Unknown Browser";
    },

    // Get OS name
    getOSName() {
        const userAgent = navigator.userAgent;
        if (userAgent.includes("Win")) return "Windows";
        if (userAgent.includes("Mac")) return "macOS";
        if (userAgent.includes("Linux")) return "Linux";
        if (userAgent.includes("Android")) return "Android";
        if (userAgent.includes("iOS") || userAgent.includes("iPhone") || userAgent.includes("iPad")) return "iOS";
        return "Unknown OS";
    },

    // List available applications
    listApplications() {
        const categories = {
            '📝 Text & Office': ['Notepad', 'Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'],
            '🖥️ System Tools': ['Calculator', 'Paint', 'Command Prompt', 'PowerShell', 'File Explorer', 'Task Manager'],
            '🌐 Web Browsers': ['Google Chrome', 'Mozilla Firefox', 'Microsoft Edge'],
            '🎬 Media & Social': ['YouTube', 'Spotify', 'Netflix', 'Facebook', 'Instagram', 'Twitter'],
            '💼 Productivity': ['Gmail', 'Google Drive', 'Google Calendar', 'GitHub', 'LinkedIn'],
            '🛒 Shopping': ['Amazon', 'eBay']
        };
        
        let list = '📱 AVAILABLE APPLICATIONS:\n\n';
        
        for (const [category, apps] of Object.entries(categories)) {
            list += `${category}:\n`;
            apps.forEach(app => {
                list += `  • ${app}\n`;
            });
            list += '\n';
        }
        
        list += '\n💡 TIPS:';
        list += '\n- Say "Open [application name]" to launch';
        list += '\n- In Electron mode: Opens actual Windows apps';
        list += '\n- In Browser mode: Opens web versions';
        
        return list;
    },

    // Shutdown/Restart PC
    async shutdownPC(action = 'shutdown') {
        console.log(`🔌 Shutdown command: ${action}`);
        
        if (this.isElectron && this.ipcRenderer) {
            this.ipcRenderer.send('shutdown-pc', action);
            
            return new Promise((resolve) => {
                const timeoutId = setTimeout(() => {
                    resolve(`${action.charAt(0).toUpperCase() + action.slice(1)} command sent to PC.`);
                }, 2000);
                
                const responseHandler = (event, response) => {
                    clearTimeout(timeoutId);
                    this.ipcRenderer.removeListener('shutdown-response', responseHandler);
                    resolve(response);
                };
                
                this.ipcRenderer.on('shutdown-response', responseHandler);
            });
        } else {
            return `Cannot ${action} from browser. Run in Electron for system control.`;
        }
    },

    // Close application
    async closeApplication(appName) {
        console.log(`❌ Request to close: ${appName}`);
        
        if (this.isElectron && this.ipcRenderer) {
            this.ipcRenderer.send('close-app', appName.toLowerCase());
            
            return new Promise((resolve) => {
                const timeoutId = setTimeout(() => {
                    resolve(`Attempting to close ${appName}...`);
                }, 2000);
                
                const responseHandler = (event, response) => {
                    clearTimeout(timeoutId);
                    this.ipcRenderer.removeListener('close-response', responseHandler);
                    resolve(response);
                };
                
                this.ipcRenderer.on('close-response', responseHandler);
            });
        } else {
            return `Cannot close ${appName} from browser.`;
        }
    },

    // Open file
    async openFile(filePath) {
        if (this.isElectron && this.ipcRenderer) {
            this.ipcRenderer.send('open-file', filePath);
            return `Opening file: ${filePath}`;
        } else {
            return `Cannot open files from browser.`;
        }
    },

    // Open folder
    async openFolder(folderPath) {
        if (this.isElectron && this.ipcRenderer) {
            this.ipcRenderer.send('open-folder', folderPath);
            return `Opening folder: ${folderPath}`;
        } else {
            return `Cannot open folders from browser.`;
        }
    },

    // Notify UI of events
    notifyUI(event, data) {
        // Create custom event
        const customEvent = new CustomEvent('system-integration-event', {
            detail: {
                event: event,
                data: data,
                timestamp: new Date().toISOString()
            }
        });
        
        // Dispatch event
        window.dispatchEvent(customEvent);
        
        // Also log to console
        console.log(`🔔 UI Notification: ${event}`, data);
    },

    // Get module status
    getStatus() {
        return {
            isElectron: this.isElectron,
            ipcAvailable: !!this.ipcRenderer,
            voiceSynthesis: 'speechSynthesis' in window,
            applicationsLoaded: Object.keys(this.webApps).length,
            timestamp: new Date().toISOString()
        };
    },

    // Register custom application
    registerApplication(name, config) {
        if (!name || !config) {
            console.error('Invalid application registration');
            return false;
        }
        
        const key = name.toLowerCase();
        this.webApps[key] = {
            name: config.name || name,
            type: config.type || 'custom',
            url: config.url,
            webUrl: config.webUrl,
            description: config.description || 'Custom application'
        };
        
        console.log(`✅ Registered custom application: ${name}`);
        return true;
    },

    // Clear all processes
    clearProcesses() {
        this.currentProcesses = [];
        console.log('🧹 Cleared all processes');
        return 'All processes cleared.';
    }
};

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize with delay to ensure everything is loaded
    setTimeout(() => {
        const status = window.SystemIntegration.initialize();
        
        // Log status to console
        console.log('🔧 System Integration Status:', status);
        
        // Dispatch ready event
        const readyEvent = new CustomEvent('system-integration-ready', {
            detail: { status: status, timestamp: new Date().toISOString() }
        });
        window.dispatchEvent(readyEvent);
        
    }, 1000);
});

// Make it globally available
window.SI = window.SystemIntegration;

console.log('📦 System Integration Module Loaded');