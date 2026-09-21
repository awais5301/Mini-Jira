import { apiClient } from "./client";

const getComments = async (id: string) => {
    const res = await apiClient(`/issues/${id}/comments`)
    return res
}

const postComment = async (id:string ,comment: string) => {
     const data = await apiClient(`/issues/${id}/comments`,
        {
            method: 'POST',
            body: JSON.stringify({ comment })
        }
    )


    return data
}


export {getComments, postComment}