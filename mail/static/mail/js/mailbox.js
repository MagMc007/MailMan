// fetch the data for each and display using load
export async function loadData(id) {
    try {
        // fetch the response
        const response = await fetch(`emails/${id}`);
        // convert response to data
        const data = await response.json();
        if (data) {
            console.log(data);
            return data;
            }
        }
        catch (error) {
            console.log(error);
        }
}


export function load_mailbox(mailbox) {
  
    // Show the mailbox and hide other views
    document.querySelector('#emails-view').style.display = 'block';
    document.querySelector('#compose-view').style.display = 'none';
    // fetch the data 
    let data = []
    const allItems = document.querySelectorAll('.item') 
    allItems.forEach(item => {
        item.addEventListener('click', async () => {
            let id = item.id;
            await loadData(id);
        })
    })

    document.querySelector('.header-container').innerHTML =  `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;
}