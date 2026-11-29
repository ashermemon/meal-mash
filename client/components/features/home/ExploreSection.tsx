import {
  Dimensions,
  Pressable,
  View,
  useWindowDimensions,
} from "react-native";
import { MAX_FONT_SCALE, Text } from "@/components/universal/AppText";
import React, { useContext, useState } from "react";
import * as Haptics from "expo-haptics";
import RecipeContext from "@/contexts/RecipeContext";
import { useStyles } from "@/styles/GlobalStyles";
import { useTheme, useIsDarkMode } from "@/contexts/ColorSchemeContext";
import { router } from "expo-router";
import icons3d from "@/components/universal/3dIcons";
import AppImage from "@/components/universal/AppImage";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";
import InfoTag from "../recipe/InfoTag";
import { useTintedBoxShadow } from "@/hooks/useBoxShadow";
import { useMealImages } from "@/contexts/MealImageContext";
import { getMealImageSource } from "@/utils/mealImageSource";
import { moderateScale, scale } from "@/utils/responsive";
import { featuredRecipes } from "@/constants/FeaturedRecipes";

export default function ExploreSection() {
  const styles = useStyles();
  const theme = useTheme();
  const isDark = useIsDarkMode();
  const featuredCarouselShadow = useTintedBoxShadow(theme.greyBlock);
  const { mealImages } = useMealImages();
  const featuredRecipesWithIcons = React.useMemo(
    () =>
      featuredRecipes.map((recipe) => ({
        ...recipe,
        icon: getMealImageSource(mealImages, recipe.imageCategory),
      })),
    [mealImages],
  );
  const [, setRecipeData] = useContext(RecipeContext);
  const openFeaturedRecipe = ({
    icon,
    ...recipe
  }: (typeof featuredRecipesWithIcons)[number]) => {
    Haptics.selectionAsync();
    setRecipeData(recipe);
    router.navigate("/followRecipe");
  };
  const ref = React.useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);
  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  const Block = ({
    title,
    color,
    children,
    link,
    height,
    icon,
  }: {
    title: string;
    color: string;
    children?: React.ReactNode;
    link?: string;
    height?: number;
    icon?: string;
  }) => {
    const blockShadow = useTintedBoxShadow(color);
    return (
      <Pressable
        style={[
          styles.homeBlock,
          {
            flex: 1,
            backgroundColor: color,
            height: height ? height : undefined,

            paddingHorizontal: moderateScale(10),
          },
          blockShadow,
        ]}
        onPress={() => router.navigate(`/${link}` as any)}
      >
        <></>

        <Text
          style={[
            styles.basicTextLeft,

            {
              fontFamily: "Nunito-SemiBold",
              fontSize: moderateScale(20),
              textAlign: "center",
              color: theme.pureWhite,
            },
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>
        {children}

        <View
          style={{
            justifyContent: "flex-end",
            flex: 1,
          }}
        >
          <AppImage
            source={(icon ? icons3d[icon] : icons3d.Default) || icons3d.Default}
            contentFit="contain"
            style={{
              alignSelf: "center",
              flex: 1,
              aspectRatio: 1,
            }}
          />
        </View>
      </Pressable>
    );
  };
  const [width, setWidth] = useState(Dimensions.get("window").width - 60);
  const { fontScale } = useWindowDimensions();
  const layoutKey = `${width}@${fontScale}`;
  const [contentHeight, setContentHeight] = useState({ key: "", height: 0 });
  const carouselHeight = Math.max(
    scale(105),
    contentHeight.key === layoutKey
      ? contentHeight.height + moderateScale(24)
      : 0,
  );
  const onSlideContentLayout = (h: number) =>
    setContentHeight((prev) =>
      prev.key === layoutKey && prev.height >= h
        ? prev
        : { key: layoutKey, height: h },
    );

  return (
    <View style={{ flexDirection: "column", gap: moderateScale(10), width: "100%", flex: 1 }}>
      <View
        style={[
          styles.homeBlock,
          featuredCarouselShadow,
          {
            flexGrow: 0,
            flexShrink: 0,
            backgroundColor: theme.greyBlock,

            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        {/* <View
          style={{
            borderBottomWidth: 1,
            paddingBottom: 5,
            marginBottom: 5,
            width: "100%",
            alignItems: "center",
            borderColor: theme.addButtonStroke,
          }}
        >
          <Text
            style={[
              styles.textLeftSemiBold,
              { fontSize: 16, margin: 5, fontFamily: "Nunito-Medium" },
            ]}
          >
            Featured Recipes of the Week
          </Text>
        </View> */}
        <View
          style={{ width: "100%" }}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
          <Carousel
            autoPlay
            autoPlayInterval={3000}
            scrollAnimationDuration={1500}
            ref={ref}
            width={width}
            data={featuredRecipesWithIcons}
            height={carouselHeight}
            onProgressChange={progress}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => openFeaturedRecipe(item)}
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: moderateScale(16),
                }}
              >
                <View style={{ flex: 0, marginRight: moderateScale(16) }}>
                  <AppImage
                    source={item.icon}
                    style={{
                      width: scale(73.6),
                      height: scale(73.6),
                    }}
                    contentFit="contain"
                  />
                </View>
                <View
                  style={{ flex: 1, gap: moderateScale(7) }}
                  onLayout={(e) =>
                    onSlideContentLayout(e.nativeEvent.layout.height)
                  }
                >
                  <Text
                    style={[
                      styles.basicTextLeft,

                      {
                        fontFamily: "Nunito-SemiBold",
                        fontSize: moderateScale(18),
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: moderateScale(7),
                    }}
                  >
                    <InfoTag
                      type="difficulty"
                      data={item.difficulty}
                      fontSize={12}
                      c
                    />
                    <InfoTag type="time" data={item.time} fontSize={12} c />
                    <InfoTag type="tags" data={item.tags[0]} fontSize={12} c />
                  </View>
                </View>
              </Pressable>
            )}
          />
        </View>

        <Pagination.Basic
          progress={progress}
          data={featuredRecipesWithIcons}
          size={7}
          dotStyle={{
            backgroundColor: isDark
              ? "rgba(255,255,255,0.25)"
              : "rgba(0,0,0,0.25)",
            borderRadius: 999,
          }}
          activeDotStyle={{
            backgroundColor: isDark ? "white" : "black",
            borderRadius: 999,
          }}
          containerStyle={{ gap: moderateScale(6), marginTop: moderateScale(6) }}
          onPress={onPressPagination}
        />
      </View>

      <View
        style={{
          flexDirection: "row",
          gap: moderateScale(10),
          width: "100%",
          flex: 1,
          minHeight: moderateScale(180) * Math.max(1, Math.min(fontScale, MAX_FONT_SCALE)),
        }}
      >
        <Block
          title="Meal Generator"
          color={isDark ? theme.blueBlock : theme.blueAccent}
          link="(tabs)/generationpage"
          icon="Burrito"
        >
          <Text
            style={[
              styles.basicTextCenter,
              {
                fontSize: moderateScale(10),
                marginVertical: moderateScale(5),
                color: theme.pureWhite,
              },
            ]}
          >
            Make a new dish from your leftovers and ingredients you already have
            at home!
          </Text>
        </Block>

        <View style={{ flex: 1, flexDirection: "column", gap: moderateScale(10) }}>
          <Block
            title="Your Pantry"
            color={isDark ? theme.orangeBlock : theme.orangeAccent}
            link="(tabs)/pantry"
            icon="Peach"
          />
          <Block
            title="Saved Recipes"
            color={isDark ? theme.greenBlock : theme.greenAccent}
            link="../saveshome"
            icon="RecipeBook"
          />
        </View>
      </View>
    </View>
  );
}
