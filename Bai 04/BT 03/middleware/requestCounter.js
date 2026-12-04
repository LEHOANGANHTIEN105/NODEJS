let requestCount = 0;

function requestCounter(req, res, next) {
    requestCount++;

    console.log(
        `Tong so yeu cau: ${requestCount}`
    );

    next();
}

function getRequestCount() {
    return requestCount;
}

module.exports = {
    requestCounter,
    getRequestCount
};