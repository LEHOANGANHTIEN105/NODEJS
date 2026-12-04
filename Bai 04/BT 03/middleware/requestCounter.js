let requestCount = 0;

function requestCounter(req, res, next) {
    requestCount++;

    console.log(`Tổng số yêu cầu: ${requestCount}`);

    next();
}

function getRequestCount() {
    return requestCount;
}

module.exports = {
    requestCounter,
    getRequestCount
};