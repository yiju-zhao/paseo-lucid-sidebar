import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { PluginSurfaceProps } from "@getpaseo/plugin/client";
import { Icon } from "@getpaseo/plugin/client/ui";
import { AboutSettings } from "./about";
import { PresentationSettings } from "./presentation";

const tabs = [
  { id: "presentation", label: "Sidebar presentation", icon: "PanelLeft" },
  { id: "about", label: "About", icon: "Info" },
] as const;

// The marketplace listing always renders the first registered settings screen.
// Keep both tabs inside that screen so selecting a tab works from either entry point.
export function SidebarSettings(props: PluginSurfaceProps) {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("presentation");
  const { colors } = props.theme;
  return (
    <View style={{ gap: 16 }}>
      <View accessibilityRole="tablist" style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
        {tabs.map(({ id, label, icon }) => {
          const selected = active === id;
          const color = selected ? colors.foreground : colors.foregroundMuted;
          return (
            <Pressable
              key={id}
              accessibilityRole="tab"
              accessibilityLabel={label}
              aria-selected={selected}
              onPress={() => setActive(id)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingHorizontal: 10,
                paddingVertical: props.layout.compact ? 10 : 6,
                borderRadius: 6,
                backgroundColor: selected ? colors.surface2 : "transparent",
              }}
            >
              <Icon name={icon} size={14} color={color} />
              <Text style={{ color }}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      {active === "about" ? <AboutSettings {...props} /> : <PresentationSettings {...props} />}
    </View>
  );
}
