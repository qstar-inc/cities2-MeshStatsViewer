import { selectedInfo } from "cs2/bindings";
import { ModRegistrar } from "cs2/modding";

import { EditorSelectedPanel } from "mods/EditorSelectedPanel";
import { SIPSystem, SIPSystem_NAME } from "mods/SIPSection";

import { EditorWorkspaceAppend } from "shared/EditorWorkspaceAppend";
import { allTabs } from "shared/vanilla-modules/game-ui/game/components/selected-info-panel/selected-info-panel-tabs";

const register: ModRegistrar = moduleRegistry => {
  moduleRegistry.extend(
    "game-ui/game/components/selected-info-panel/selected-info-sections/selected-info-sections.tsx",
    "selectedInfoSectionComponents",
    SIPSystem,
  );

  moduleRegistry.extend(
    allTabs,
    "getSectionTab",
    ((orig: any) => (type: string) =>
      type === SIPSystem_NAME
        ? selectedInfo.SelectedInfoPanelTab.Customize
        : orig(type)) as any,
  );

  moduleRegistry.extend(
    "game-ui/editor/components/editor-workspace.tsx",
    "EditorWorkspace",
    EditorWorkspaceAppend(EditorSelectedPanel),
  );
};

export default register;
