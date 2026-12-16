import { randomUUID } from 'node:crypto';

const requestId = randomUUID();

export class ApiClient {
    constructor(request, token) {
        this.request = request;
        this.headers = {
            Authorization: `Bearer ${token}`
        }
    }

    buildHeaders(extraHeaders = {}) {
        return {
            ...this.headers,
            'x-request-id': randomUUID(),
            ...extraHeaders,
        };
    }

    get(path, extraHeaders = {}) {
        return this.request.get(path, { headers: this.buildHeaders(extraHeaders = {}) });
    }
    post(path, data, extraHeaders = {}) {
        return this.request.post(path, { data, headers: this.buildHeaders(extraHeaders = {}) });
    }
    put(path, data, extraHeaders = {}) {
        return this.request.put(path, { data, headers: this.buildHeaders(extraHeaders = {}) });
    }
    patch(path, data, extraHeaders = {}) {
        return this.request.patch(path, { data, headers: this.buildHeaders(extraHeaders = {}) });
    }
    remove(path) {
        return this.request.delete(path, { headers: this.buildHeaders(extraHeaders = {}) });
    }
}
