import { type APIRequestContext } from '@playwright/test';

export type Article = { userId: number; id: number; title: string; body: string };

export class ArticlesAPI {
    // The site calls its articles "posts"; the request itself is a GET
    static readonly articlesURL = 'https://jsonplaceholder.typicode.com/posts';

    private readonly request: APIRequestContext;

    //=====================Constructor==================
    constructor(request: APIRequestContext) {
        this.request = request;
    }

    //=====================Methods======================
    async getArticles() {
        return this.request.get(ArticlesAPI.articlesURL);
    }
}
