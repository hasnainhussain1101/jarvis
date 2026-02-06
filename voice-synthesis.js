// Voice Synthesis Module for JARVIS
window.VoiceSynthesis = {
    isAvailable: false,
    voices: [],
    currentVoice: null,
    rate: 1.0,
    pitch: 0.9,
    volume: 1.0,

    initialize() {
        if ('speechSynthesis' in window) {
            this.isAvailable = true;
            this.loadVoices();
            
            // Some browsers load voices asynchronously
            speechSynthesis.onvoiceschanged = () => this.loadVoices();
            
            console.log('Voice synthesis initialized');
            return true;
        } else {
            console.warn('Speech synthesis not supported in this browser');
            return false;
        }
    },

    loadVoices() {
        this.voices = speechSynthesis.getVoices();
        
        // Try to find a suitable voice (prefer male, English)
        const preferredVoices = this.voices.filter(voice => 
            voice.lang.startsWith('en') && 
            (voice.name.toLowerCase().includes('male') || 
             voice.name.toLowerCase().includes('deep') ||
             voice.name.toLowerCase().includes('uk') ||
             voice.name.toLowerCase().includes('british'))
        );
        
        this.currentVoice = preferredVoices.length > 0 ? preferredVoices[0] : this.voices[0];
        
        if (this.currentVoice) {
            console.log(`Selected voice: ${this.currentVoice.name}`);
        }
    },

    speak(text, callback) {
        if (!this.isAvailable || !text) {
            if (callback) callback();
            return;
        }
        
        // Cancel any ongoing speech
        this.cancelAllSpeech();
        
        // Create speech utterance
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Configure voice
        if (this.currentVoice) {
            utterance.voice = this.currentVoice;
        }
        
        utterance.rate = this.rate;
        utterance.pitch = this.pitch;
        utterance.volume = this.volume;
        
        // Set up event handlers
        utterance.onend = () => {
            console.log('Speech finished');
            if (callback) callback();
        };
        
        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            if (callback) callback();
        };
        
        // Speak the text
        speechSynthesis.speak(utterance);
    },

    stop() {
        if (this.isAvailable) {
            speechSynthesis.cancel();
        }
    },

    cancelAllSpeech() {
        if (this.isAvailable) {
            speechSynthesis.cancel();
            console.log('All speech cancelled');
            return true;
        }
        return false;
    },

    setVoice(voiceName) {
        const voice = this.voices.find(v => v.name === voiceName);
        if (voice) {
            this.currentVoice = voice;
            return true;
        }
        return false;
    },

    setRate(newRate) {
        this.rate = Math.max(0.1, Math.min(2, newRate));
    },

    setPitch(newPitch) {
        this.pitch = Math.max(0, Math.min(2, newPitch));
    },

    setVolume(newVolume) {
        this.volume = Math.max(0, Math.min(1, newVolume));
    },

    getAvailableVoices() {
        return this.voices.map(voice => ({
            name: voice.name,
            lang: voice.lang,
            default: voice.default
        }));
    }
};

// Global function for easy access
window.speakText = (text) => {
    if (window.VoiceSynthesis && window.VoiceSynthesis.isAvailable) {
        window.VoiceSynthesis.speak(text);
    } else {
        console.log('Text to speech not available');
    }
};

// Global cancel function
window.cancelJarvisSpeech = () => {
    if (window.VoiceSynthesis) {
        return window.VoiceSynthesis.cancelAllSpeech();
    }
    return false;
};

// Initialize voice synthesis when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.VoiceSynthesis.initialize();
});