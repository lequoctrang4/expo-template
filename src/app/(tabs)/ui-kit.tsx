/**
 * UI Kit — interactive reference for every core component.
 *
 * Sections:
 *  1.  Typography   · CText
 *  2.  Layout       · CView
 *  3.  Buttons      · CButton
 *  4.  Badges       · CBadge
 *  5.  Cards        · CCard
 *  6.  Inputs       · CInput
 *  7.  Avatars      · CAvatar
 *  8.  Chips        · CChip
 *  9.  Rows         · CRow
 *  10. Dividers     · CDivider
 *  11. Collapsible  · CCollapsible
 *  12. Checkbox     · CCheckbox
 *  13. Switch       · CSwitch
 *  14. Radio        · CRadio
 *  15. Skeleton     · CSkeleton
 *  16. Image        · CImage
 *  17. Bottom Modal · CBottomModal
 *  18. Colour Tokens
 */
import React, { useRef, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  CAvatar,
  CBadge,
  CBottomModal,
  CButton,
  CCard,
  CCheckbox,
  CChip,
  CCollapsible,
  CDivider,
  CImage,
  CInput,
  CRadio,
  CRow,
  CSection,
  CSkeleton,
  CSwitch,
  CText,
  CView,
  type FlexAlign,
} from "@/components/core";
import {
  BottomTabInset,
  FontSize,
  LetterSpacing,
  MaxContentWidth,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

// ─── Local helpers ────────────────────────────────────────────────────────────

function CodeHint({ children }: { children: string }) {
  return (
    <CView bg="backgroundElement" rounded="md" px={Spacing.sm} py={6} mb={Spacing.md}>
      <CText type="code" color="primary">{children}</CText>
    </CView>
  );
}

function Row({ children, gap = Spacing.sm, align }: { children: React.ReactNode; gap?: number; align?: FlexAlign }) {
  return (
    <CView row wrap align={align ?? "center"} gap={gap} mb={Spacing.sm}>
      {children}
    </CView>
  );
}

function SectionLabel({ label }: { label: string }) {
  return <CText type="caption" color="textSecondary" mb={6}>{label}</CText>;
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function UIKitScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const [inputVal, setInputVal] = useState("");
  const [chips, setChips] = useState<string[]>(["Design", "React Native", "Expo"]);
  const [selectedChip, setSelectedChip] = useState("Design");
  const [toggle, setToggle] = useState(false);

  // Form controls
  const [checked, setChecked] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);
  const [switchLabel, setSwitchLabel] = useState(true);
  const [radioVal, setRadioVal] = useState<"a" | "b" | "c">("a");

  // Bottom Modal refs
  const basicModalRef = useRef<CBottomModal>(null);
  const actionsModalRef = useRef<CBottomModal>(null);
  const columnModalRef = useRef<CBottomModal>(null);

  return (
    <ScrollView
      contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + BottomTabInset + Spacing.xl }]}
      showsVerticalScrollIndicator={false}
    >
      <CView style={styles.container}>
        {/* ── Page header ────────────────────────────────────────────────── */}
        <CView mb={Spacing["2xl"]}>
          <CText type="title" mb={Spacing.sm}>UI Kit</CText>
          <CText type="default" color="textSecondary">
            Live reference for every core component. All props are theme-aware and refresh instantly on light / dark switch.
          </CText>
        </CView>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 1. TYPOGRAPHY                                                       */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CText · Typography" subtitle="type= selects a named variant" variant="prominent">
          <CodeHint>{'<CText type="title">Hello</CText>'}</CodeHint>
          <CText type="title" mb={4}>Title — h1 bold (40px)</CText>
          <CText type="subtitle" mb={4}>Subtitle — h2 semibold (32px)</CText>
          <CText type="default" mb={4}>Default — body 18 medium</CText>
          <CText type="small" mb={4}>Small — body 14</CText>
          <CText type="smallBold" mb={4}>SmallBold — body 14 bold</CText>
          <CText type="caption" mb={4}>Caption — xs 12 wide spacing</CText>
          <CText type="label" mb={4}>Label — sm 14 semibold</CText>
          <CText type="link" mb={4}>link variant</CText>
          <CText type="linkPrimary" mb={4}>linkPrimary variant</CText>
          <CText type="code" mb={Spacing.md}>code · mono 14</CText>

          <CodeHint>{'<CText size={FontSize.xl} weight="bold" color="primary" />'}</CodeHint>
          <Row><CText size={FontSize["2xl"]} weight="bold" color="primary">2XL Bold Primary — 26px</CText></Row>
          <Row><CText size={FontSize.lg} weight="semibold" italic color="textSecondary">LG Semibold Italic — 20px</CText></Row>
          <Row><CText size={FontSize.sm} underline tracking={LetterSpacing.wider}>SM underline — 14px</CText></Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 2. LAYOUT                                                           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CView · Layout" subtitle="Shorthand props for padding, flex, bg, rounded, shadow" variant="prominent">
          <CodeHint>{'<CView row align="center" justify="space-between" bg="backgroundElement" rounded="lg" />'}</CodeHint>
          <CView row align="center" justify="space-between" px={16} py={12} bg="backgroundElement" rounded="lg" mb={Spacing.sm}>
            <CText type="small">row + justify space-between</CText>
            <CBadge label="NEW" variant="primary" />
          </CView>

          <SectionLabel label="BORDER RADIUS" />
          <Row>
            {(["xs", "sm", "md", "lg", "xl"] as const).map((r) => (
              <CView key={r} w={40} h={40} bg="primarySubtle" rounded={r} align="center" justify="center">
                <CText size={9} weight="bold" color="primary">{r}</CText>
              </CView>
            ))}
          </Row>

          <SectionLabel label="SHADOWS" />
          <Row>
            {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((s) => (
              <CView key={s} flex={1} h={40} bg="background" rounded="md" shadow={s} align="center" justify="center">
                <CText size={9} color="textSecondary">{s}</CText>
              </CView>
            ))}
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 3. BUTTONS                                                          */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CButton · Buttons" subtitle="variant= · size= · loading · disabled" variant="prominent">
          <CodeHint>{'<CButton label="Save" variant="primary" size="md" />'}</CodeHint>
          <SectionLabel label="VARIANTS" />
          <Row>
            <CButton label="Primary" variant="primary" />
            <CButton label="Secondary" variant="secondary" />
            <CButton label="Ghost" variant="ghost" />
            <CButton label="Danger" variant="danger" />
          </Row>
          <SectionLabel label="SIZES" />
          <Row align="center">
            <CButton label="Small" size="sm" />
            <CButton label="Medium" size="md" />
            <CButton label="Large" size="lg" />
          </Row>
          <SectionLabel label="STATES" />
          <Row>
            <CButton label="Loading…" loading />
            <CButton label="Disabled" disabled />
          </Row>
          <SectionLabel label="TOGGLE" />
          <Row>
            <CButton label={toggle ? "ON" : "OFF"} variant={toggle ? "primary" : "secondary"} onPress={() => setToggle((v) => !v)} />
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 4. BADGES                                                           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CBadge · Badges" subtitle="variant= · dot=" variant="prominent">
          <CodeHint>{'<CBadge label="Active" variant="success" />'}</CodeHint>
          <Row>
            <CBadge label="default" />
            <CBadge label="primary" variant="primary" />
            <CBadge label="success" variant="success" />
            <CBadge label="warning" variant="warning" />
            <CBadge label="error" variant="error" />
            <CBadge label="outline" variant="outline" />
          </Row>
          <Row>
            <CBadge label="dot" dot />
            <CBadge label="dot primary" variant="primary" dot />
            <CBadge label="dot success" variant="success" dot />
            <CBadge label="dot error" variant="error" dot />
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 5. CARDS                                                            */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CCard · Cards" subtitle="shadow= · onPress · padding=" variant="prominent">
          <CodeHint>{'<CCard shadow="md" onPress={() => {}}><CText>…</CText></CCard>'}</CodeHint>
          <CCard shadow="sm" mb={Spacing.sm}>
            <CText type="label" mb={4}>Shadow sm (default)</CText>
            <CText type="caption" color="textSecondary">Static card surface.</CText>
          </CCard>
          <CCard shadow="lg" mb={Spacing.sm} onPress={() => {}}>
            <CView row align="center" justify="space-between">
              <CView>
                <CText type="label" mb={4}>Shadow lg · Pressable</CText>
                <CText type="caption" color="textSecondary">Tap me.</CText>
              </CView>
              <CBadge label="NEW" variant="primary" />
            </CView>
          </CCard>
          <CCard shadow="xl" bg="primarySubtle">
            <CText type="label" color="primary" mb={4}>Custom bg + xl shadow</CText>
            <CText type="caption" color="primary">bg= accepts any ThemeColor key.</CText>
          </CCard>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 6. INPUTS                                                           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CInput · Inputs" subtitle="label · hint · error · left/rightIcon" variant="prominent">
          <CodeHint>{'<CInput label="Email" hint="e.g. name@domain.com" />'}</CodeHint>
          <CInput label="Label only" placeholder="placeholder text…" value={inputVal} onChangeText={setInputVal} style={styles.inputGap} />
          <CInput label="With hint" hint="Type anything you want" placeholder="start typing…" style={styles.inputGap} />
          <CInput label="Error state" error="This field is required" placeholder="required…" style={styles.inputGap} />
          <CInput placeholder="No label" style={styles.inputGap} />
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 7. AVATARS                                                          */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CAvatar · Avatars" subtitle="size= · source · initials" variant="prominent">
          <CodeHint>{'<CAvatar size="lg" initials="AB" />'}</CodeHint>
          <Row align="center">
            {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
              <CAvatar key={s} size={s} initials={s.toUpperCase()} />
            ))}
          </Row>
          <Row align="center">
            <CAvatar size="xl" source={{ uri: "https://i.pravatar.cc/150?img=1" }} />
            <CAvatar size="xl" source={{ uri: "https://i.pravatar.cc/150?img=2" }} />
            <CAvatar size="xl" source={{ uri: "https://i.pravatar.cc/150?img=3" }} />
            <CAvatar size="xl" initials="MJ" />
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 8. CHIPS                                                            */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CChip · Chips" subtitle="selected · onPress · onClose" variant="prominent">
          <CodeHint>{'<CChip label="Expo" selected onPress={() => {}} />'}</CodeHint>
          <SectionLabel label="SELECT ONE" />
          <Row>
            {(["Design", "React Native", "Expo"] as const).map((t) => (
              <CChip key={t} label={t} selected={selectedChip === t} onPress={() => setSelectedChip(t)} />
            ))}
          </Row>
          <SectionLabel label="DISMISSIBLE" />
          <Row>
            {chips.map((c) => (
              <CChip key={c} label={c} onClose={() => setChips((p) => p.filter((x) => x !== c))} />
            ))}
            {chips.length === 0 && (
              <CButton label="Reset chips" variant="ghost" size="sm" onPress={() => setChips(["Design", "React Native", "Expo"])} />
            )}
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 9. ROWS                                                             */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CRow · List Rows" subtitle="leftIcon · subtitle · trailing · showChevron" variant="prominent">
          <CodeHint>{'<CRow title="Notifications" subtitle="3 unread" showChevron />'}</CodeHint>
          <CCard padding={0} shadow="xs">
            <CRow title="Account" subtitle="john@example.com" leftIcon={<CText size={16}>👤</CText>} showChevron onPress={() => {}} />
            <CRow title="Notifications" subtitle="3 unread" leftIcon={<CText size={16}>🔔</CText>} trailing={<CBadge label="3" variant="error" />} showChevron onPress={() => {}} />
            <CRow title="Appearance" leftIcon={<CText size={16}>🎨</CText>} trailing={<CBadge label="Light" />} showChevron onPress={() => {}} />
            <CRow title="Disabled row" subtitle="cannot tap" leftIcon={<CText size={16}>🔒</CText>} disabled divider={false} />
          </CCard>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 10. DIVIDERS                                                        */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CDivider · Dividers" subtitle="orientation= · thickness= · color=" variant="prominent">
          <CodeHint>{'<CDivider /> · <CDivider orientation="vertical" />'}</CodeHint>
          <CDivider style={{ marginBottom: Spacing.md }} />
          <CView row align="center" gap={Spacing.md} h={48} mb={Spacing.md}>
            <CText type="small">Left</CText>
            <CDivider orientation="vertical" />
            <CText type="small">Middle</CText>
            <CDivider orientation="vertical" thickness={2} color={colors.primary} />
            <CText type="small">Right</CText>
          </CView>
          <CDivider thickness={2} color={colors.primary} style={{ marginBottom: Spacing.sm }} />
          <CDivider thickness={1} />
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 11. COLLAPSIBLE                                                     */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CCollapsible · Accordion" subtitle="Animated expand / collapse" variant="prominent">
          <CodeHint>{'<CCollapsible title="What is CText?">{children}</CCollapsible>'}</CodeHint>
          <CView gap={Spacing.sm}>
            <CCollapsible title="What is CText?">
              <CText type="small" color="textSecondary">
                CText is a themed Text wrapper with named type= variants plus shorthand props for size, weight, color, italic, underline, lineH and tracking.
              </CText>
            </CCollapsible>
            <CCollapsible title="CView layout shortcuts">
              <CText type="small" color="textSecondary">
                CView exposes shorthand props for padding, margin, flex, sizing, appearance (bg, rounded, shadow, border) and position. All ThemeColor keys resolve automatically.
              </CText>
            </CCollapsible>
            <CCollapsible title="How does theming work?">
              <CText type="small" color="textSecondary">
                useTheme() reads scheme from ThemePreferenceContext — all consumers update in the same React render pass, eliminating staggered delays.
              </CText>
            </CCollapsible>
          </CView>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 12. CHECKBOX                                                        */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CCheckbox · Checkbox" subtitle="checked · indeterminate · size · disabled" variant="prominent">
          <CodeHint>{'<CCheckbox checked={val} onChange={setVal} label="Accept terms" />'}</CodeHint>
          <SectionLabel label="INTERACTIVE" />
          <CView gap={Spacing.md} mb={Spacing.md}>
            <CCheckbox checked={checked} onChange={setChecked} label={checked ? "Checked ✓" : "Unchecked — tap to toggle"} />
            <CCheckbox checked indeterminate onChange={() => {}} label="Indeterminate state" />
            <CCheckbox checked onChange={() => {}} disabled label="Disabled (checked)" />
            <CCheckbox checked={false} onChange={() => {}} disabled label="Disabled (unchecked)" />
          </CView>
          <SectionLabel label="SIZES" />
          <CView gap={Spacing.md}>
            {(["sm", "md", "lg"] as const).map((s) => (
              <CCheckbox key={s} checked={checked} onChange={setChecked} label={`size="${s}"`} size={s} />
            ))}
          </CView>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 13. SWITCH                                                          */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CSwitch · Toggle Switch" subtitle="value · onValueChange · label · disabled" variant="prominent">
          <CodeHint>{'<CSwitch value={on} onValueChange={setOn} label="Enable notifications" />'}</CodeHint>
          <CView gap={Spacing.md}>
            <CSwitch value={switchOn} onValueChange={setSwitchOn} label={switchOn ? "Enabled" : "Disabled"} />
            <CSwitch value={switchLabel} onValueChange={setSwitchLabel} label="With full-width label" />
            <CSwitch value={true} onValueChange={() => {}} disabled label="Disabled (on)" />
            <CSwitch value={false} onValueChange={() => {}} disabled label="Disabled (off)" />
          </CView>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 14. RADIO                                                           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CRadio · Radio Button" subtitle="selected · onPress · size · disabled" variant="prominent">
          <CodeHint>{'<CRadio selected={val === "a"} onPress={() => setVal("a")} label="Option A" />'}</CodeHint>
          <SectionLabel label="RADIO GROUP" />
          <CView gap={Spacing.md} mb={Spacing.md}>
            {(["a", "b", "c"] as const).map((v) => (
              <CRadio key={v} selected={radioVal === v} onPress={() => setRadioVal(v)} label={`Option ${v.toUpperCase()}`} />
            ))}
            <CRadio selected={false} onPress={() => {}} disabled label="Disabled option" />
          </CView>
          <SectionLabel label="SIZES" />
          <CView gap={Spacing.md}>
            {(["sm", "md", "lg"] as const).map((s) => (
              <CRadio key={s} selected={radioVal === "a"} onPress={() => setRadioVal("a")} label={`size="${s}"`} size={s} />
            ))}
          </CView>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 15. SKELETON                                                        */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CSkeleton · Loading Placeholder" subtitle="variant= · lines · width · height" variant="prominent">
          <CodeHint>{'<CSkeleton variant="text" lines={3} />'}</CodeHint>
          <SectionLabel label='BOX (variant="box")' />
          <CSkeleton height={80} rounded="lg" style={{ marginBottom: Spacing.md }} />
          <SectionLabel label='TEXT — 3 lines (variant="text")' />
          <CSkeleton variant="text" lines={3} height={14} style={{ marginBottom: Spacing.md }} />
          <SectionLabel label='CIRCLE (variant="circle")' />
          <Row>
            {[24, 40, 56, 72].map((size) => (
              <CSkeleton key={size} variant="circle" width={size} height={size} />
            ))}
          </Row>
          <SectionLabel label="CARD MOCK" />
          <CCard shadow="sm">
            <CView row align="center" gap={Spacing.sm} mb={Spacing.md}>
              <CSkeleton variant="circle" width={40} height={40} />
              <CView flex={1} gap={6}>
                <CSkeleton variant="text" lines={1} height={14} width="50%" />
                <CSkeleton variant="text" lines={1} height={12} width="30%" />
              </CView>
            </CView>
            <CSkeleton variant="text" lines={3} height={12} />
          </CCard>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 16. IMAGE                                                           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CImage · Image" subtitle="source · fit · rounded · placeholder · transition" variant="prominent">
          <CodeHint>{'<CImage source={{ uri }} width={120} height={120} rounded="xl" fit="cover" />'}</CodeHint>
          <SectionLabel label="ROUNDED VARIANTS" />
          <Row>
            {(["sm", "lg", "xl", "full"] as const).map((r) => (
              <CImage key={r} source={{ uri: `https://picsum.photos/seed/${r}img/120/120` }} width={70} height={70} rounded={r} fit="cover" />
            ))}
          </Row>
          <SectionLabel label="FIT MODES" />
          <Row>
            {(["cover", "contain", "fill"] as const).map((f) => (
              <CView key={f} align="center" gap={4}>
                <CImage source={{ uri: "https://picsum.photos/seed/fitmode/200/300" }} width={90} height={90} rounded="md" fit={f} style={{ backgroundColor: colors.backgroundSelected }} />
                <CText size={10} color="textSecondary">{f}</CText>
              </CView>
            ))}
          </Row>
          <SectionLabel label="FULL WIDTH BANNER" />
          <CImage source={{ uri: "https://picsum.photos/seed/banner42/800/300" }} width="100%" height={160} rounded="xl" fit="cover" transition={400} />
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 17. BOTTOM MODAL                                                    */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="CBottomModal · Bottom Sheet" subtitle="title · subtitle · actions · disableClose · columnActions" variant="prominent">
          <CodeHint>{"const ref = useRef<CBottomModalHandle>(null)\nref.current?.present()"}</CodeHint>
          <CView gap={Spacing.sm}>
            <CButton label="Basic modal (no actions)" variant="secondary" onPress={() => basicModalRef.current?.present()} />
            <CButton label="Modal with row actions" variant="primary" onPress={() => actionsModalRef.current?.present()} />
            <CButton label="Modal with column actions" variant="ghost" onPress={() => columnModalRef.current?.present()} />
          </CView>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 18. COLOUR TOKENS                                                   */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection title="Colour Tokens" subtitle="All ThemeColor keys rendered in the active scheme" variant="prominent">
          <CodeHint>{'bg="primary" · color="textSecondary" · borderColor="border"'}</CodeHint>
          {(
            [
              ["background", "text"],
              ["backgroundElement", "text"],
              ["backgroundSelected", "text"],
              ["primarySubtle", "primary"],
              ["primary", "textInverse"],
              ["error", "textInverse"],
              ["success", "textInverse"],
              ["warning", "text"],
            ] as Array<[string, string]>
          ).map(([bg, fg]) => (
            <CView key={bg} row align="center" justify="space-between" bg={bg} px={Spacing.md} py={10} mb={4} rounded="md">
              <CText size={FontSize.sm} weight="medium" color={fg}>{bg}</CText>
              <CText size={FontSize.xs} color={fg} style={{ opacity: 0.6 }}>bg="{bg}"</CText>
            </CView>
          ))}
        </CSection>
      </CView>

      {/* ── CBottomModal instances (outside scroll, z-stacked by the portal) ── */}
      <CBottomModal ref={basicModalRef} title="Basic Modal" subtitle="No action buttons — swipe or tap backdrop to close">
        <CView px={Spacing.lg} py={Spacing.sm}>
          <CText type="default" color="textSecondary">
            This is a basic bottom modal. Drag down or tap the backdrop to dismiss.
          </CText>
        </CView>
      </CBottomModal>

      <CBottomModal
        ref={actionsModalRef}
        title="Confirm Action"
        subtitle="This operation cannot be undone."
        actions={[
          { text: "Cancel", style: "cancel" },
          { text: "Delete", buttonProps: { variant: "danger" }, onPress: () => console.log("Deleted") },
        ]}
      >
        <CView px={Spacing.lg} py={Spacing.sm}>
          <CText type="default" color="textSecondary">
            Are you sure you want to delete this item? All associated data will be permanently removed.
          </CText>
        </CView>
      </CBottomModal>

      <CBottomModal
        ref={columnModalRef}
        title="Share"
        subtitle="Choose how you'd like to share."
        columnActions
        actions={[
          { text: "Copy link", style: "cancel", disableDismiss: true, onPress: () => console.log("Copied") },
          { text: "Share via…", onPress: () => console.log("Share") },
          { text: "Cancel", style: "cancel" },
        ]}
      >
        <CView px={Spacing.lg} py={Spacing.sm}>
          <CText type="default" color="textSecondary">
            Pick an option below to share this content with others.
          </CText>
        </CView>
      </CBottomModal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
  },
  container: {
    maxWidth: MaxContentWidth,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: Spacing.lg,
  },
  inputGap: {
    marginBottom: Spacing.md,
  },
});
      contentContainerStyle={[
        styles.scroll,
        {
          paddingBottom: insets.bottom + BottomTabInset + Spacing.xl,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <CView style={styles.container}>
        {/* ── Page header ─────────────────────────────────────────────────── */}
        <CView mb={Spacing["2xl"]}>
          <CText type="title" mb={Spacing.sm}>
            UI Kit
          </CText>
          <CText type="default" color="textSecondary">
            Live reference for every core component. All props are theme-aware
            and auto-refresh when you switch light / dark mode.
          </CText>
        </CView>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 1. TYPOGRAPHY                                                      */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CText · Typography"
          subtitle="type= selects a named variant"
          variant="prominent"
        >
          <CodeHint>{'<CText type="title">Hello</CText>'}</CodeHint>

          <CText type="title" mb={4}>
            Title — h1 bold (40px)
          </CText>
          <CText type="subtitle" mb={4}>
            Subtitle — h2 semibold (32px)
          </CText>
          <CText type="default" mb={4}>
            Default — body 18 medium
          </CText>
          <CText type="small" mb={4}>
            Small — body 14
          </CText>
          <CText type="smallBold" mb={4}>
            SmallBold — body 14 bold
          </CText>
          <CText type="caption" mb={4}>
            Caption — xs 12 wide spacing
          </CText>
          <CText type="label" mb={4}>
            Label — sm 14 semibold wide
          </CText>
          <CText type="link" mb={4}>
            link variant
          </CText>
          <CText type="linkPrimary" mb={4}>
            linkPrimary variant
          </CText>
          <CText type="code" mb={16}>
            code · mono 14
          </CText>

          <CodeHint>
            {'<CText size={FontSize.xl} weight="bold" color="primary" />'}
          </CodeHint>

          <Row>
            <CText size={FontSize["2xl"]} weight="bold" color="primary">
              2XL Bold Primary — 26px
            </CText>
          </Row>
          <Row>
            <CText
              size={FontSize.lg}
              weight="semibold"
              italic
              color="textSecondary"
            >
              LG Semibold Italic — 20px
            </CText>
          </Row>
          <Row>
            <CText size={FontSize.sm} underline tracking={LetterSpacing.wider}>
              SM underline — 14px
            </CText>
          </Row>
          <Row>
            <CText
              size={FontSize.base}
              lineH={Math.round(FontSize.base * 1.625)}
              textAlign="center"
              w={260}
              color="textSecondary"
            >
              Centered, relaxed line-height paragraph text that wraps across
              lines nicely.
            </CText>
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 2. LAYOUT (CView shorthand)                                        */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CView · Layout"
          subtitle="Shorthand props for padding, flex, bg, rounded, shadow"
          variant="prominent"
        >
          <CodeHint>
            {
              '<CView row align="center" justify="space-between" px={16} bg="backgroundElement" rounded="lg" />'
            }
          </CodeHint>

          <CView
            row
            align="center"
            justify="space-between"
            px={16}
            py={12}
            bg="backgroundElement"
            rounded="lg"
            mb={Spacing.sm}
          >
            <CText type="small">row + justify space-between</CText>
            <CBadge label="NEW" variant="primary" />
          </CView>

          <CView row gap={8} mb={Spacing.sm}>
            {(["xs", "sm", "md", "lg", "xl"] as const).map((r) => (
              <CView
                key={r}
                w={40}
                h={40}
                bg="primarySubtle"
                rounded={r}
                align="center"
                justify="center"
              >
                <CText size={9} weight="bold" color="primary">
                  {r}
                </CText>
              </CView>
            ))}
          </CView>

          <CView row gap={8} mb={Spacing.sm}>
            {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((s) => (
              <CView
                key={s}
                flex={1}
                h={40}
                bg="background"
                rounded="md"
                shadow={s}
                align="center"
                justify="center"
              >
                <CText size={9} color="textSecondary">
                  {s}
                </CText>
              </CView>
            ))}
          </CView>
        </CSection>
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CButton · Buttons"
          subtitle="variant= · size= · loading · disabled"
          variant="prominent"
        >
          <CodeHint>
            {'<CButton label="Save" variant="primary" size="md" />'}
          </CodeHint>

          <CText type="caption" color="textSecondary" mb={6}>
            VARIANTS
          </CText>
          <Row>
            <CButton label="Primary" variant="primary" />
            <CButton label="Secondary" variant="secondary" />
            <CButton label="Ghost" variant="ghost" />
            <CButton label="Danger" variant="danger" />
          </Row>

          <CText type="caption" color="textSecondary" mb={6} mt={4}>
            SIZES
          </CText>
          <Row align="center">
            <CButton label="Small" size="sm" />
            <CButton label="Medium" size="md" />
            <CButton label="Large" size="lg" />
          </Row>

          <CText type="caption" color="textSecondary" mb={6} mt={4}>
            STATES
          </CText>
          <Row>
            <CButton label="Loading…" loading />
            <CButton label="Disabled" disabled />
          </Row>

          <CText type="caption" color="textSecondary" mb={6} mt={4}>
            TOGGLE
          </CText>
          <Row>
            <CButton
              label={toggle ? "ON" : "OFF"}
              variant={toggle ? "primary" : "secondary"}
              onPress={() => setToggle((v) => !v)}
            />
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 4. BADGES                                                          */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CBadge · Badges"
          subtitle="variant= · dot="
          variant="prominent"
        >
          <CodeHint>{'<CBadge label="Active" variant="success" />'}</CodeHint>

          <Row>
            <CBadge label="default" />
            <CBadge label="primary" variant="primary" />
            <CBadge label="success" variant="success" />
            <CBadge label="warning" variant="warning" />
            <CBadge label="error" variant="error" />
            <CBadge label="outline" variant="outline" />
          </Row>
          <Row>
            <CBadge label="dot" dot />
            <CBadge label="dot primary" variant="primary" dot />
            <CBadge label="dot success" variant="success" dot />
            <CBadge label="dot error" variant="error" dot />
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 5. CARDS                                                           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CCard · Cards"
          subtitle="shadow= · onPress · padding="
          variant="prominent"
        >
          <CodeHint>
            {'<CCard shadow="md" onPress={() => {}}><CText>…</CText></CCard>'}
          </CodeHint>

          <CCard shadow="sm" mb={Spacing.sm}>
            <CText type="label" mb={4}>
              Shadow sm (default)
            </CText>
            <CText type="caption" color="textSecondary">
              Static card surface with small shadow.
            </CText>
          </CCard>

          <CCard shadow="lg" mb={Spacing.sm} onPress={() => {}}>
            <CView row align="center" justify="space-between">
              <CView>
                <CText type="label" mb={4}>
                  Shadow lg · Pressable
                </CText>
                <CText type="caption" color="textSecondary">
                  Tap me — card is pressable.
                </CText>
              </CView>
              <CBadge label="NEW" variant="primary" />
            </CView>
          </CCard>

          <CCard shadow="xl" bg="primarySubtle">
            <CText type="label" color="primary" mb={4}>
              Custom bg + xl shadow
            </CText>
            <CText type="caption" color="primary">
              bg= accepts any ThemeColor key.
            </CText>
          </CCard>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 6. INPUTS                                                          */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CInput · Inputs"
          subtitle="label · hint · error · left/rightIcon"
          variant="prominent"
        >
          <CodeHint>
            {'<CInput label="Email" hint="e.g. name@domain.com" />'}
          </CodeHint>

          <CInput
            label="Label only"
            placeholder="placeholder text…"
            value={inputVal}
            onChangeText={setInputVal}
            style={styles.inputGap}
          />
          <CInput
            label="With hint"
            hint="Type anything you want"
            placeholder="start typing…"
            style={styles.inputGap}
          />
          <CInput
            label="Error state"
            error="This field is required"
            placeholder="required…"
            style={styles.inputGap}
          />
          <CInput placeholder="No label" style={styles.inputGap} />
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 7. AVATARS                                                         */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CAvatar · Avatars"
          subtitle="size= · source · initials"
          variant="prominent"
        >
          <CodeHint>{'<CAvatar size="lg" initials="AB" />'}</CodeHint>

          <Row align="center">
            {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
              <CAvatar key={s} size={s} initials={s.toUpperCase()} />
            ))}
          </Row>
          <Row align="center">
            <CAvatar
              size="xl"
              source={{ uri: "https://i.pravatar.cc/150?img=1" }}
            />
            <CAvatar
              size="xl"
              source={{ uri: "https://i.pravatar.cc/150?img=2" }}
            />
            <CAvatar
              size="xl"
              source={{ uri: "https://i.pravatar.cc/150?img=3" }}
            />
            <CAvatar size="xl" initials="MJ" />
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 8. CHIPS                                                           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CChip · Chips"
          subtitle="selected · onPress · onClose"
          variant="prominent"
        >
          <CodeHint>
            {'<CChip label="Expo" selected onPress={() => {}} />'}
          </CodeHint>

          <CText type="caption" color="textSecondary" mb={6}>
            SELECT ONE
          </CText>
          <Row>
            {(["Design", "React Native", "Expo"] as const).map((t) => (
              <CChip
                key={t}
                label={t}
                selected={selectedChip === t}
                onPress={() => setSelectedChip(t)}
              />
            ))}
          </Row>

          <CText type="caption" color="textSecondary" mb={6} mt={4}>
            DISMISSIBLE
          </CText>
          <Row>
            {chips.map((c) => (
              <CChip
                key={c}
                label={c}
                onClose={() => setChips((prev) => prev.filter((x) => x !== c))}
              />
            ))}
            {chips.length === 0 && (
              <CButton
                label="Reset chips"
                variant="ghost"
                size="sm"
                onPress={() => setChips(["Design", "React Native", "Expo"])}
              />
            )}
          </Row>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 9. ROWS                                                            */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CRow · List Rows"
          subtitle="leftIcon · subtitle · trailing · showChevron"
          variant="prominent"
        >
          <CodeHint>
            {'<CRow title="Notifications" subtitle="3 unread" showChevron />'}
          </CodeHint>

          <CCard padding={0} shadow="xs">
            <CRow
              title="Account"
              subtitle="john@example.com"
              leftIcon={<CText size={16}>👤</CText>}
              showChevron
              onPress={() => {}}
            />
            <CRow
              title="Notifications"
              subtitle="3 unread"
              leftIcon={<CText size={16}>🔔</CText>}
              trailing={<CBadge label="3" variant="error" />}
              showChevron
              onPress={() => {}}
            />
            <CRow
              title="Appearance"
              leftIcon={<CText size={16}>🎨</CText>}
              trailing={<CBadge label="Light" variant="default" />}
              showChevron
              onPress={() => {}}
            />
            <CRow
              title="Disabled row"
              subtitle="cannot tap"
              leftIcon={<CText size={16}>🔒</CText>}
              disabled
              divider={false}
            />
          </CCard>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 10. DIVIDERS                                                       */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CDivider · Dividers"
          subtitle="orientation= · thickness= · color="
          variant="prominent"
        >
          <CodeHint>
            {'<CDivider /> · <CDivider orientation="vertical" />'}
          </CodeHint>

          <CDivider style={{ marginBottom: Spacing.md }} />

          <CView row align="center" gap={Spacing.md} h={48} mb={Spacing.md}>
            <CText type="small">Left</CText>
            <CDivider orientation="vertical" />
            <CText type="small">Middle</CText>
            <CDivider
              orientation="vertical"
              thickness={2}
              color={colors.primary}
            />
            <CText type="small">Right</CText>
          </CView>

          <CDivider
            thickness={2}
            color={colors.primary}
            style={{ marginBottom: Spacing.sm }}
          />
          <CDivider thickness={1} />
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 11. COLLAPSIBLE                                                    */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="CCollapsible · Accordion"
          subtitle="Animated expand / collapse"
          variant="prominent"
        >
          <CodeHint>
            {'<CCollapsible title="What is CText?">{children}</CCollapsible>'}
          </CodeHint>

          <CView gap={Spacing.sm}>
            <CCollapsible title="What is CText?">
              <CText type="small" color="textSecondary">
                CText is a themed Text wrapper. It auto-applies your active
                colour scheme and supports named type= variants (title,
                subtitle, caption, code, label…) plus shorthand props for size,
                weight, color, italic, underline, lineH and tracking.
              </CText>
            </CCollapsible>

            <CCollapsible title="CView layout shortcuts">
              <CText type="small" color="textSecondary">
                CView exposes shorthand props for padding (p, px, py…), margin
                (m, mx, my…), flex (row, col, align, justify, gap), sizing (w,
                h), appearance (bg, rounded, shadow, border) and position. All
                ThemeColor keys resolve automatically to the current scheme.
              </CText>
            </CCollapsible>

            <CCollapsible title="How does theming work?">
              <CText type="small" color="textSecondary">
                Every component calls useTheme() internally. buildTheme(scheme)
                returns a single object with colours, typography, spacing,
                borderRadius and shadow tokens. Switch scheme via
                ThemePreferenceProvider and every component re-renders
                instantly.
              </CText>
            </CCollapsible>
          </CView>
        </CSection>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* 12. COLOUR TOKENS                                                  */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <CSection
          title="Colour Tokens"
          subtitle="All ThemeColor keys rendered in the active scheme"
          variant="prominent"
        >
          <CodeHint>
            {'bg="primary" · color="textSecondary" · borderColor="border"'}
          </CodeHint>

          {(
            [
              ["background", "text"],
              ["backgroundElement", "text"],
              ["backgroundSelected", "text"],
              ["primarySubtle", "primary"],
              ["primary", "textInverse"],
            ] as Array<[string, string]>
          ).map(([bg, fg]) => (
            <CView
              key={bg}
              row
              align="center"
              justify="space-between"
              bg={bg}
              px={Spacing.md}
              py={10}
              mb={4}
              rounded="md"
            >
              <CText size={FontSize.sm} weight="medium" color={fg}>
                {bg}
              </CText>
              <CText size={FontSize.xs} color={fg} style={{ opacity: 0.6 }}>
                bg="{bg}"
              </CText>
            </CView>
          ))}
        </CSection>
      </CView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
  },
  container: {
    maxWidth: MaxContentWidth,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: Spacing.lg,
  },
  inputGap: {
    marginBottom: Spacing.md,
  },
});
