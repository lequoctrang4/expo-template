/**
 * Core UI Component Library
 * Import everything from '@/components/core'
 */

export { CText } from "./c-text";
export type { CTextProps, CTextType } from "./c-text";

export { CView } from "./c-view";
export type { CViewProps, SafeEdge } from "./c-view";

export { CButton } from "./c-button";
export type { CButtonProps, CButtonSize, CButtonVariant } from "./c-button";

export { CBadge } from "./c-badge";
export type { CBadgeProps, CBadgeVariant } from "./c-badge";

export { CCard } from "./c-card";
export type { CCardProps } from "./c-card";

export { CDivider } from "./c-divider";
export type { CDividerProps } from "./c-divider";

export { CInput } from "./c-input";
export type { CInputProps } from "./c-input";

export { CAvatar } from "./c-avatar";
export type { CAvatarProps, CAvatarSize } from "./c-avatar";

export { CChip } from "./c-chip";
export type { CChipProps } from "./c-chip";

export { CRow } from "./c-row";
export type { CRowProps } from "./c-row";

export { CCollapsible } from "./c-collapsible";
export type { CCollapsibleProps } from "./c-collapsible";

export { CScrollView } from "./c-scroll-view";
export type { CScrollViewProps } from "./c-scroll-view";

export { CFlatList } from "./c-flat-list";
export type { CFlatListProps } from "./c-flat-list";

export { CSection } from "./c-section";
export type { CSectionProps, CSectionVariant } from "./c-section";

export { CKeyboardStickyView } from "./c-keyboard-sticky-view";

export { CCheckbox } from "./c-checkbox";
export type { CCheckboxProps, CCheckboxSize } from "./c-checkbox";

export { CSwitch } from "./c-switch";
export type { CSwitchProps } from "./c-switch";

export { CRadio } from "./c-radio";
export type { CRadioProps, CRadioSize } from "./c-radio";

export { CSkeleton } from "./c-skeleton";
export type { CSkeletonProps, CSkeletonVariant } from "./c-skeleton";

export { CImage } from "./c-image";
export type { CImageProps } from "./c-image";

export { CBottomModal } from "./c-bottom-modal";
export type { CBottomModalAction, CBottomModalProps } from "./c-bottom-modal";

export { CToast, cToastRef } from "./c-toast";
export type { CToastHandle, CToastParams } from "./c-toast";

// Style-prop type helpers (useful when building custom wrappers)
export type {
  BoxShorthandProps,
  FlexAlign,
  FlexJustify,
  TextShorthandProps,
} from "./style-props";
