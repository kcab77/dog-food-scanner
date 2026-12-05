/**
 * A reference card (infographic) that opens full screen when tapped.
 *
 * Kyle, 2026-12-05: "the flashcards you can't even see — make it so you click it and open it."
 * The cards are dense, wide images squeezed to phone width, so the text on them is unreadable
 * in place. Inline it renders exactly as before (same source, style and label), plus one small
 * "Tap to open full size" link. Tapping either opens a dark full-screen viewer; on iOS the
 * ScrollView's zoom scale gives pinch-to-zoom with no extra library.
 */
import React, { useState } from "react";
import { Image, Modal, Pressable, ScrollView, Text, TouchableOpacity, View, useWindowDimensions, type ImageSourcePropType, type ImageStyle, type StyleProp } from "react-native";
import { t } from "../lib/theme";

type Props = {
  source: ImageSourcePropType;
  style?: StyleProp<ImageStyle>;
  resizeMode?: "contain" | "cover" | "stretch" | "center";
  accessibilityLabel?: string;
};

export default function ZoomableImage({ source, style, resizeMode = "contain", accessibilityLabel }: Props) {
  const [open, setOpen] = useState(false);
  const { width, height } = useWindowDimensions();

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="imagebutton"
        accessibilityHint="Opens the card full screen"
      >
        <Image source={source} style={style} resizeMode={resizeMode} accessibilityLabel={accessibilityLabel} />
      </Pressable>
      <TouchableOpacity onPress={() => setOpen(true)} accessibilityRole="button">
        <Text style={{ color: t.info, fontSize: 12, fontWeight: "700", marginTop: 4, marginBottom: 6 }}>
          🔍 Tap to open full size
        </Text>
      </TouchableOpacity>

      <Modal visible={open} animationType="fade" transparent onRequestClose={() => setOpen(false)} supportedOrientations={["portrait", "landscape"]}>
        <View style={{ flex: 1, backgroundColor: t.scrimViewer }}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center", alignItems: "center" }}
            maximumZoomScale={4}
            minimumZoomScale={1}
            centerContent
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          >
            <Image
              source={source}
              style={{ width, height: height * 0.85 }}
              resizeMode="contain"
              accessibilityLabel={accessibilityLabel}
            />
          </ScrollView>
          <Text style={{ position: "absolute", bottom: 34, alignSelf: "center", color: t.onScrimViewer, opacity: 0.7, fontSize: 12 }}>
            Pinch to zoom
          </Text>
          <TouchableOpacity
            onPress={() => setOpen(false)}
            accessibilityRole="button"
            accessibilityLabel="Close"
            style={{ position: "absolute", top: 54, right: 18, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, borderWidth: 1, borderColor: t.onScrimViewer }}
          >
            <Text style={{ color: t.onScrimViewer, fontSize: 14, fontWeight: "800" }}>✕ Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </>
  );
}
