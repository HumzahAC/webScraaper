// Arsenal 2024-25 Season Statistics - Simple Display for Easy Scraping

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    console.log('Arsenal 2024-25 Season statistics page loaded');
    
    // Add data attributes to make scraping easier
    addScrapingAttributes();
    
    // Add some basic accessibility enhancements
    enhanceAccessibility();
});

// Add helpful data attributes for web scraping
function addScrapingAttributes() {
    // Add data attributes to club info elements
    const clubCountry = document.querySelector('.club-country');
    const clubRecord = document.querySelector('.club-record');
    
    if (clubCountry) {
        clubCountry.setAttribute('data-club-info', 'country');
    }
    
    if (clubRecord) {
        clubRecord.setAttribute('data-club-info', 'record');
    }
    
    // Add data attributes to player rows for easier scraping
    const playerRows = document.querySelectorAll('.player-row');
    playerRows.forEach((row, index) => {
        row.setAttribute('data-player-index', index);
        
        // Add individual data attributes to each cell
        const nameCell = row.querySelector('.player-name');
        const positionCell = row.querySelector('.player-position');
        const ageCell = row.querySelector('.player-age');
        const gamesCell = row.querySelector('.player-games-started');
        const minutesCell = row.querySelector('.player-minutes-played');
        
        if (nameCell) nameCell.setAttribute('data-field', 'name');
        if (positionCell) positionCell.setAttribute('data-field', 'position');
        if (ageCell) ageCell.setAttribute('data-field', 'age');
        if (gamesCell) gamesCell.setAttribute('data-field', 'games-started');
        if (minutesCell) minutesCell.setAttribute('data-field', 'minutes-played');
    });
    
    console.log(`Added scraping attributes to ${playerRows.length} player records`);
}

// Basic accessibility enhancements
function enhanceAccessibility() {
    // Add table caption for screen readers
    const table = document.querySelector('.player-table');
    if (table && !table.querySelector('caption')) {
        const caption = document.createElement('caption');
        caption.textContent = 'Arsenal Player Statistics for 2024-25 Premier League Season';
        caption.style.position = 'absolute';
        caption.style.left = '-9999px';
        table.insertBefore(caption, table.firstChild);
    }
    
    // Ensure proper heading hierarchy
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    headings.forEach(heading => {
        if (!heading.getAttribute('role')) {
            heading.setAttribute('role', 'heading');
        }
    });
}