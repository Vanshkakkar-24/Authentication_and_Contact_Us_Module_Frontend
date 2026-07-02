import api from "./api";

export const submitContact = async (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
}) => {

    const response = await api.post(
        "/contact",
        data
    );

    return response.data;
};