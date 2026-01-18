const errorLoggingMiddleware = (req, res, next) => {
  const { method, url, body } = req;

  console.log(
    ":rocket: ~ Request:",
    method,
    url,
    body
  );

  const oldSend = res.send;

  res.send = function (data) {
    if (res.statusCode >= 400) {
      console.error(`
        API Error:
        ---------------------
        Method: ${method}
        URL: ${url}
        Payload: ${JSON.stringify(body, null, 2)}
        Response: ${data}
        Status: ${res.statusCode}
      `);
    }
    return oldSend.apply(res, arguments);
  };

  next();
};

module.exports = errorLoggingMiddleware;