import rootApiSlice from "@/store/api.slice";
import { mealsResponse } from "./meal.service.typs";
const prefix = "categories.php";
const userApiSlice = rootApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    meals: builder.query<mealsResponse, void>({
      query: () => `/${prefix}`,
    }),
  }),
});

export const { useMealsQuery } = userApiSlice;
