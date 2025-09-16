// function to archive

export async function archive(id) {
    const response = await fetch(`emails/${id}`, {
        'method': 'PUT',
        'body': JSON.stringify(
            {
            'archived': true
            }
        )
    })
}