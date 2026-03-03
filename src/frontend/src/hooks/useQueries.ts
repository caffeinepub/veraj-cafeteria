import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MenuItem, Review } from "../backend.d";
import { useActor } from "./useActor";

// ── Menu Items ──────────────────────────────────────────────
export function useMenuItems() {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMenuItems();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useMenuItemsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") return actor.getMenuItems();
      return actor.getMenuItemsByCategory(category);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

// ── Reviews ──────────────────────────────────────────────────
export function useReviews() {
  const { actor, isFetching } = useActor();
  return useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReviews();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 2,
  });
}

export function useAddReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      reviewerName,
      rating,
      comment,
    }: {
      reviewerName: string;
      rating: number;
      comment: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addReview(reviewerName, rating, comment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}

// ── Contact Form ─────────────────────────────────────────────
export function useSubmitContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      contact,
      message,
    }: {
      name: string;
      contact: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitContactForm(name, contact, message);
    },
  });
}

// ── Seed Data ─────────────────────────────────────────────────
export function useSeedData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not available");

      const existing = await actor.getMenuItems();
      if (existing.length > 0) return; // already seeded

      const menuItems: Array<{
        name: string;
        category: string;
        description: string;
        price: bigint;
        vegetarian: boolean;
      }> = [
        // Burgers
        {
          name: "Classic Aloo Tikki Burger",
          category: "Burgers",
          description:
            "Crispy aloo tikki patty with lettuce, tomato, and tangy chutney",
          price: 99n,
          vegetarian: true,
        },
        {
          name: "Spicy Chicken Burger",
          category: "Burgers",
          description: "Juicy grilled chicken with spicy mayo and crunchy slaw",
          price: 149n,
          vegetarian: false,
        },
        {
          name: "Double Veg Delight Burger",
          category: "Burgers",
          description:
            "Double patty with cheese, grilled onions and zesty sauce",
          price: 129n,
          vegetarian: true,
        },
        {
          name: "Peri Peri Chicken Burger",
          category: "Burgers",
          description: "Flame-grilled chicken glazed with peri peri sauce",
          price: 169n,
          vegetarian: false,
        },
        // Pasta
        {
          name: "Arrabbiata Penne",
          category: "Pasta",
          description:
            "Classic Italian penne in fiery tomato sauce with garlic",
          price: 149n,
          vegetarian: true,
        },
        {
          name: "White Sauce Pasta",
          category: "Pasta",
          description: "Creamy béchamel sauce pasta with mixed vegetables",
          price: 159n,
          vegetarian: true,
        },
        {
          name: "Pesto Fusilli",
          category: "Pasta",
          description: "Fresh basil pesto with sun-dried tomatoes and parmesan",
          price: 179n,
          vegetarian: true,
        },
        {
          name: "Chicken Alfredo",
          category: "Pasta",
          description: "Grilled chicken strips in rich parmesan cream sauce",
          price: 199n,
          vegetarian: false,
        },
        // Sandwiches
        {
          name: "Grilled Veggie Club",
          category: "Sandwiches",
          description:
            "Toasted multi-grain bread with grilled vegetables and hummus",
          price: 119n,
          vegetarian: true,
        },
        {
          name: "Chicken Tikka Sandwich",
          category: "Sandwiches",
          description:
            "Tender chicken tikka with mint chutney and crisp lettuce",
          price: 139n,
          vegetarian: false,
        },
        {
          name: "Paneer Makhani Wrap",
          category: "Sandwiches",
          description:
            "Soft paneer in buttery makhani sauce wrapped in a tortilla",
          price: 129n,
          vegetarian: true,
        },
        {
          name: "BLT Toastie",
          category: "Sandwiches",
          description:
            "Bacon, lettuce, tomato on sourdough toast with garlic aioli",
          price: 149n,
          vegetarian: false,
        },
        // Snacks
        {
          name: "Masala Fries",
          category: "Snacks",
          description: "Crispy fries tossed with chaat masala and lime juice",
          price: 79n,
          vegetarian: true,
        },
        {
          name: "Chicken Popcorn",
          category: "Snacks",
          description: "Bite-sized crispy chicken morsels with dipping sauces",
          price: 129n,
          vegetarian: false,
        },
        {
          name: "Veg Spring Rolls",
          category: "Snacks",
          description:
            "Crispy rolls stuffed with seasoned vegetables and noodles",
          price: 99n,
          vegetarian: true,
        },
        {
          name: "Mozzarella Sticks",
          category: "Snacks",
          description: "Golden fried cheese sticks with marinara dipping sauce",
          price: 119n,
          vegetarian: true,
        },
        // Beverages
        {
          name: "Mango Lassi",
          category: "Beverages",
          description: "Thick and creamy yogurt-based mango drink",
          price: 79n,
          vegetarian: true,
        },
        {
          name: "Cold Coffee",
          category: "Beverages",
          description: "Chilled blended coffee with vanilla ice cream",
          price: 99n,
          vegetarian: true,
        },
        {
          name: "Fresh Lime Soda",
          category: "Beverages",
          description: "Refreshing lime juice with soda and mint",
          price: 59n,
          vegetarian: true,
        },
        {
          name: "Strawberry Milkshake",
          category: "Beverages",
          description: "Thick shake with fresh strawberries and cream",
          price: 119n,
          vegetarian: true,
        },
        // Healthy Options
        {
          name: "Quinoa Power Bowl",
          category: "Healthy Options",
          description:
            "Protein-rich quinoa with roasted veggies and tahini dressing",
          price: 199n,
          vegetarian: true,
        },
        {
          name: "Garden Fresh Salad",
          category: "Healthy Options",
          description:
            "Crisp greens with avocado, cherry tomatoes and lemon vinaigrette",
          price: 149n,
          vegetarian: true,
        },
        {
          name: "Grilled Chicken Salad",
          category: "Healthy Options",
          description:
            "Sliced grilled chicken on a bed of mixed greens with light dressing",
          price: 179n,
          vegetarian: false,
        },
        {
          name: "Oats Banana Smoothie",
          category: "Healthy Options",
          description:
            "Nutritious blend of oats, banana, honey and low-fat yogurt",
          price: 129n,
          vegetarian: true,
        },
      ];

      const reviews = [
        {
          reviewerName: "Rahul Sharma",
          rating: 5,
          comment:
            "Highly recommend checking this place out! The food quality is amazing and the ambience is perfect for hanging out with friends.",
        },
        {
          reviewerName: "Priya Mehta",
          rating: 5,
          comment:
            "I tried yummy food for the first time in Ellenabad here! The burgers and pasta are absolutely delicious. Will definitely come back.",
        },
        {
          reviewerName: "Vikram Singh",
          rating: 4,
          comment:
            "Great experience overall. The masala fries and cold coffee are a killer combo. Service was quick and friendly.",
        },
        {
          reviewerName: "Anita Kapoor",
          rating: 5,
          comment:
            "Best fast food in Ellenabad by far. Love the healthy options on the menu — finally a place where you can eat right!",
        },
        {
          reviewerName: "Deepak Verma",
          rating: 4,
          comment:
            "The paneer wrap and mango lassi are my go-to order. Portion size is generous for the price. Highly satisfied.",
        },
      ];

      await Promise.all([
        ...menuItems.map((item) =>
          actor.addMenuItem(
            item.name,
            item.category,
            item.description,
            item.price,
            item.vegetarian,
          ),
        ),
        ...reviews.map((r) =>
          actor.addReview(r.reviewerName, r.rating, r.comment),
        ),
      ]);

      queryClient.invalidateQueries({ queryKey: ["menuItems"] });
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
    onError: (err) => {
      console.error("Seed failed:", err);
    },
  });
}

export type { MenuItem, Review };
