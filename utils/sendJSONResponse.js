export const sendJSONResponse = (res,statusCode, payLoad) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Acess-Control-Allow-Origin', '*');
    res.setHeader('Acess-Control-Allow-Methods','GET');
    res.statusCode = statusCode; 
    res.end(JSON.stringify(payLoad))
}