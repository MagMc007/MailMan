import { load_mailbox } from './mailbox.js'

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#compose-form");

    if (form) {
        form.addEventListener("submit", async (event) => {
            event.preventDefault();  

            let to = document.querySelector('#compose-recipients');
            let sub= document.querySelector('#compose-subject');
            let body = document.querySelector('#compose-body');


            if (to && sub && body) {
                const objToSend = {
                'recipients': to.value,
                'subject': sub.value,
                'body': body.value
                }
                
                try {
                    const response = await fetch('/emails', {
                        method: 'POST',
                        body: JSON.stringify(
                            objToSend
                        )
                    })
                const data = await response.json();

                // if response is 201 load_mailbox
                if (response.status === 201) {
                    load_mailbox('inbox');
                }
                else if (response.status === 400) {
                    form.insertAdjacentHTML(
                        'beforeend', 
                        `<div class="alert alert-danger">${data.error}</div>`
                    );
                    }

                    setTimeout(() => {
                        document.querySelector('.alert').style.display = 'none'
                    }, 5000);
                }
                catch (error){
                     console.log(error);
                }    
            }
        });
    }
});
