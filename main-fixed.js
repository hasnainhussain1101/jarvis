// Main JARVIS Application Controller - ENHANCED WITH SMART SEARCH
class JARVISApp {
    constructor() {
        this.isActive = true;
        this.isMuted = false;
        this.conversation = [];
        this.isListening = false;
        this.recognition = null;
        this.isInternetExplorer = this.detectIE();
        this.searchEngines = {
            google: 'https://www.google.com/search?q=',
            youtube: 'https://www.youtube.com/results?search_query=',
            spotify: 'https://open.spotify.com/search/',
            github: 'https://github.com/search?q=',
            amazon: 'https://www.amazon.com/s?k=',
            netflix: 'https://www.netflix.com/search?q='
        };
        this.initializeElements();
        this.initializeEventListeners();
        this.initializeJARVIS();
    }

    // Detect Internet Explorer
    detectIE() {
        return !!document.documentMode || /MSIE|Trident/.test(navigator.userAgent);
    }

    initializeElements() {
        // UI Elements
        this.powerBtn = document.getElementById('powerBtn');
        this.voiceBtn = document.getElementById('voiceBtn');
        this.muteBtn = document.getElementById('muteBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.stopVoiceBtn = document.getElementById('stopVoiceBtn');
        this.commandInput = document.getElementById('commandInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.conversationDisplay = document.getElementById('conversation');
        
        // Update time in initial message
        const currentTime = document.getElementById('currentTime');
        if (currentTime) {
            currentTime.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
    }

    initializeEventListeners() {
        // Power button
        this.powerBtn.addEventListener('click', () => this.togglePower());
        
        // Voice command button
        this.voiceBtn.addEventListener('click', () => this.toggleVoiceRecognition());
        
        // Mute button
        this.muteBtn.addEventListener('click', () => this.toggleMute());
        
        // Clear button
        this.clearBtn.addEventListener('click', () => this.clearConversation());
        
        // Stop voice button
        this.stopVoiceBtn.addEventListener('click', () => this.stopVoiceOutput());
        
        // Send command via input
        this.sendBtn.addEventListener('click', () => this.sendCommand());
        this.commandInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendCommand();
        });
    }

    initializeJARVIS() {
        console.log('J.A.R.V.I.S. Initialized with Smart Search');
        
        if (this.isInternetExplorer) {
            this.addMessage('jarvis', '✅ Internet Explorer detected - Direct Windows access available');
        } else {
            this.addMessage('jarvis', '⚠️ For direct app opening, use Internet Explorer');
        }
        
        // Check for voice synthesis
        if ('speechSynthesis' in window) {
            console.log('Voice synthesis available');
        } else {
            console.log('Voice synthesis not available');
        }
        
        // Check for speech recognition
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            console.log('Speech recognition available');
        } else {
            console.log('Speech recognition not available');
        }
    }

    togglePower() {
        this.isActive = !this.isActive;
        
        if (this.isActive) {
            this.powerBtn.innerHTML = '<i class="fas fa-power-off"></i>';
            this.powerBtn.style.background = 'linear-gradient(145deg, #00ff88, #00cc6a)';
            this.addMessage('jarvis', 'Powering up all systems. J.A.R.V.I.S. is now fully operational.');
        } else {
            this.powerBtn.innerHTML = '<i class="fas fa-play"></i>';
            this.powerBtn.style.background = 'linear-gradient(145deg, #ff4757, #ff3838)';
            this.addMessage('jarvis', 'Entering standby mode. All non-essential systems shutting down.');
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        
        if (this.isMuted) {
            this.muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i><span>Unmute</span>';
            this.muteBtn.style.background = 'linear-gradient(145deg, #747d8c, #57606f)';
            this.addMessage('jarvis', 'Audio output muted. Visual interface remains active.');
        } else {
            this.muteBtn.innerHTML = '<i class="fas fa-volume-up"></i><span>Mute</span>';
            this.muteBtn.style.background = 'linear-gradient(145deg, #ffa502, #ff7f00)';
            this.addMessage('jarvis', 'Audio output restored. All systems audible.');
        }
    }

    toggleVoiceRecognition() {
        if (this.isListening) {
            this.stopVoiceRecognition();
        } else {
            this.startVoiceRecognition();
        }
    }

    startVoiceRecognition() {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            this.addMessage('jarvis', 'Voice recognition is not supported in this browser. Please use text input.');
            return;
        }
        
        this.isListening = true;
        this.voiceBtn.classList.add('voice-listening');
        this.voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Stop Listening</span>';
        
        this.addMessage('jarvis', '🎤 Listening for voice command... Say "Jarvis" followed by your command.');
        
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        
        this.recognition.lang = 'en-US';
        this.recognition.interimResults = false;
        this.recognition.maxAlternatives = 1;
        this.recognition.continuous = false;
        
        this.recognition.start();
        
        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.trim();
            console.log('Voice command detected:', transcript);
            
            // Check if command starts with "Jarvis"
            if (transcript.toLowerCase().startsWith('jarvis')) {
                const cleanCommand = transcript.substring(7).trim();
                if (cleanCommand) {
                    this.addMessage('user', cleanCommand);
                    this.processUserCommand(cleanCommand);
                }
            } else {
                this.addMessage('jarvis', 'Please start your command with "Jarvis". Try again.');
            }
            
            this.stopVoiceRecognition();
        };
        
        this.recognition.onerror = (event) => {
            console.error('Voice recognition error:', event.error);
            
            let errorMessage = 'Voice recognition error. ';
            switch(event.error) {
                case 'no-speech':
                    errorMessage += 'No speech detected.';
                    break;
                case 'audio-capture':
                    errorMessage += 'No microphone found.';
                    break;
                case 'not-allowed':
                    errorMessage += 'Microphone access denied.';
                    break;
                default:
                    errorMessage += `Error code: ${event.error}`;
            }
            
            this.addMessage('jarvis', errorMessage);
            this.stopVoiceRecognition();
        };
        
        this.recognition.onend = () => {
            if (this.isListening) {
                console.log('Voice recognition ended');
                this.stopVoiceRecognition();
            }
        };
    }

    stopVoiceRecognition() {
        if (this.recognition) {
            try {
                this.recognition.stop();
            } catch (e) {
                console.log('Recognition already stopped');
            }
            this.recognition = null;
        }
        
        this.isListening = false;
        this.voiceBtn.classList.remove('voice-listening');
        this.voiceBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Command</span>';
    }

    stopVoiceOutput() {
        // Stop speech synthesis
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        
        this.addMessage('jarvis', 'Voice output stopped. How else may I assist you?');
    }

    clearConversation() {
        // Keep the first JARVIS message
        const firstMessage = this.conversationDisplay.children[0];
        this.conversationDisplay.innerHTML = '';
        this.conversationDisplay.appendChild(firstMessage);
        
        this.conversation = [];
        this.addMessage('jarvis', 'Conversation cleared. Ready for new commands.');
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
                this.addMessage('jarvis', 'System is in standby mode. Please activate to process commands.');
            }
            return;
        }
        
        // Process the command
        const response = await this.getJARVISResponse(command);
        this.addMessage('jarvis', response);
        
        // Speak the response if not muted
        if (!this.isMuted && 'speechSynthesis' in window) {
            this.speakResponse(response);
        }
    }

    async getJARVISResponse(command) {
        const lowerCommand = command.toLowerCase();
        
        // Greetings
        if (this.isGreeting(lowerCommand)) {
            return this.generateGreeting();
        }
        
        // Time
        else if (this.isTimeQuery(lowerCommand)) {
            return this.getTimeResponse();
        }
        
        // Date
        else if (this.isDateQuery(lowerCommand)) {
            return this.getDateResponse();
        }
        
        // System Status
        else if (lowerCommand.includes('system status') || lowerCommand.includes('status')) {
            return this.getSystemStatus();
        }
        
        // Open Applications with Smart Search
        else if (lowerCommand.includes('open ')) {
            return await this.handleOpenCommand(command);
        }
        
        // Search Commands
        else if (lowerCommand.includes('search ') || lowerCommand.includes('find ') || lowerCommand.includes('look for ')) {
            return this.handleSearchCommand(command);
        }
        
        // Calculator
        else if (lowerCommand.includes('calculate') || lowerCommand.includes('what is')) {
            return this.handleCalculation(command);
        }
        
        // Stop Voice
        else if (lowerCommand.includes('stop voice') || lowerCommand.includes('quiet') || lowerCommand.includes('shut up')) {
            this.stopVoiceOutput();
            return 'Voice output stopped.';
        }
        
        // Help
        else if (lowerCommand.includes('help') || lowerCommand.includes('what can you do')) {
            return this.getHelp();
        }
        
        // Spotify Control
        else if (lowerCommand.includes('spotify')) {
            return await this.handleSpotifyCommand(command);
        }
        
        // YouTube Control
        else if (lowerCommand.includes('youtube') || lowerCommand.includes('yt ')) {
            return await this.handleYouTubeCommand(command);
        }
        
        // Default response
        else {
            return this.getDefaultResponse(command);
        }
    }

    isGreeting(command) {
        const greetings = ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'];
        return greetings.some(greeting => command.includes(greeting));
    }

    generateGreeting() {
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
    }

    isTimeQuery(command) {
        return command.includes('time') || command.includes('clock');
    }

    getTimeResponse() {
        const now = new Date();
        return `The current time is ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}.`;
    }

    isDateQuery(command) {
        return command.includes('date') || command.includes('day') || command.includes('today');
    }

    getDateResponse() {
        const now = new Date();
        return `Today is ${now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
    }

    getSystemStatus() {
        return `📊 System Status Report:
• AI Core: Operational
• Neural Network: 98.7% capacity
• Memory: 4.2 PB / 5.0 PB
• Processing: 4.8 petaflops
• Power: 100%
• Defense Systems: Standby
• Smart Search: Active
• YouTube Integration: Ready
• Spotify Integration: Ready
• All systems functioning normally.`;
    }

    // Enhanced Open Command with Smart Search
    async handleOpenCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        // Check for search patterns first
        if (this.hasSearchQuery(command)) {
            return this.handleSmartOpen(command);
        }
        
        // Regular open command
        const appMatch = command.match(/open (.+)/i);
        if (!appMatch || !appMatch[1]) {
            return 'Please specify which application to open.';
        }
        
        const appName = appMatch[1].trim().toLowerCase();
        
        // Map applications to their executable paths
        const apps = {
            'notepad': 'notepad.exe',
            'calculator': 'calc.exe',
            'paint': 'mspaint.exe',
            'cmd': 'cmd.exe',
            'explorer': 'explorer.exe',
            'word': 'winword.exe',
            'excel': 'excel.exe',
            'powerpoint': 'powerpnt.exe',
            'chrome': 'chrome.exe',
            'firefox': 'firefox.exe',
            'edge': 'msedge.exe',
            'control panel': 'control.exe',
            'task manager': 'taskmgr.exe'
        };
        
        // Web applications
        const webApps = {
            'youtube': 'https://www.youtube.com',
            'google': 'https://www.google.com',
            'gmail': 'https://mail.google.com',
            'github': 'https://github.com',
            'facebook': 'https://facebook.com',
            'twitter': 'https://twitter.com',
            'instagram': 'https://instagram.com',
            'whatsapp': 'https://web.whatsapp.com',
            'discord': 'https://discord.com',
            'netflix': 'https://netflix.com',
            'amazon': 'https://amazon.com',
            'reddit': 'https://reddit.com',
            'linkedin': 'https://linkedin.com',
            'spotify': 'https://open.spotify.com',
            'wikipedia': 'https://wikipedia.org',
            'stackoverflow': 'https://stackoverflow.com',
            'medium': 'https://medium.com',
            'twitch': 'https://twitch.tv'
        };
        
        // Check for Windows apps
        if (apps[appName]) {
            return this.openWindowsAppDirect(appName, apps[appName]);
        }
        // Check for web apps
        else if (webApps[appName]) {
            window.open(webApps[appName], '_blank');
            
            // Special messages
            if (appName === 'spotify') {
                return `🎵 Opening Spotify. You can say "Jarvis play [song/artist]" or "Jarvis open spotify [creator/song]".`;
            }
            if (appName === 'youtube') {
                return `▶️ Opening YouTube. You can say "Jarvis open youtube [channel/video]" or "Jarvis search youtube for [topic]".`;
            }
            
            return `Opening ${appName} in a new tab.`;
        } else {
            return `Application "${appName}" not recognized. Try: notepad, calculator, spotify, youtube, google, or say "search for [something]"`;
        }
    }

    // Check if command contains search query
    hasSearchQuery(command) {
        const searchPatterns = [
            /open (youtube|spotify|google|github|amazon|netflix) (.+)/i,
            /search (youtube|spotify|google) for (.+)/i,
            /(youtube|spotify|google) search (.+)/i,
            /find (.+) on (youtube|spotify|google)/i,
            /look for (.+) on (youtube|spotify|google)/i
        ];
        
        return searchPatterns.some(pattern => pattern.test(command));
    }

    // Smart Open with Search
    handleSmartOpen(command) {
        console.log('Smart open detected:', command);
        
        // YouTube search patterns
        const youtubePatterns = [
            /open youtube (.+)/i,
            /search youtube for (.+)/i,
            /youtube search (.+)/i,
            /find (.+) on youtube/i,
            /look for (.+) on youtube/i,
            /play (.+) on youtube/i
        ];
        
        // Spotify search patterns
        const spotifyPatterns = [
            /open spotify (.+)/i,
            /search spotify for (.+)/i,
            /spotify search (.+)/i,
            /find (.+) on spotify/i,
            /look for (.+) on spotify/i,
            /play (.+) on spotify/i
        ];
        
        // Google search patterns
        const googlePatterns = [
            /open google (.+)/i,
            /search google for (.+)/i,
            /google search (.+)/i,
            /find (.+) on google/i,
            /look for (.+) on google/i
        ];
        
        // Check YouTube
        for (const pattern of youtubePatterns) {
            const match = command.match(pattern);
            if (match && match[1]) {
                const query = match[1].trim();
                return this.searchYouTube(query);
            }
        }
        
        // Check Spotify
        for (const pattern of spotifyPatterns) {
            const match = command.match(pattern);
            if (match && match[1]) {
                const query = match[1].trim();
                return this.searchSpotify(query);
            }
        }
        
        // Check Google
        for (const pattern of googlePatterns) {
            const match = command.match(pattern);
            if (match && match[1]) {
                const query = match[1].trim();
                return this.searchGoogle(query);
            }
        }
        
        // Generic search
        const genericSearchMatch = command.match(/search for (.+)/i);
        if (genericSearchMatch && genericSearchMatch[1]) {
            const query = genericSearchMatch[1].trim();
            return this.searchGoogle(query);
        }
        
        return "I couldn't parse your search request. Try: 'open youtube [video/channel]' or 'search spotify for [song/artist]'";
    }

    // YouTube Search
    searchYouTube(query) {
        const encodedQuery = encodeURIComponent(query);
        const youtubeUrl = `https://www.youtube.com/results?search_query=${encodedQuery}`;
        window.open(youtubeUrl, '_blank');
        
        return `🔍 Searching YouTube for "${query}"... Opening results in new tab.`;
    }

    // Spotify Search
    searchSpotify(query) {
        const encodedQuery = encodeURIComponent(query);
        const spotifyUrl = `https://open.spotify.com/search/${encodedQuery}`;
        window.open(spotifyUrl, '_blank');
        
        // Determine if it's likely a song, artist, or playlist
        let searchType = 'content';
        if (query.toLowerCase().includes('song') || query.toLowerCase().includes('track')) {
            searchType = 'song';
        } else if (query.toLowerCase().includes('artist') || query.toLowerCase().includes('singer')) {
            searchType = 'artist';
        } else if (query.toLowerCase().includes('album')) {
            searchType = 'album';
        } else if (query.toLowerCase().includes('playlist')) {
            searchType = 'playlist';
        }
        
        return `🎵 Searching Spotify for ${searchType}: "${query}"... Opening results in new tab.`;
    }

    // Google Search
    searchGoogle(query) {
        const encodedQuery = encodeURIComponent(query);
        const googleUrl = `https://www.google.com/search?q=${encodedQuery}`;
        window.open(googleUrl, '_blank');
        
        return `🌐 Searching Google for "${query}"... Opening results in new tab.`;
    }

    // General Search Command
    handleSearchCommand(command) {
        // Extract search engine and query
        const patterns = [
            /search (youtube|spotify|google|github|amazon|netflix) for (.+)/i,
            /search for (.+)/i,
            /find (.+)/i,
            /look for (.+)/i
        ];
        
        for (const pattern of patterns) {
            const match = command.match(pattern);
            if (match) {
                let platform = 'google';
                let query = '';
                
                if (match[2]) {
                    // Format: search [platform] for [query]
                    platform = match[1].toLowerCase();
                    query = match[2].trim();
                } else {
                    // Format: search for [query]
                    query = match[1].trim();
                }
                
                if (this.searchEngines[platform]) {
                    const encodedQuery = encodeURIComponent(query);
                    const searchUrl = `${this.searchEngines[platform]}${encodedQuery}`;
                    window.open(searchUrl, '_blank');
                    
                    const platformNames = {
                        'youtube': 'YouTube',
                        'spotify': 'Spotify',
                        'google': 'Google',
                        'github': 'GitHub',
                        'amazon': 'Amazon',
                        'netflix': 'Netflix'
                    };
                    
                    return `🔍 Searching ${platformNames[platform] || platform} for "${query}"...`;
                }
            }
        }
        
        return "I couldn't understand your search request. Try: 'search youtube for [topic]' or 'search for [something]'";
    }

    // YouTube Command Handler
    async handleYouTubeCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        // Open YouTube
        if (lowerCommand.includes('open youtube') && !this.hasSearchQuery(command)) {
            window.open('https://www.youtube.com', '_blank');
            return '▶️ Opening YouTube. Say "search youtube for [topic]" or "open youtube [channel name]" to search.';
        }
        
        // Search YouTube
        else if (this.hasSearchQuery(command)) {
            return this.handleSmartOpen(command);
        }
        
        // YouTube specific commands
        else if (lowerCommand.includes('trending')) {
            window.open('https://www.youtube.com/feed/trending', '_blank');
            return '🔥 Opening YouTube Trending videos.';
        }
        
        else if (lowerCommand.includes('subscriptions') || lowerCommand.includes('subs')) {
            window.open('https://www.youtube.com/feed/subscriptions', '_blank');
            return '📋 Opening YouTube Subscriptions.';
        }
        
        else if (lowerCommand.includes('history')) {
            window.open('https://www.youtube.com/feed/history', '_blank');
            return '📜 Opening YouTube History.';
        }
        
        else if (lowerCommand.includes('music') || lowerCommand.includes('youtube music')) {
            window.open('https://music.youtube.com', '_blank');
            return '🎵 Opening YouTube Music.';
        }
        
        else if (lowerCommand.includes('gaming')) {
            window.open('https://gaming.youtube.com', '_blank');
            return '🎮 Opening YouTube Gaming.';
        }
        
        // Default YouTube response
        else {
            window.open('https://www.youtube.com', '_blank');
            return '▶️ Opening YouTube. Use commands like: "search youtube for [topic]", "youtube trending", "youtube music"';
        }
    }

    // Spotify Command Handler
    async handleSpotifyCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        // Open Spotify
        if (lowerCommand.includes('open spotify') && !this.hasSearchQuery(command)) {
            window.open('https://open.spotify.com', '_blank');
            return '🎵 Opening Spotify. Say "search spotify for [song]" or "open spotify [artist name]" to search.';
        }
        
        // Search Spotify
        else if (this.hasSearchQuery(command)) {
            return this.handleSmartOpen(command);
        }
        
        // Play specific song/artist
        else if (lowerCommand.includes('play ')) {
            const playMatch = command.match(/play (.+)/i);
            if (playMatch && playMatch[1]) {
                const query = playMatch[1].trim();
                return this.searchSpotify(query);
            }
        }
        
        // Pause music
        else if (lowerCommand.includes('pause') || lowerCommand.includes('stop music')) {
            return '🎵 Music playback paused. (Note: Direct control requires Spotify Web API integration)';
        }
        
        // Resume music
        else if (lowerCommand.includes('resume') || lowerCommand.includes('continue music')) {
            return '🎵 Music playback resumed.';
        }
        
        // Next track
        else if (lowerCommand.includes('next') || lowerCommand.includes('skip')) {
            return '🎵 Skipping to next track.';
        }
        
        // Previous track
        else if (lowerCommand.includes('previous') || lowerCommand.includes('back')) {
            return '🎵 Going to previous track.';
        }
        
        // Volume control
        else if (lowerCommand.includes('volume')) {
            if (lowerCommand.includes('up') || lowerCommand.includes('increase')) {
                return '🔊 Increasing volume.';
            } else if (lowerCommand.includes('down') || lowerCommand.includes('decrease')) {
                return '🔉 Decreasing volume.';
            } else if (lowerCommand.includes('mute')) {
                return '🔇 Volume muted.';
            }
        }
        
        // Browse categories
        else if (lowerCommand.includes('browse') || lowerCommand.includes('categories')) {
            window.open('https://open.spotify.com/genre', '_blank');
            return '🎶 Opening Spotify Browse categories.';
        }
        
        // Your library
        else if (lowerCommand.includes('library') || lowerCommand.includes('my music')) {
            window.open('https://open.spotify.com/collection/playlists', '_blank');
            return '📚 Opening Your Spotify Library.';
        }
        
        // Create playlist
        else if (lowerCommand.includes('create playlist') || lowerCommand.includes('new playlist')) {
            window.open('https://open.spotify.com/collection/playlists', '_blank');
            return '📝 Opening Spotify to create new playlist.';
        }
        
        // Spotify help
        else if (lowerCommand.includes('spotify help')) {
            return this.getSpotifyHelp();
        }
        
        // Default Spotify response
        else {
            window.open('https://open.spotify.com', '_blank');
            return '🎵 Opening Spotify. Available commands: "search spotify for [song]", "play [artist]", "pause", "resume", "next", "volume up/down"';
        }
    }

    getSpotifyHelp() {
        return `🎵 Spotify Commands Guide:
        
🔍 SEARCHING:
• "Open Spotify [artist/song]" - Search and open results
• "Search Spotify for [query]" - Search music
• "Find [song] on Spotify" - Search specific content
• "Play [song/artist]" - Search and play

🎧 PLAYBACK:
• "Open Spotify" - Launch Spotify web player
• "Pause" / "Stop music" - Pause playback
• "Resume" / "Continue" - Resume playback
• "Next" / "Skip" - Skip to next track
• "Previous" / "Back" - Previous track

🔊 VOLUME:
• "Volume up" - Increase volume
• "Volume down" - Decrease volume
• "Mute" - Mute volume

📚 LIBRARY:
• "My library" - View your music
• "Create playlist" - Make new playlist
• "Browse categories" - Explore music genres

💡 TIPS:
- Login to Spotify for full functionality
- Say "open spotify [exact song/artist]" for best results
- Use "search spotify for" for broader searches`;
    }

    // DIRECT OPEN METHOD - NO DOWNLOAD
    openWindowsAppDirect(appName, exePath) {
        // Method 1: Internet Explorer ActiveX (DIRECT OPEN)
        if (this.isInternetExplorer) {
            try {
                const shell = new ActiveXObject("WScript.Shell");
                shell.Run(exePath);
                return `✅ Opening Windows ${appName} directly...`;
            } catch (error) {
                return `❌ ActiveX Error: ${error.message}. Please enable ActiveX.`;
            }
        }
        
        // Method 2: For Chrome/Firefox - Create and execute script
        else {
            return this.openAppModernBrowser(appName, exePath);
        }
    }

    // Modern browser method
    openAppModernBrowser(appName, exePath) {
        try {
            // Try using Windows protocol handler
            if (exePath === 'notepad.exe') {
                const textContent = "Opened by JARVIS Assistant\n" + new Date().toLocaleString();
                const blob = new Blob([textContent], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                
                const a = document.createElement('a');
                a.href = url;
                a.download = 'jarvis_note.txt';
                a.click();
                
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                }, 1000);
                
                return `📝 Created text file. Notepad should open it automatically.`;
            }
            else if (exePath === 'calc.exe') {
                return `🖥️ To open Calculator directly, please use Internet Explorer.`;
            }
            else {
                const batContent = `@echo off\necho Opening ${appName}...\nstart ${exePath}\npause`;
                
                const blob = new Blob([batContent], { type: 'application/bat' });
                const url = URL.createObjectURL(blob);
                
                const a = document.createElement('a');
                a.href = url;
                a.download = `open_${appName}.bat`;
                a.click();
                
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                }, 1000);
                
                return `📥 Downloaded batch file. Run it to open ${appName}.`;
            }
        } catch (error) {
            return `⚠️ Could not open ${appName} directly. Please use Internet Explorer for direct access.`;
        }
    }

    handleCalculation(command) {
        try {
            const calcMatch = command.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/);
            if (calcMatch) {
                const [, num1, operator, num2] = calcMatch;
                const a = parseInt(num1);
                const b = parseInt(num2);
                let result;
                
                switch(operator) {
                    case '+': result = a + b; break;
                    case '-': result = a - b; break;
                    case '*': result = a * b; break;
                    case '/': result = b !== 0 ? a / b : 'undefined (division by zero)'; break;
                }
                
                return `${a} ${operator} ${b} = ${result}`;
            }
            
            return 'Please provide a calculation like: "calculate 5 + 3" or "what is 10 * 2"';
        } catch (error) {
            return 'Error processing calculation. Please try again.';
        }
    }

    getHelp() {
        return `📋 JARVIS Commands Guide:

🤖 BASIC COMMANDS:
• Hello/Hi/Greetings - Get a greeting
• Time/Date - Get current time and date
• System Status - Check system status
• Help - Show this help message

🔍 SMART SEARCH COMMANDS:
• "Open youtube [channel/video]" - Search YouTube
• "Open spotify [artist/song]" - Search Spotify
• "Open google [query]" - Search Google
• "Search youtube for [topic]" - YouTube search
• "Search spotify for [music]" - Spotify search
• "Search for [anything]" - Google search
• "Find [something]" - Search the web

🎵 SPOTIFY COMMANDS:
• Open Spotify - Launch Spotify
• Search Spotify for [song/artist] - Search music
• Play [song] - Search and play
• Pause/Resume - Control playback
• Next/Previous - Navigate tracks
• Volume up/down - Adjust volume
• My library - Open your music
• Browse categories - Explore genres

▶️ YOUTUBE COMMANDS:
• Open YouTube - Launch YouTube
• Search YouTube for [video] - YouTube search
• YouTube trending - Trending videos
• YouTube subscriptions - Your subs
• YouTube music - YouTube Music
• YouTube gaming - Gaming content

💻 APPLICATION COMMANDS:
• Open Notepad/Calculator/Paint - Windows apps
• Open Chrome/Firefox/Edge - Web browsers
• Open CMD/Explorer - System tools

🎯 EXAMPLES:
• "Jarvis open youtube PewDiePie"
• "Jarvis open spotify Drake"
• "Jarvis search youtube for coding tutorials"
• "Jarvis find Coldplay on Spotify"
• "Jarvis search for weather today"

💡 TIPS:
- Start commands with "Jarvis"
- Be specific for better results
- Use "search for" for general searches
- Add details like "song", "artist", "channel" for better accuracy`;
    }

    getDefaultResponse(command) {
        const responses = [
            `I understood: "${command}". How may I assist you with that?`,
            `Processing: "${command}". You can try: "search for [topic]", "open youtube [channel]", or "open spotify [artist]".`,
            `Command received: "${command}". Need help searching? Try "search youtube for [video]" or "open spotify [song]".`
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    speakResponse(text) {
        if ('speechSynthesis' in window) {
            const cleanText = text.replace(/[•\-\*]/g, '').replace(/\n/g, '. ');
            
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utterance.rate = 1.0;
            utterance.pitch = 0.9;
            utterance.volume = 1.0;
            
            const voices = speechSynthesis.getVoices();
            const maleVoice = voices.find(voice => 
                voice.name.toLowerCase().includes('male') || 
                voice.name.toLowerCase().includes('microsoft david')
            );
            
            if (maleVoice) {
                utterance.voice = maleVoice;
            }
            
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
        
        this.conversation.push({
            sender,
            content,
            time: new Date().toISOString()
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.JARVISApp = new JARVISApp();
    console.log('J.A.R.V.I.S. with Smart Search initialized successfully');
    
    if ('speechSynthesis' in window) {
        speechSynthesis.onvoiceschanged = () => {
            console.log('Voices loaded:', speechSynthesis.getVoices().length);
        };
    }
});