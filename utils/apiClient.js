import { randomUUID } from 'node:crypto';

const requestId = randomUUID();

export class ApiClient {
    constructor(request, token) {
        this.request = request;
        this.headers = {
            Authorization: `Bearer ${token}`,
            'x-request-id': requestId,
        }

    }

    get(path) {
        return this.request.get(path, { headers: this.headers });
    }
    post(path, data) {
        return this.request.post(path, { data, headers: this.headers });
    }
    put(path, data) {
        return this.request.put(path, { data, headers: this.headers });
    }
    patch(path, data) {
        return this.request.patch(path, { data, headers: this.headers });
    }
    remove(path) {
        return this.request.delete(path, { headers: this.headers });
    }
}
