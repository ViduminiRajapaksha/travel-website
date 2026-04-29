const getApiError = (error, fallbackMessage) => {
    const responseData = error?.response?.data;

    if (responseData?.message) {
        return responseData.message;
    }

    if (responseData?.error) {
        return responseData.error;
    }

    if (Array.isArray(responseData?.errors) && responseData.errors.length > 0) {
        return responseData.errors[0].msg || fallbackMessage;
    }

    return fallbackMessage;
};

export default getApiError;
