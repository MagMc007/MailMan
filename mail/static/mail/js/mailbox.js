// fetch the data for each and display using load
export async function loadData(id) {
    try {
        // fetch the response
        const response = await fetch(`emails/${id}`);
        // convert response to data
        const data = await response.json();
        if (data) {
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
    document.querySelector('.header-container').innerHTML =  `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;

    // fetch the data 
    const allItems = document.querySelectorAll('.item') 
    allItems.forEach(item => {
        item.addEventListener('click', async () => {
            let id = item.id;
            const datas = await loadData(id);
            console.log(datas);

            if (datas) {
                const emailsView = document.querySelector('#emails-view');
                datas.forEach( data => {
                    emailsView.insertAdjacentHTML(
                    'beforeend',
                    `
                    <div class="data-container" id="${data.id}">
                        <div class="name-container">To: ${data.recipients[0]}</div>
                        <div class="body-container">${data.subject}</div>
                        <div class="date-container">${data.timestamp}</div>
                    </div>
                    `
                    );  
                })
            }
        })
    })
    

    
    


}