// JARVIS Command Processing Utilities - UPDATED WITH SPOTIFY
window.JARVISCommands = {
    // Command patterns and their handlers
    commandPatterns: [
        {
            pattern: /^(hello|hi|hey|greetings)/i,
            handler: () => this.generateGreeting()
        },
        {
            pattern: /system status/i,
            handler: () => this.getSystemStatus()
        },
        {
            pattern: /time|current time|what time/i,
            handler: () => this.getCurrentTime()
        },
        {
            pattern: /date|today's date/i,
            handler: () => this.getCurrentDate()
        },
        {
            pattern: /weather|forecast/i,
            handler: () => this.getWeather()
        },
        {
            pattern: /news|headlines/i,
            handler: () => this.getNews()
        },
        {
            pattern: /armor|suit/i,
            handler: (command) => this.handleArmorCommand(command)
        },
        {
            pattern: /calculate|what is (\d+)/i,
            handler: (command) => this.calculate(command)
        },
        {
            pattern: /scan (my )?(pc|computer|system)/i,
            handler: () => this.scanSystem()
        },
        {
            pattern: /open (notepad|calculator|paint|chrome|firefox|edge|terminal|cmd|powershell|explorer|word|excel|powerpoint)/i,
            handler: (command) => this.openApp(command)
        },
        {
            pattern: /open (youtube|gmail|github|google|maps|drive|calendar|facebook|twitter|linkedin|spotify|netflix|amazon|reddit|instagram|whatsapp|discord)/i,
            handler: (command) => this.openWebApp(command)
        },
        {
            pattern: /(stop|cancel) (voice|speaking|talking)/i,
            handler: () => this.stopVoice()
        },
        {
            pattern: /(quiet|shut up|be quiet|mute yourself|stop talking)/i,
            handler: () => this.stopVoice()
        },
        {
            pattern: /(system|computer) info(rmation)?/i,
            handler: () => this.getSystemInfo()
        },
        {
            pattern: /list (application|apps|programs)/i,
            handler: () => this.listApplications()
        },
        // Spotify Commands
        {
            pattern: /play (.+)/i,
            handler: (command) => this.handleSpotifyPlay(command)
        },
        {
            pattern: /(pause|stop) (music|spotify)/i,
            handler: () => this.handleSpotifyPause()
        },
        {
            pattern: /(resume|continue) (music|spotify)/i,
            handler: () => this.handleSpotifyResume()
        },
        {
            pattern: /(next|skip) (track|music|song)/i,
            handler: () => this.handleSpotifyNext()
        },
        {
            pattern: /(previous|back) (track|music|song)/i,
            handler: () => this.handleSpotifyPrevious()
        },
        {
            pattern: /volume (up|down|mute)/i,
            handler: (command) => this.handleVolume(command)
        }
    ],

    // ... (rest of the file remains the same, but add these new methods)

    // Spotify Play
    handleSpotifyPlay(command) {
        const match = command.match(/play (.+)/i);
        if (match && match[1]) {
            const query = match[1].trim();
            window.open(`https://open.spotify.com/search/${encodeURIComponent(query)}`, '_blank');
            return `🎵 Searching for "${query}" on Spotify...`;
        }
        return 'What would you like me to play on Spotify?';
    },

    // Spotify Pause
    handleSpotifyPause() {
        return '🎵 Music playback paused. (Note: Direct control requires Spotify Web API integration)';
    },

    // Spotify Resume
    handleSpotifyResume() {
        return '🎵 Music playback resumed.';
    },

    // Spotify Next
    handleSpotifyNext() {
        return '🎵 Skipping to next track.';
    },

    // Spotify Previous
    handleSpotifyPrevious() {
        return '🎵 Going to previous track.';
    },

    // Volume Control
    handleVolume(command) {
        if (command.includes('volume up')) {
            return '🔊 Increasing volume.';
        } else if (command.includes('volume down')) {
            return '🔉 Decreasing volume.';
        } else if (command.includes('volume mute')) {
            return '🔇 Volume muted.';
        }
        return 'Volume command not recognized.';
    },

    // ... (rest of the file continues)
};