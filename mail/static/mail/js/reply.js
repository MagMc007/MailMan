// make a function to reply
export async function reply(from, to, sub, body, timestamp) {
    // dislay only the form
    document.querySelector('#emails-view').style.display = 'none';
    document.querySelector('#compose-view').style.display = 'block';
    document.querySelector('#detail-view').style.display = 'none';

    // pre-populate the form 
    document.querySelector('#compose-sender').value = from;
    document.querySelector('#compose-recipients').value = to;
    document.querySelector('#compose-subject').value = `Re: ${sub}`;
    document.querySelector('#compose-body').value =  `On ${timestamp} ${from} wrote:   ${body}\n\n`
    // dispable the recipient 
    document.querySelector('#compose-recipients').disabled = true;

    // prepare the reply object
    const objToReply = {
        'recipients': document.querySelector('#compose-recipients').value,
        'subject': document.querySelector('#compose-subject').value,
        'body': document.querySelector('#compose-body').value
    }

    try {
        const response = await fetch('/emails', {
            method: 'POST',
            body: JSON.stringify(
                objToReply
            )
        })
        // restore 
        document.querySelector('#compose-recipients').disabled = false;
        const data = await response.json();
    }catch (error) {
        console.log(error);
    }
}