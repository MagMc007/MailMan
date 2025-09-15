setTimeout(() => {
    // display message for two secont then remove it
    const alert = document.querySelector('.alert');
    if (alert) {
        alert.style.display =  'none';
    }
}, 2000);

