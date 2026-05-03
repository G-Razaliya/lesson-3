// Интерфейс описывает структуру поста из API
export interface IPost {
    userId: number;
    id: number;
    title: string;
    body: string;
}