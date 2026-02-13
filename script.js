// DP Battle Arena - Main JavaScript

// Global State
let currentUser = null;
let selectedContestant = null;
let leaderboardData = [];
let featuredData = [];
let countdownInterval;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    startCountdown();
    renderLeaderboard();
    renderFeatured();
    startLiveUpdates();
    lucide.createIcons();
});

// Initialize Mock Data
function initializeData() {
    const names = [
        'Priya Sharma', 'Rahul Kumar', 'Amit Patel', 'Neha Gupta', 'Vikram Rao',
        'Anjali Desai', 'Rohit Singh', 'Sneha Reddy', 'Karan Malhotra', 'Divya Iyer',
        'Arjun Nair', 'Meera Joshi', 'Sanjay Verma', 'Pooja Shah', 'Deepak Mehta',
        'Kavita Pillai', 'Nikhil Bansal', 'Ritu Agarwal', 'Manish Tiwari', 'Shalini Bose'
    ];
    
    // Generate leaderboard data
    leaderboardData = names.map((name, index) => ({
        id: index + 1,
        name: name,
        votes: Math.floor(Math.random() * 1000) + 100,
        image: `https://static.photos/people/200x200/${index + 1}`,
        trend: Math.random() > 0.5 ? 'up' : 'down'
    })).sort((a, b) => b.votes - a.votes);
    
    // Add ranks
    leaderboardData.forEach((item, index) => {
        item.rank = index + 1;
    });
    
    // Generate featured entries
    featuredData = leaderboardData.slice(0, 10);
}

// Countdown Timer
function startCountdown() {
    // Set end time to 2 days, 14 hours, 35 minutes from now
    const endTime = new Date();
    endTime.setDate(endTime.getDate() + 2);
    endTime.setHours(endTime.getHours() + 14);
    endTime.setMinutes(endTime.getMinutes() + 35);
    
    function updateTimer() {
        const now = new Date();
        const diff = endTime - now;
        
        if (diff <= 0) {
            clearInterval(countdownInterval);
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateTimer();
    countdownInterval = setInterval(updateTimer, 1000);
}

// Render Leaderboard
function renderLeaderboard() {
    const tbody = document.getElementById('leaderboardBody');
    tbody.innerHTML = '';
    
    // Update top 3 podium
    if (leaderboardData[0]) {
        document.getElementById('rank1-name').textContent = leaderboardData[0].name.split(' ')[0];
        document.getElementById('rank1-votes').textContent = formatVotes(leaderboardData[0].votes) + ' votes';
        document.getElementById('rank1-img').src = leaderboardData[0].image;
    }
    if (leaderboardData[1]) {
        document.getElementById('rank2-name').textContent = leaderboardData[1].name.split(' ')[0];
        document.getElementById('rank2-votes').textContent = formatVotes(leaderboardData[1].votes) + ' votes';
        document.getElementById('rank2-img').src = leaderboardData[1].image;
    }
    if (leaderboardData[2]) {
        document.getElementById('rank3-name').textContent = leaderboardData[2].name.split(' ')[0];
        document.getElementById('rank3-votes').textContent = formatVotes(leaderboardData[2].votes) + ' votes';
        document.getElementById('rank3-img').src = leaderboardData[2].image;
    }
    
    // Render table (show top 10)
    leaderboardData.slice(0, 10).forEach((contestant, index) => {
        const row = document.createElement('tr');
        row.className = 'leaderboard-item border-b border-gray-100';
        
        const rankClass = index < 3 ? 'font-bold text-purple-600' : 'text-gray-600';
        const trendIcon = contestant.trend === 'up' 
            ? '<i data-lucide="trending-up" class="w-4 h-4 text-green-500 inline"></i>'
            : '<i data-lucide="trending-down" class="w-4 h-4 text-red-500 inline"></i>';
        
        row.innerHTML = `
            <td class="px-6 py-4">
                <span class="${rankClass} text-lg">#${contestant.rank}</span>
                ${index < 3 ? trendIcon : ''}
            </td>
            <td class="px-6 py-4">
                <div class="flex items-center space-x-3">
                    <img src="${contestant.image}" alt="${contestant.name}" class="w-10 h-10 rounded-full object-cover">
                    <span class="font-medium text-gray-900">${contestant.name}</span>
                </div>
            </td>
            <td class="px-6 py-4 text-center">
                <span class="font-bold text-purple-600">${formatVotes(contestant.votes)}</span>
            </td>
            <td class="px-6 py-4 text-center">
                <button onclick="openVoteModal(${contestant.id})" class="vote-btn bg-purple-100 text-purple-600 px-4 py-2 rounded-full font-medium hover:bg-purple-200 transition flex items-center justify-center space-x-1 mx-auto">
                    <i data-lucide="heart" class="w-4 h-4"></i>
                    <span>Vote</span>
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    lucide.createIcons();
}

// Render Featured Grid
function renderFeatured() {
    const grid = document.getElementById('featuredGrid');
    grid.innerHTML = '';
    
    featuredData.forEach(contestant => {
        const card = document.createElement('div');
        card.className = 'relative group cursor-pointer overflow-hidden rounded-xl';
        card.onclick = () => openVoteModal(contestant.id);
        
        card.innerHTML = `
            <img src="${contestant.image}" alt="${contestant.name}" class="w-full aspect-square object-cover transition group-hover:scale-110">
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-3">
                <p class="text-white font-semibold text-sm">${contestant.name.split(' ')[0]}</p>
                <p class="text-purple-300 text-xs">${formatVotes(contestant.votes)} votes</p>
            </div>
            <div class="absolute top-2 right-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                #${contestant.rank}
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Live Updates Simulation
function startLiveUpdates() {
    // Simulate live vote updates every 3-8 seconds
    setInterval(() => {
        const randomIndex = Math.floor(Math.random() * leaderboardData.length);
        const votesToAdd = Math.floor(Math.random() * 5) + 1;
        leaderboardData[randomIndex].votes += votesToAdd;
        
        // Re-sort
        leaderboardData.sort((a, b) => b.votes - a.votes);
        leaderboardData.forEach((item, index) => {
            item.rank = index + 1;
        });
        
        // Update UI
        renderLeaderboard();
        updateParticipantCount();
        
        // Show notification for top 3 changes
        if (randomIndex < 3) {
            showVoteNotification(leaderboardData[randomIndex]);
        }
    }, Math.random() * 5000 + 3000);
    
    // Update participant count
    updateParticipantCount();
}

function updateParticipantCount() {
    const count = 67 + Math.floor(Math.random() * 10);
    document.getElementById('participantCount').textContent = count;
}

function showVoteNotification(contestant) {
    // Create floating notification
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 right-4 bg-white rounded-xl shadow-lg p-4 z-50 slide-up flex items-center space-x-3 max-w-xs';
    notification.innerHTML = `
        <img src="${contestant.image}" class="w-12 h-12 rounded-full object-cover">
        <div>
            <p class="font-semibold text-sm">${contestant.name}</p>
            <p class="text-purple-600 text-sm">Just got new votes! 🔥</p>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Format votes number
function formatVotes(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

function openVoteModal(contestantId) {
    selectedContestant = leaderboardData.find(c => c.id === contestantId);
    if (!selectedContestant) return;
    
    document.getElementById('voteModalImg').src = selectedContestant.image;
    document.getElementById('voteModalName').textContent = selectedContestant.name;
    openModal('voteModal');
}

// File Upload Handling
function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById('uploadPreview').classList.add('hidden');
        const previewImg = document.getElementById('previewImage');
        previewImg.src = e.target.result;
        previewImg.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

// Form Handling
function handleParticipate(e) {
    e.preventDefault();
    
    const name = document.getElementById('participantName').value;
    const phone = document.getElementById('participantPhone').value;
    const fileInput = document.getElementById('dpUpload');
    
    if (!fileInput.files[0]) {
        alert('Please upload your profile photo');
        return;
    }
    
    // Store user data
    currentUser = { name, phone };
    
    // Close participate modal and open payment
    closeModal('participateModal');
    openModal('paymentModal');
}

// Payment Processing
function processPayment(method) {
    // Simulate payment processing
    const btn = event.currentTarget;
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<div class="animate-spin w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full mx-auto"></div>';
    btn.disabled = true;
    
    setTimeout(() => {
        closeModal('paymentModal');
        btn.innerHTML = originalContent;
        btn.disabled = false;
        
        // Add user to leaderboard
        const newContestant = {
            id: leaderboardData.length + 1,
            name: currentUser.name,
            votes: 0,
            image: document.getElementById('previewImage').src,
            trend: 'up',
            rank: leaderboardData.length + 1
        };
        
        leaderboardData.push(newContestant);
        featuredData.unshift(newContestant);
        
        // Show success
        document.getElementById('successMessage').textContent = `Welcome to DP Battle, ${currentUser.name}! Your photo is now live. Share with friends to get votes!`;
        openModal('successModal');
        
        // Create confetti
        createConfetti();
        
        // Refresh displays
        renderLeaderboard();
        renderFeatured();
        
        // Scroll to leaderboard
        setTimeout(() => {
            document.getElementById('leaderboard').scrollIntoView({ behavior: 'smooth' });
        }, 1000);
        
    }, 2000);
}

// Vote Submission
function submitVote() {
    if (!selectedContestant) return;
    
    closeModal('voteModal');
    
    // Increment votes
    selectedContestant.votes++;
    
    // Show success
    document.getElementById('successMessage').textContent = `You voted for ${selectedContestant.name}! They now have ${formatVotes(selectedContestant.votes)} votes.`;
    openModal('successModal');
    
    // Create heart animation
    createHeartAnimation();
    
    // Refresh
    renderLeaderboard();
    renderFeatured();
}

// Confetti Effect
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Heart Animation
function createHeartAnimation() {
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = '24px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = `float-up 1s ease-out forwards`;
        heart.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 60 - 30}deg)`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }
}

// Add float-up animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float-up {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        100% { transform: translate(-50%, -200px) scale(1.5); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Utility Functions
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

function scrollToLeaderboard() {
    document.getElementById('leaderboard').scrollIntoView({ behavior: 'smooth' });
}

function loadMoreLeaderboard() {
    const tbody = document.getElementById('leaderboardBody');
    const currentLength = tbody.children.length;
    const moreData = leaderboardData.slice(currentLength, currentLength + 10);
    
    moreData.forEach((contestant, index) => {
        const row = document.createElement('tr');
        row.className = 'leaderboard-item border-b border-gray-100 slide-up';
        
        row.innerHTML = `
            <td class="px-6 py-4">
                <span class="text-gray-600 text-lg">#${contestant.rank}</span>
            </td>
            <td class="px-6 py-4">
                <div class="flex items-center space-x-3">
                    <img src="${contestant.image}" alt="${contestant.name}" class="w-10 h-10 rounded-full object-cover">
                    <span class="font-medium text-gray-900">${contestant.name}</span>
                </div>
            </td>
            <td class="px-6 py-4 text-center">
                <span class="font-bold text-purple-600">${formatVotes(contestant.votes)}</span>
            </td>
            <td class="px-6 py-4 text-center">
                <button onclick="openVoteModal(${contestant.id})" class="vote-btn bg-purple-100 text-purple-600 px-4 py-2 rounded-full font-medium hover:bg-purple-200 transition flex items-center justify-center space-x-1 mx-auto">
                    <i data-lucide="heart" class="w-4 h-4"></i>
                    <span>Vote</span>
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    lucide.createIcons();
    
    // Hide button if all loaded
    if (currentLength + 10 >= leaderboardData.length) {
        event.target.style.display = 'none';
    }
}

// Close modals on outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});