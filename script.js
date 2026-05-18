document.addEventListener('DOMContentLoaded', () => {
    // Search Tabs interaction
    const tabBtns = document.querySelectorAll('.tab-btn');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => {
                b.classList.remove('active', 'text-brand-gold', 'border-b-2', 'border-brand-gold');
                b.classList.add('text-gray-500');
            });

            // Add active class to clicked button
            btn.classList.add('active', 'text-brand-gold', 'border-b-2', 'border-brand-gold');
            btn.classList.remove('text-gray-500');
        });
    });

    // Simple interaction for the search button
    const searchBtn = document.querySelector('.fa-search').parentElement;
    searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const icon = searchBtn.querySelector('i');
        icon.className = 'fas fa-spinner fa-spin mr-2';
        
        setTimeout(() => {
            icon.className = 'fas fa-search mr-2';
            alert('Searching for properties...');
        }, 1000);
    });
});
