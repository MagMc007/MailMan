// fetch the data for each and display using load
export async function loadData(id) {
    
    try {
        if (id !== 'compose'){
            // fetch the response
            const response = await fetch(`emails/${id}`);
            // convert response to data
            const data = await response.json();
            if (data) {
                return data;
            }
        }
        
        }
    catch (error) {
            console.log(error);
        }
}


const currentUser = document.querySelector('#user-email').innerText.trim();

export function load_mailbox(mailbox) {
  
    // Show the mailbox and hide other views
    document.querySelector('#emails-view').style.display = 'block';
    document.querySelector('#compose-view').style.display = 'none';
    document.querySelector('#detail-view').style.display = 'none';
    document.querySelector('.header-container').innerHTML =  `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;

    // fetch the data 
    const allItems = document.querySelectorAll('.item') 
    allItems.forEach(item => {
        item.addEventListener('click', async () => {
            let id = item.id;
            const datas = await loadData(id);
            if (datas) {
                const emailsView = document.querySelector('.emails-contents');

                
                // clear out any html
                emailsView.innerHTML = '';

                datas.forEach(data => {
                    // set its background
                    let read;
                    if (data.read) {
                         read = 'read';
                    }else {
                        read = '';
                    }

                    
                    // get the user
                    let nameLine;

                    if (data.sender === currentUser) {
                        // sent this email
                        nameLine = `To: ${data.recipients[0]}`;
                    } else {
                        // received this email
                        nameLine = `From: ${data.sender}`;
                    }
                    // load it with fetched data in html
                    emailsView.insertAdjacentHTML(
                    'beforeend',
                    `
                    <div class="data-container ${read}"  id="${data.id}">
                        <div class="name-container">
                        ${nameLine}</div>
                        <div class="body-container">${data.subject}</div>
                        <div class="date-container">${data.timestamp}</div>
                    </div>
                    `) 

                     

                })
            }
        })
    })
    
}