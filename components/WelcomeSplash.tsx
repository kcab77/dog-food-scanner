/**
 * Opening screen: Kyle's logo (a happy Lab with a bowl of food) hops in, barks "Woof!" twice,
 * then the screen zooms away into the scanner.
 *
 * Kyle, 2026-12-05: "change the home screen so it's a dog barking and happy with a bowl of food,
 * then it makes an animation cut to another screen with the scanner option." It replaces the
 * "Before you start / I Understand" screen. Nothing legal is lost: the full DISCLAIMER text still
 * shows on the main screen, and this screen keeps the one-line "not vet advice" summary plus the
 * version stamp used for bug reports.
 *
 * Plain React Native Animated (native driver), no new native module. Tap anywhere to skip.
 */
import React, { useEffect, useRef } from "react";
import { Animated, Easing, Image, Pressable, Text, View, useWindowDimensions } from "react-native";
import Constants from "expo-constants";
import { t } from "../lib/theme";

const LOGO = require("../assets/images/logo-full.png");

export default function WelcomeSplash({ onDone }: { onDone: () => void }) {
  const { width } = useWindowDimensions();
  const size = Math.min(width * 0.78, 340);

  const appear = useRef(new Animated.Value(0)).current; // logo in
  const hop = useRef(new Animated.Value(0)).current; // the bark hop
  const woof = useRef(new Animated.Value(0)).current; // speech bubble
  const tagline = useRef(new Animated.Value(0)).current;
  const leave = useRef(new Animated.Value(0)).current; // zoom-away cut
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    Animated.timing(leave, { toValue: 1, duration: 380, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(() => onDone());
  };

  useEffect(() => {
    const bark = () =>
      Animated.parallel([
        Animated.sequence([
          Animated.timing(hop, { toValue: 1, duration: 130, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.spring(hop, { toValue: 0, friction: 4, tension: 120, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.spring(woof, { toValue: 1, friction: 5, tension: 140, useNativeDriver: true }),
          Animated.delay(260),
          Animated.timing(woof, { toValue: 0, duration: 160, useNativeDriver: true }),
        ]),
      ]);
    const run = Animated.sequence([
      Animated.spring(appear, { toValue: 1, friction: 6, tension: 60, useNativeDriver: true }),
      bark(),
      Animated.delay(120),
      bark(),
      Animated.timing(tagline, { toValue: 1, duration: 380, useNativeDriver: true }),
      Animated.delay(900),
    ]);
    run.start(({ finished }) => { if (finished) finish(); });
    return () => run.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logoStyle = {
    width: size,
    height: size,
    borderRadius: 28,
    opacity: appear,
    transform: [
      { translateY: hop.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
      { scale: appear.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) },
      { rotate: hop.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "-3deg"] }) },
    ],
  };

  return (
    <Pressable onPress={finish} style={{ flex: 1, backgroundColor: t.bg }} accessibilityHint="Tap to skip">
      <Animated.View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 24,
          opacity: leave.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
          transform: [{ scale: leave.interpolate({ inputRange: [0, 1], outputRange: [1, 1.18] }) }],
        }}
      >
        <View style={{ width: size, height: size }}>
          <Animated.Image source={LOGO} style={logoStyle} resizeMode="contain" accessibilityLabel="Common Sense Dog: a happy Labrador with a bowl of food" />
          {/* The bark: pops out by the dog's mouth (upper right of the logo). */}
          <Animated.View
            pointerEvents="none"
            style={{
              position: "absolute",
              top: size * 0.06,
              right: -size * 0.02,
              backgroundColor: t.surface,
              borderColor: t.good,
              borderWidth: 2,
              borderRadius: 18,
              paddingHorizontal: 13,
              paddingVertical: 6,
              opacity: woof,
              transform: [
                { scale: woof.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }) },
                { rotate: "8deg" },
              ],
            }}
          >
            <Text style={{ color: t.goodDeep, fontSize: 20, fontWeight: "900" }}>Woof! 🐾</Text>
          </Animated.View>
        </View>

        <Animated.View style={{ opacity: tagline, alignItems: "center", marginTop: 18 }}>
          <Text style={{ color: t.textStrong, fontSize: 20, fontWeight: "800", textAlign: "center" }}>
            Is your dog's food any good?
          </Text>
          <Text style={{ color: t.good, fontSize: 16, fontWeight: "700", marginTop: 4 }}>Let's find out.</Text>
        </Animated.View>
      </Animated.View>

      <View style={{ paddingBottom: 34, paddingHorizontal: 24, alignItems: "center" }}>
        <Text style={{ color: t.textFaint, fontSize: 11, textAlign: "center" }}>
          Information only, not veterinary advice. Tap to skip.
        </Text>
        <Text style={{ color: t.textFaint, fontSize: 10, marginTop: 6, letterSpacing: 0.4 }}>
          v{Constants.nativeAppVersion ?? Constants.expoConfig?.version ?? "—"}
          {Constants.nativeBuildVersion ? ` · build ${Constants.nativeBuildVersion}` : ""}
        </Text>
      </View>
    </Pressable>
  );
}
