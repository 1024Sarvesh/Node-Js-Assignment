
import http from 'node:http';


let students = [
    {
        id: 1,
        name: 'Rahul',
        age: 21,
        course: 'BCA'
    },
    {
        id: 2,
        name: 'Amit',
        age: 22,
        course: 'MCA'
    }
];

let products = [
    {
        id: 1,
        name: 'Laptop',
        price: 50000
    },
    {
        id: 2,
        name: 'Mobile',
        price: 20000
    }
];

let users = [
    {
        id: 1,
        name: 'Rahul',
        email: 'rahul@gmail.com'
    },
    {
        id: 2,
        name: 'Amit',
        email: 'amit@gmail.com'
    }
];

function sendJSON(res, statusCode, data) {

    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify(data, null, 2));

}
function sendText(res, statusCode, message) {
    res.writeHead(statusCode, {
        'Content-Type': 'text/plain; charset=utf-8'
    });
    res.end(message);
}


function sendHTML(res, statusCode, html) {

    res.writeHead(statusCode, {
        'Content-Type': 'text/html; charset=utf-8'
    });
    res.end(html);

}
async function getBody(req) {
    let body = '';
    for await (const chunk of req) {
        body += chunk;
        if (Buffer.byteLength(body) > 100000) {
            const error = new Error('Request body too large');
            error.statusCode = 413;
            throw error;
        }
    }
    if (!body.trim()) {
        return {};
    }
    try {
        return JSON.parse(body);
    } catch {

        const error = new Error('Invalid JSON');
        error.statusCode = 400;
        throw error;
    }
}

async function handleCRUD(req, res, pathname, collectionName) {
    const collections = {
        students,
        products,
        users
    };
    const data = collections[collectionName];
    const parts = pathname.split('/');
    const id = parts.length === 4
        ? Number(parts[3])
        : null;

    if (req.method === 'GET' && id === null) {
        return sendJSON(res, 200, data);
    }


    if (req.method === 'GET' && Number.isInteger(id) && id > 0) {
        const record = data.find(item => item.id === id);
        if (!record) {
            return sendJSON(res, 404, {
                message: 'Record not found'
            });
        }

        return sendJSON(res, 200, record);
    }

    if (req.method === 'POST' && id === null) {
        const body = await getBody(req);
        let newRecord;
        if (collectionName === 'students') {
            if (
                typeof body.name !== 'string' ||
                !body.name.trim() ||
                !Number.isInteger(body.age) ||
                body.age < 0 ||
                typeof body.course !== 'string' ||
                !body.course.trim()
            ) {

                return sendJSON(res, 400, {
                    message: 'Enter valid name, age and course'
                });

            }

            newRecord = {
                id: data.length
                    ? Math.max(...data.map(item => item.id)) + 1
                    : 1,
                name: body.name.trim(),
                age: body.age,
                course: body.course.trim()
            };

        }
        else if (collectionName === 'products') {

            if (
                typeof body.name !== 'string' ||
                !body.name.trim() ||
                typeof body.price !== 'number' ||
                !Number.isFinite(body.price) ||
                body.price < 0
            ) {
                return sendJSON(res, 400, {
                    message: 'Enter valid product name and price'
                });

            }
            newRecord = {
                id: data.length
                    ? Math.max(...data.map(item => item.id)) + 1
                    : 1,
                name: body.name.trim(),
                price: body.price
            };

        }

        else {

            if (
                typeof body.name !== 'string' ||
                !body.name.trim() ||
                typeof body.email !== 'string' ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
            ) {

                return sendJSON(res, 400, {
                    message: 'Enter valid name and email'
                });

            }

            newRecord = {
                id: data.length
                    ? Math.max(...data.map(item => item.id)) + 1
                    : 1,
                name: body.name.trim(),
                email: body.email.trim()
            };

        }

        data.push(newRecord);

        return sendJSON(res, 201, {
            message: 'Record created successfully',
            data: newRecord
        });

    }


    if (
        req.method === 'PUT' &&
        Number.isInteger(id) &&
        id > 0
    ) {

        const record = data.find(item => item.id === id);
        if (!record) {
            return sendJSON(res, 404, {
                message: 'Record not found'
            });

        }
        const body = await getBody(req);
        let valid = false;
        if (collectionName === 'students') {
            valid =
                typeof body.name === 'string' &&
                !!body.name.trim() &&
                Number.isInteger(body.age) &&
                body.age >= 0 &&
                typeof body.course === 'string' &&
                !!body.course.trim();
            if (valid) {
                record.name = body.name.trim();
                record.age = body.age;
                record.course = body.course.trim();
            }
        }
        else if (collectionName === 'products') {
            valid =
                typeof body.name === 'string' &&
                !!body.name.trim() &&
                typeof body.price === 'number' &&
                Number.isFinite(body.price) &&
                body.price >= 0;
            if (valid) {
                record.name = body.name.trim();
                record.price = body.price;
            }
        }
        else {
            valid =
                typeof body.name === 'string' &&
                !!body.name.trim() &&
                typeof body.email === 'string' &&
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email);
            if (valid) {
                record.name = body.name.trim();
                record.email = body.email.trim();
            }
        }
        if (!valid) {
            return sendJSON(res, 400, {
                message: 'Invalid record data'
            });
        }
        return sendJSON(res, 200, {
            message: 'Record updated successfully',
            data: record
        });
    }
    if (
        req.method === 'DELETE' &&
        Number.isInteger(id) &&
        id > 0
    ) {
        const index = data.findIndex(item => item.id === id);
        if (index === -1) {
            return sendJSON(res, 404, {
                message: 'Record not found'
            });

        }
        const deleted = data.splice(index, 1);
        return sendJSON(res, 200, {
            message: 'Record deleted successfully',
            data: deleted[0]
        });
    }
    return sendJSON(res, 405, {
        message: 'Method not allowed'
    });
}
const server = http.createServer(async (req, res) => {
    const myURL = new URL(req.url, 'http://localhost');
    const pathname = myURL.pathname;
    const query = myURL.searchParams;
    try {
        if (req.method === 'GET' && pathname === '/') {
            return sendHTML(res, 200, `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>njhgff</title>
                </head>
                <body>
                    <h1>Hello World!</h1>
                    <ul>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/hello">Hello World</a></li>
                        <li><a href="/name">My Name</a></li>
                        <li><a href="/json">JSON Response</a></li>
                        <li><a href="/students">Students API</a></li>
                        <li><a href="/products">Products API</a></li>
                        <li><a href="/users">Users API</a></li>
                    </ul>
                </body>
                </html>
            `);
        }
        else if (req.method === 'GET' && pathname === '/hello') {
            return sendText(res, 200, 'Hello World');
        }
        else if (req.method === 'GET' && pathname === '/name') {
            return sendText(res, 200, 'My name is Sarvesh Kumar');
        }
        else if (req.method === 'GET' && pathname === '/text') {
            return sendText(res, 200, 'This is a plain text response');
        }
        else if (req.method === 'GET' && pathname === '/html') {
            return sendHTML(res, 200, `
                <p>This is an HTML response.</p>
            `);
        }
        else if (req.method === 'GET' && pathname === '/json') {
            return sendJSON(res, 200, {
                id: 1,
                name: 'sarvesh',
                age: 21,
                course: 'BCA'
            });
        }
        else if (req.method === 'GET' && pathname === '/headers') {
            res.setHeader('X-Powered-By', 'Node.js');
            res.setHeader('Author', 'sarvesh');
            return sendText(res, 200, 'HTTP Headers Example');
        }
        else if (req.method === 'GET' && pathname === '/demo/get') {
            return sendJSON(res, 200, {
                message: 'GET request received',
                method: req.method
            });
        }
        else if (req.method === 'POST' && pathname === '/demo/post') {
            const body = await getBody(req);
            return sendJSON(res, 201, {
                message: 'POST request received',
                receivedData: body
            });
        }
        else if (req.method === 'PUT' && pathname === '/demo/put') {
            const body = await getBody(req);
            return sendJSON(res, 200, {
                message: 'PUT request received',
                updatedData: body
            });
        }
        else if (req.method === 'DELETE' && pathname === '/demo/delete') {
            return sendJSON(res, 200, {
                message: 'DELETE request received'
            });
        }
        else if (req.method === 'GET' && pathname === '/about') {
            return sendText(res, 200, 'This is About Page');
        }
        else if (req.method === 'GET' && pathname === '/contact') {
            return sendJSON(res, 200, {
                email: 'example@gmail.com',
                phone: '1234567890'
            });
        }
        else if (req.method === 'GET' && pathname === '/demo/pathname') {
            return sendJSON(res, 200, {
                pathname: pathname
            });
        }
        else if (req.method === 'GET' && pathname === '/demo/query') {
            return sendJSON(res, 200, {
                name: query.get('name'),
                age: query.get('age')
            });
        }
        else if (req.method === 'POST' && pathname === '/demo/json-body') {
            if (!req.headers['content-type']?.includes('application/json')) {
                return sendJSON(res, 415, {
                    message: 'Content-Type must be application/json'
                });
            }
            const body = await getBody(req);
            return sendJSON(res, 200, {
                message: 'JSON received successfully',
                data: body
            });
        }

        else if (req.method === 'GET' && pathname === '/content/text') {
            return sendText(res, 200, 'Plain text content');
        }

        else if (req.method === 'GET' && pathname === '/content/html') {
            return sendHTML(res, 200, '<h1>HTML Content</h1>');
        }
        else if (req.method === 'GET' && pathname === '/content/json') {
            return sendJSON(res, 200, {
                message: 'JSON Content'
            });

        }
        else if (/^\/api\/students(?:\/\d+)?$/.test(pathname)) {

            return await handleCRUD(
                req,
                res,
                pathname,
                'students'
            );

        }
        else if (/^\/api\/products(?:\/\d+)?$/.test(pathname)) {

            return await handleCRUD(
                req,
                res,
                pathname,
                'products'
            );

        }

        else if (/^\/api\/users(?:\/\d+)?$/.test(pathname)) {
            return await handleCRUD(
                req,
                res,
                pathname,
                'users'
            );
        }

        else if (/^\/students(?:\/\d+)?$/.test(pathname)) {
            return await handleCRUD(
                req,
                res,
                pathname.replace('/students', '/api/students'),
                'students'
            );
        }
        else if (/^\/products(?:\/\d+)?$/.test(pathname)) {
            return await handleCRUD(
                req,
                res,
                pathname.replace('/products', '/api/products'),
                'products'
            );
        }
        else {
            return sendJSON(res, 404, {
                status: 404,
                message: '404 Page Not Found',
                requestedURL: pathname
            });
        }
    } catch (error) {
        console.error(error);
        if (!res.headersSent) {
            return sendJSON(
                res,
                error.statusCode || 400,
                {
                    message: error.message || 'Something went wrong'
                }
            );
        }
        res.destroy();
    }
});

server.listen(3000, () => {
    console.log("server started on 3000 port")


});
