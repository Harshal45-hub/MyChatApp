export const postRequest = async (url: string, payload: any) => {

    try {

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        if (!(await response).ok) {
            console.log("error occurred");
        }

        const data = await response.json()

        console.log(data)

    } catch (error) {
        console.log(error)
    }
}