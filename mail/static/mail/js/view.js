import {loadData, load_mailbox} from './mailbox.js' 
import { reply } from './reply.js'
import { archive } from './archive.js'

// function to mark a mail read
async function markRead(id) {
    try {
        const response = await fetch(`emails/${id}`, {
            method: 'PUT',
            body: JSON.stringify({
                read: true
            })
        });
    } catch (error) {
        console.log(error);
    }
}

document.addEventListener('click', async (event) => {
    const container = event.target.closest('.data-container');
    if (container) {
        const id = container.id;
        const data = await loadData(id);

        // mark it read 
        await markRead(data.id);
        console.log(data);



        document.querySelector('#emails-view').style.display = 'none';
        document.querySelector('#compose-view').style.display = 'none';
        const viewContainer = document.querySelector('#detail-view');
        viewContainer.style.display = 'block';
        
        // fill in the inner html
        viewContainer.innerHTML = `
            <div class="info-container">
                <p><b>From</b>: ${data.sender}</p>
                <p><b>To</b>: ${data.recipients}</p>
                <p><b>Subject</b>: ${data.subject}</p>
                <p><b>On</b>: ${data.timestamp}</p>
             <hr>
             </div>
             <div class="message-container">
                <p>${data.body}</p>
             </div>

            <div class="util-container">
            <button class="btn btn-primary reply">Reply</button>
            <button class="btn btn-primary archive">Archive</button>
            <button class="btn btn-danger archived">Unrchive</button>
            </div>
        `
        const user = document.querySelector('#user-email').innerText.trim();


        // reply
        document.querySelector('.reply').addEventListener('click', async() => {
            await reply(user, data.sender, data.subject, data.body, data.timestamp)
        });

        // check if mail is archived
        if (data.archived) {
            document.querySelector('.archive').style.visibility = 'hidden';
            document.querySelector('.archived').style.visibility = 'visible';
        } else {
            document.querySelector('.archive').style.visibility = 'visible';
            document.querySelector('.archived').style.visibility = 'hidden';
        }


        // archive
        document.querySelector('.archive').addEventListener('click', async() => {
            await archive(data.id, true)
            load_mailbox('archive')
            console.log('archived')
        });

        //unarchive
        document.querySelector('.archived').addEventListener('click', async() => {
            await archive(data.id, false)
            load_mailbox('archive')
            console.log('unarchived')
        });


    }
});


