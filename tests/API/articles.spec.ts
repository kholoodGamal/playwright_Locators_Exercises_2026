import { test, expect } from '@playwright/test';
import { ArticlesAPI, type Article } from '../../pages/API/ArticlesAPI';

test("TASK 401:should find the article with userId 10 and id 100", async ({ request }) => {
    const articlesAPI = new ArticlesAPI(request);

    const response = await articlesAPI.getArticles();
    expect(response.status()).toBe(200);

    const articles: Article[] = await response.json();
    const article = articles.find(item => item.userId === 10 && item.id === 100);
    expect(article).toBeDefined();
    console.log("Article title:", article!.title);
});
