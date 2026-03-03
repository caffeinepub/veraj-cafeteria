import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    name: string;
    description: string;
    category: string;
    price: bigint;
    vegetarian: boolean;
}
export type Time = bigint;
export interface Review {
    date: Time;
    reviewerName: string;
    comment: string;
    rating: number;
}
export interface backendInterface {
    addMenuItem(name: string, category: string, description: string, price: bigint, vegetarian: boolean): Promise<void>;
    addReview(reviewerName: string, rating: number, comment: string): Promise<void>;
    getMenuItem(name: string): Promise<MenuItem>;
    getMenuItems(): Promise<Array<MenuItem>>;
    getMenuItemsByCategory(category: string): Promise<Array<MenuItem>>;
    getReviews(): Promise<Array<Review>>;
    submitContactForm(name: string, contact: string, message: string): Promise<void>;
}
