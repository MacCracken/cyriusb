// Audio Player Module
class AudioPlayer {
    constructor() {
        this.audio = new Audio();
        this.currentTrack = null;
        this.isPlaying = false;
        this.tracks = this.initializeTracks();
        
        this.initializeElements();
        this.bindEvents();
        this.setupAudioContext();
    }

    initializeTracks() {
        return {
            'exodus-revisited': {
                title: 'Exodus Revisited',
                artist: 'Cyrius B',
                file: 'assets/audio/exodus-revisited.mp3',
                genre: 'pulse'
            },
            'urban-landscape': {
                title: 'Urban Landscape',
                artist: 'Cyrius B',
                file: 'assets/audio/urban-landscape.mp3',
                genre: 'pulse'
            },
            'nebula-drift': {
                title: 'Nebula Drift',
                artist: 'Cyrius B',
                file: 'assets/audio/nebula-drift.mp3',
                genre: 'drift'
            },
            'static-dreams': {
                title: 'Static Dreams',
                artist: 'Cyrius B',
                file: 'assets/audio/static-dreams.mp3',
                genre: 'drift'
            },
            'needle-drops': {
                title: 'Needle Drops',
                artist: 'Cyrius B',
                file: 'assets/audio/needle-drops.mp3',
                genre: 'cut'
            },
            'vinyl-ritual': {
                title: 'Vinyl Ritual',
                artist: 'Cyrius B',
                file: 'assets/audio/vinyl-ritual.mp3',
                genre: 'cut'
            }
        };
    }

    initializeElements() {
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.trackName = document.getElementById('trackName');
        this.trackTime = document.getElementById('trackTime');
        this.progressBar = document.getElementById('progressBar');
        this.vinylToggle = document.getElementById('vinylToggle');
        this.globalPlayer = document.getElementById('globalPlayer');
    }

    bindEvents() {
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.onTrackEnded());
        
        this.progressBar.parentElement.addEventListener('click', (e) => this.seek(e));
        
        this.vinylToggle.addEventListener('click', () => this.triggerVinylEffect());
        
        // Track click events
        document.querySelectorAll('.track-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const trackId = e.target.dataset.track;
                if (trackId) {
                    this.loadTrack(trackId);
                    this.play();
                }
            });
        });

        // Album play buttons
        document.querySelectorAll('.play-album-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const albumId = e.target.dataset.album;
                this.playAlbum(albumId);
            });
        });
    }

    setupAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 256;
            
            this.source = this.audioContext.createMediaElementSource(this.audio);
            this.source.connect(this.analyser);
            this.analyser.connect(this.audioContext.destination);
            
            this.bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(this.bufferLength);
        } catch (error) {
            console.log('Web Audio API not supported');
        }
    }

    loadTrack(trackId) {
        const track = this.tracks[trackId];
        if (!track) return;

        this.currentTrack = trackId;
        this.audio.src = track.file;
        this.trackName.textContent = `${track.title} - ${track.artist}`;
        
        // Update play button text
        this.playPauseBtn.textContent = '▶';
        this.isPlaying = false;
        
        // Load the track
        this.audio.load();
    }

    play() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
        
        this.audio.play()
            .then(() => {
                this.isPlaying = true;
                this.playPauseBtn.textContent = '❚❚';
            })
            .catch(error => {
                console.error('Error playing audio:', error);
                // Fallback for browsers that require user interaction
                this.showPlayMessage();
            });
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.playPauseBtn.textContent = '▶';
    }

    togglePlayPause() {
        if (!this.currentTrack) {
            // Load first track if none selected
            const firstTrack = Object.keys(this.tracks)[0];
            this.loadTrack(firstTrack);
        }
        
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    updateProgress() {
        if (this.audio.duration) {
            const progress = (this.audio.currentTime / this.audio.duration) * 100;
            this.progressBar.style.width = `${progress}%`;
            
            const currentMinutes = Math.floor(this.audio.currentTime / 60);
            const currentSeconds = Math.floor(this.audio.currentTime % 60).toString().padStart(2, '0');
            const durationMinutes = Math.floor(this.audio.duration / 60);
            const durationSeconds = Math.floor(this.audio.duration % 60).toString().padStart(2, '0');
            
            this.trackTime.textContent = `${currentMinutes}:${currentSeconds} / ${durationMinutes}:${durationSeconds}`;
        }
    }

    updateDuration() {
        this.updateProgress();
    }

    seek(event) {
        const rect = this.progressBar.parentElement.getBoundingClientRect();
        const percent = (event.clientX - rect.left) / rect.width;
        this.audio.currentTime = percent * this.audio.duration;
    }

    onTrackEnded() {
        this.isPlaying = false;
        this.playPauseBtn.textContent = '▶';
        
        // Auto-play next track (optional)
        const trackIds = Object.keys(this.tracks);
        const currentIndex = trackIds.indexOf(this.currentTrack);
        const nextIndex = (currentIndex + 1) % trackIds.length;
        
        setTimeout(() => {
            this.loadTrack(trackIds[nextIndex]);
            this.play();
        }, 1000);
    }

    triggerVinylEffect() {
        // Create scratch sound effect
        this.createScratchSound();
        
        // Visual spinning effect
        this.vinylToggle.style.animation = 'none';
        setTimeout(() => {
            this.vinylToggle.style.animation = 'vinylSpin 0.5s ease-in-out';
        }, 10);
    }

    createScratchSound() {
        if (!this.audioContext) return;
        
        // Create a simple scratch sound using white noise
        const bufferSize = this.audioContext.sampleRate * 0.1; // 0.1 second scratch
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const whiteNoise = this.audioContext.createBufferSource();
        whiteNoise.buffer = buffer;
        
        const gainNode = this.audioContext.createGain();
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        whiteNoise.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        whiteNoise.start();
    }

    playAlbum(albumId) {
        // Find tracks for this album
        const albumTracks = Object.entries(this.tracks)
            .filter(([id, track]) => id.includes(albumId.split('-')[0]))
            .map(([id]) => id);
        
        if (albumTracks.length > 0) {
            this.loadTrack(albumTracks[0]);
            this.play();
        }
    }

    showPlayMessage() {
        // Show message for browsers requiring user interaction
        const message = document.createElement('div');
        message.textContent = 'Click to play audio';
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--electric-blue);
            color: var(--matte-black);
            padding: 20px 30px;
            border-radius: 10px;
            font-weight: bold;
            z-index: 10000;
            animation: fadeInOut 2s ease;
        `;
        
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 2000);
    }

    // Get frequency data for visualizer
    getFrequencyData() {
        if (this.analyser && this.dataArray) {
            this.analyser.getByteFrequencyData(this.dataArray);
            return this.dataArray;
        }
        return null;
    }
}

// Initialize audio player when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.audioPlayer = new AudioPlayer();
});