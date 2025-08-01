document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.container');
    const card = document.querySelector('.card');

    // This function will handle both opening and closing the card
    function toggleCard() {
        container.classList.toggle('opened');
    }

    // This function will close the card specifically
    function closeCard() {
        container.classList.remove('opened');
    }

    // Event listener for clicks on the container (for mobile)
    container.addEventListener('click', function(event) {
        // Prevent the click inside the container from bubbling up to the document
        event.stopPropagation();
        toggleCard();
    });

    // Event listener for clicks on the entire document
    // This is how we detect a click "outside" the container
    document.addEventListener('click', function(event) {
        // Check if the clicked element is NOT the container or one of its children
        if (!container.contains(event.target) && container.classList.contains('opened')) {
            closeCard();
        }
    });

    // Event listeners for mouseenter/mouseleave (for desktop)
    // This check helps prevent the "click" event from interfering with "hover"
    if (window.matchMedia('(hover: hover)').matches) {
        container.addEventListener('mouseenter', function() {
            container.classList.add('opened');
        });

        container.addEventListener('mouseleave', function() {
            closeCard();
        });
    }
});