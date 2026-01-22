// Songs Database
const songsDatabase = [
    { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20', genre: 'Synthwave', image: 'https://ui-avatars.com/api/?name=The+Weeknd&background=FF006E&color=fff&size=150' },
    { id: 2, title: 'Levitating', artist: 'Dua Lipa', duration: '3:23', genre: 'Disco Pop', image: 'https://ui-avatars.com/api/?name=Dua+Lipa&background=3A86FF&color=fff&size=150' },
    { id: 3, title: 'Good 4 U', artist: 'Olivia Rodrigo', duration: '2:53', genre: 'Pop Rock', image: 'https://ui-avatars.com/api/?name=Olivia+Rodrigo&background=8338EC&color=fff&size=150' },
    { id: 4, title: 'Anti-Hero', artist: 'Taylor Swift', duration: '3:20', genre: 'Alternative Pop', image: 'https://ui-avatars.com/api/?name=Taylor+Swift&background=FB5607&color=fff&size=150' },
    { id: 5, title: 'Flowers', artist: 'Miley Cyrus', duration: '3:16', genre: 'Pop', image: 'https://ui-avatars.com/api/?name=Miley+Cyrus&background=FFBE0B&color=fff&size=150' },
    { id: 6, title: 'Shape of You', artist: 'Ed Sheeran', duration: '3:53', genre: 'Pop', image: 'https://ui-avatars.com/api/?name=Ed+Sheeran&background=06FFA5&color=fff&size=150' },
    { id: 7, title: 'Someone Like You', artist: 'Adele', duration: '3:45', genre: 'Pop Ballad', image: 'https://ui-avatars.com/api/?name=Adele&background=1DB954&color=fff&size=150' },
    { id: 8, title: 'Circles', artist: 'Post Malone', duration: '3:37', genre: 'Hip Hop', image: 'https://ui-avatars.com/api/?name=Post+Malone&background=FF006E&color=fff&size=150' },
    { id: 9, title: 'Watermelon Sugar', artist: 'Harry Styles', duration: '2:54', genre: 'Pop Rock', image: 'https://ui-avatars.com/api/?name=Harry+Styles&background=3A86FF&color=fff&size=150' },
    { id: 10, title: 'Save Your Tears', artist: 'The Weeknd', duration: '3:35', genre: 'Synthwave', image: 'https://ui-avatars.com/api/?name=The+Weeknd&background=FF006E&color=fff&size=150' },
    { id: 11, title: 'Peaches', artist: 'Justin Bieber ft. Daniel Caesar', duration: '3:18', genre: 'Pop', image: 'https://ui-avatars.com/api/?name=Justin+Bieber&background=8338EC&color=fff&size=150' },
    { id: 12, title: 'Sunroof', artist: 'Nicky Youre', duration: '3:07', genre: 'Pop', image: 'https://ui-avatars.com/api/?name=Nicky+Youre&background=FB5607&color=fff&size=150' },
    { id: 13, title: 'Heat Waves', artist: 'Glass Animals', duration: '3:59', genre: 'Indie Pop', image: 'https://ui-avatars.com/api/?name=Glass+Animals&background=FFBE0B&color=fff&size=150' },
    { id: 14, title: 'Drivers License', artist: 'Olivia Rodrigo', duration: '4:04', genre: 'Pop Ballad', image: 'https://ui-avatars.com/api/?name=Olivia+Rodrigo&background=8338EC&color=fff&size=150' },
    { id: 15, title: 'As It Was', artist: 'Harry Styles', duration: '2:32', genre: 'Pop', image: 'https://ui-avatars.com/api/?name=Harry+Styles&background=3A86FF&color=fff&size=150' },
    { id: 16, title: 'Cruel Summer', artist: 'Taylor Swift', duration: '3:59', genre: 'Pop', image: 'https://ui-avatars.com/api/?name=Taylor+Swift&background=FB5607&color=fff&size=150' },
    { id: 17, title: 'Starboy', artist: 'The Weeknd ft. Daft Punk', duration: '3:50', genre: 'Electronic', image: 'https://ui-avatars.com/api/?name=The+Weeknd&background=FF006E&color=fff&size=150' },
    { id: 18, title: 'One Dance', artist: 'Drake ft. Wizkid', duration: '2:53', genre: 'Hip Hop', image: 'https://ui-avatars.com/api/?name=Drake&background=06FFA5&color=fff&size=150' },
    { id: 19, title: 'Perfect', artist: 'Ed Sheeran', duration: '4:23', genre: 'Pop Ballad', image: 'https://ui-avatars.com/api/?name=Ed+Sheeran&background=06FFA5&color=fff&size=150' },
    { id: 20, title: 'Uptown Funk', artist: 'Bruno Mars ft. Mark Ronson', duration: '4:30', genre: 'Funk Pop', image: 'https://ui-avatars.com/api/?name=Bruno+Mars&background=1DB954&color=fff&size=150' }
];

// Global state
let isPlaying = false;
let currentSong = null;
let currentSongIndex = -1;
let loopMode = 0; // 0: no loop, 1: loop all, 2: loop one
let currentTime = 0;
let duration = 0;
let playlistQueue = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadTracks();
    setupSearchBar();
    setupProgressBar();
    setupVolumeControl();
    setupNavigation();
    playlistQueue = [...songsDatabase];
});

// Load tracks to the grid
function loadTracks() {
    const tracksGrid = document.getElementById('tracksGrid');
    tracksGrid.innerHTML = '';
    
    songsDatabase.forEach((song, index) => {
        const trackCard = document.createElement('div');
        trackCard.className = 'track-card';
        trackCard.innerHTML = `
            <div class="track-image">
                <img src="${song.image}" alt="${song.artist}">
                <button class="play-btn" onclick="playSongByIndex(${index})">
                    <i class="fas fa-play"></i>
                </button>
            </div>
            <h4>${song.title}</h4>
            <p>${song.artist}</p>
        `;
        tracksGrid.appendChild(trackCard);
    });
}

// Setup search bar
function setupSearchBar() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        
        if (query.length === 0) {
            searchResults.classList.add('hidden');
            return;
        }
        
        const results = songsDatabase.filter(song =>
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query)
        );
        
        displaySearchResults(results);
    });
    
    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-container')) {
            searchResults.classList.add('hidden');
        }
    });
}

// Display search results
function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div style="padding: 15px; text-align: center; color: #b3b3b3;">No songs found</div>';
        searchResults.classList.remove('hidden');
        return;
    }
    
    searchResults.innerHTML = results.map((song, index) => `
        <div class="search-result-item" onclick="playSongByObject(${songsDatabase.indexOf(song)})">
            <img src="${song.image}" alt="${song.artist}">
            <div class="search-result-info">
                <div class="search-result-song">${song.title}</div>
                <div class="search-result-artist">${song.artist}</div>
            </div>
            <span style="color: #b3b3b3; font-size: 12px;">${song.duration}</span>
        </div>
    `).join('');
    
    searchResults.classList.remove('hidden');
}

// Play song by index
function playSongByIndex(index) {
    currentSongIndex = index;
    currentSong = songsDatabase[index];
    playSongInternal();
}

// Play song by object
function playSongByObject(index) {
    playSongByIndex(index);
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').classList.add('hidden');
}

// Internal play song logic
function playSongInternal() {
    if (!currentSong) return;
    
    document.getElementById('current-song').textContent = currentSong.title;
    document.getElementById('current-artist').textContent = currentSong.artist;
    document.getElementById('albumArt').src = currentSong.image;
    document.getElementById('duration').textContent = currentSong.duration;
    
    // Update now playing modal
    document.getElementById('nowPlayingTitle').textContent = currentSong.title;
    document.getElementById('nowPlayingArtist').textContent = currentSong.artist;
    document.getElementById('nowPlayingAlbum').src = currentSong.image;
    document.getElementById('nowPlayingGenre').textContent = currentSong.genre;
    document.getElementById('nowPlayingDuration').textContent = currentSong.duration;
    document.getElementById('nowPlayingDurationTime').textContent = currentSong.duration;
    
    isPlaying = true;
    updatePlayButton();
    showNotification(`Now playing: ${currentSong.title} by ${currentSong.artist}`);
    
    // Simulate song progress
    simulateSongProgress();
}

// Play song (legacy function for compatibility)
function playSong(songTitle, artistName) {
    const song = songsDatabase.find(s => s.title === songTitle && s.artist === artistName);
    if (song) {
        const index = songsDatabase.indexOf(song);
        playSongByIndex(index);
    }
}

// Play Pause Toggle
function togglePlayPause() {
    if (!currentSong) {
        if (songsDatabase.length > 0) {
            playSongByIndex(0);
        }
        return;
    }
    
    isPlaying = !isPlaying;
    updatePlayButton();
    
    if (isPlaying) {
        showNotification('Playing');
        simulateSongProgress();
    } else {
        showNotification('Paused');
    }
}

// Update play button
function updatePlayButton() {
    const playBtn = document.querySelector('.play-pause-btn i');
    const playBtnLarge = document.querySelector('.play-btn-large i');
    
    if (isPlaying) {
        if (playBtn) {
            playBtn.classList.remove('fa-play');
            playBtn.classList.add('fa-pause');
        }
        if (playBtnLarge) {
            playBtnLarge.classList.remove('fa-play');
            playBtnLarge.classList.add('fa-pause');
        }
    } else {
        if (playBtn) {
            playBtn.classList.remove('fa-pause');
            playBtn.classList.add('fa-play');
        }
        if (playBtnLarge) {
            playBtnLarge.classList.remove('fa-pause');
            playBtnLarge.classList.add('fa-play');
        }
    }
}

// Next Song
function nextSong() {
    if (songsDatabase.length === 0) return;
    
    currentSongIndex = (currentSongIndex + 1) % songsDatabase.length;
    currentSong = songsDatabase[currentSongIndex];
    playSongInternal();
}

// Previous Song
function previousSong() {
    if (songsDatabase.length === 0) return;
    
    currentSongIndex = (currentSongIndex - 1 + songsDatabase.length) % songsDatabase.length;
    currentSong = songsDatabase[currentSongIndex];
    playSongInternal();
}

// Stop Song
function stopSong() {
    isPlaying = false;
    currentSong = null;
    currentSongIndex = -1;
    currentTime = 0;
    
    document.getElementById('current-song').textContent = 'Select a song';
    document.getElementById('current-artist').textContent = 'Artist name';
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('currentTime').textContent = '0:00';
    
    updatePlayButton();
    showNotification('Stopped');
}

// Toggle Loop
function toggleLoop() {
    loopMode = (loopMode + 1) % 3;
    const loopBtn = document.getElementById('loopBtn');
    const loopBtnModal = document.getElementById('loopBtnModal');
    
    if (loopMode === 0) {
        loopBtn.classList.remove('active');
        loopBtnModal.classList.remove('active');
        showNotification('Loop: Off');
    } else if (loopMode === 1) {
        loopBtn.classList.add('active');
        loopBtnModal.classList.add('active');
        showNotification('Loop: All');
    } else {
        loopBtn.classList.add('active');
        loopBtnModal.classList.add('active');
        showNotification('Loop: One');
    }
}

// Simulate song progress
let progressInterval = null;
function simulateSongProgress() {
    if (progressInterval) clearInterval(progressInterval);
    
    if (!isPlaying) return;
    
    progressInterval = setInterval(function() {
        if (isPlaying && currentSong) {
            currentTime += 0.1;
            const [minutes, seconds] = currentSong.duration.split(':');
            const totalSeconds = parseInt(minutes) * 60 + parseInt(seconds);
            
            if (currentTime >= totalSeconds) {
                if (loopMode === 2) {
                    currentTime = 0;
                } else {
                    nextSong();
                    if (loopMode === 0 && currentSongIndex === 0) {
                        isPlaying = false;
                        updatePlayButton();
                    }
                }
            }
            
            updateProgressBar();
        }
    }, 100);
}

// Update progress bar display
function updateProgressBar() {
    const [minutes, seconds] = currentSong.duration.split(':');
    const totalSeconds = parseInt(minutes) * 60 + parseInt(seconds);
    const percentage = (currentTime / totalSeconds) * 100;
    
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressFillLarge').style.width = percentage + '%';
    document.getElementById('currentTime').textContent = formatTime(currentTime);
    document.getElementById('nowPlayingCurrentTime').textContent = formatTime(currentTime);
}

// Format time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Setup progress bar
function setupProgressBar() {
    const progressSlider = document.getElementById('progressSlider');
    const progressBarLarge = document.getElementById('progressBarLarge');
    
    progressSlider.addEventListener('click', function(e) {
        if (!currentSong) return;
        
        const rect = this.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        
        const [minutes, seconds] = currentSong.duration.split(':');
        const totalSeconds = parseInt(minutes) * 60 + parseInt(seconds);
        currentTime = percent * totalSeconds;
        
        updateProgressBar();
    });
    
    progressBarLarge.addEventListener('click', function(e) {
        if (!currentSong) return;
        
        const rect = this.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        
        const [minutes, seconds] = currentSong.duration.split(':');
        const totalSeconds = parseInt(minutes) * 60 + parseInt(seconds);
        currentTime = percent * totalSeconds;
        
        updateProgressBar();
    });
}

// Setup volume control
function setupVolumeControl() {
    const volumeSlider = document.querySelector('.volume-slider');
    volumeSlider.addEventListener('input', function() {
        console.log('Volume set to: ' + this.value + '%');
    });
}

// Setup navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 20px;
        background-color: #1db954;
        color: #000;
        padding: 12px 20px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Open Now Playing
function openNowPlaying() {
    const modal = document.getElementById('nowPlayingModal');
    modal.classList.remove('hidden');
    modal.classList.remove('closing');
    document.body.style.overflow = 'hidden';
}

// Close Now Playing
function closeNowPlaying() {
    const modal = document.getElementById('nowPlayingModal');
    modal.classList.add('closing');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('closing');
        document.body.style.overflow = 'auto';
    }, 400);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
    }
});

