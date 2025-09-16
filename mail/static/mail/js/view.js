import {loadData} from './mailbox.js' 

document.addEventListener('click', async (event) => {
    if (event.target.closest('.data-container')) {
        const id = event.target.closest('.data-container').id;
        const data = await loadData(id);
        console.log(data);
    }
});
