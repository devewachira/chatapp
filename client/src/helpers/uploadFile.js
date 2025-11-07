const url = `${process.env.REACT_APP_BACKEND_URL}/api/upload`

const uploadFile = async(file)=>{
    const formData = new FormData()
    formData.append('file',file)

    const response = await fetch(url,{
        method : 'post',
        body : formData
    })
    const responseData = await response.json()

    return responseData
}

export default uploadFile
