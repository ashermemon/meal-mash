import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import { Image } from "expo-image";
import { supabase } from "@/utils/supabase";

export type MealImage = {
  id: string;
  url: string;
};

type MealImageContextType = {
  mealImages: MealImage[];
  loading: boolean;
};

const MealImageContext = createContext<MealImageContextType>({
  mealImages: [],
  loading: true,
});

export function MealImageProvider({ children }: { children: React.ReactNode }) {
  const [mealImages, setMealImages] = useState<MealImage[]>([]);
  const [loading, setLoading] = useState(true);

  const loadedRef = useRef(false);
  const loadingRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    async function loadMealImages(attempt = 0) {
      if (loadedRef.current || loadingRef.current) return;
      loadingRef.current = true;

      let images: MealImage[] | null = null;
      try {
        const { data, error } = await supabase
          .from("meal_images")
          .select("id, url");
        if (error) throw error;
        // Drop junk rows (empty ids, folder placeholders).
        images = (data ?? []).filter(
          (image) =>
            image.id &&
            image.id.trim() !== "" &&
            !image.url.endsWith("/.emptyFolderPlaceholder"),
        );
      } catch (err) {
        console.error("Failed to load meal images:", err);
      }
      loadingRef.current = false;
      if (cancelled) return;

      if (images) {
        loadedRef.current = true;
        console.log(`[MealImages] loaded ${images.length} images`);
        setMealImages(images);
        setLoading(false);
        Image.prefetch(images.map((image) => image.url));
        return;
      }

      setLoading(false);
      // Retry with backoff: 2s, 4s, 8s, 16s, 30s...
      if (attempt < 5) {
        retryTimer = setTimeout(
          () => loadMealImages(attempt + 1),
          Math.min(2000 * 2 ** attempt, 30000),
        );
      }
    }

    loadMealImages();

    // If we never managed to load, try again whenever the app comes back to the foreground.
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active" && !loadedRef.current) loadMealImages();
    });

    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      sub.remove();
    };
  }, []);

  return (
    <MealImageContext.Provider value={{ mealImages, loading }}>
      {children}
    </MealImageContext.Provider>
  );
}

export function useMealImages() {
  return useContext(MealImageContext);
}
