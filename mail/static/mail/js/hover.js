document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.sidebar'); 

    sidebar.addEventListener('mouseover', () => {
        document.querySelector('.sidebar').style.width = '15vw';
        document.querySelector('.content').style.width = '85vw';
        document.querySelectorAll('span').forEach(span => {
            span.style.display = 'block';
        })
        

    });
    

    sidebar.addEventListener('mouseout', () => {
        document.querySelector('.sidebar').style.width = '5vw';
        document.querySelector('.content').style.width = '95vw';
        document.querySelectorAll('span').forEach(span => {
            span.style.display = 'none';
        })
    });

});
