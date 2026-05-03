import {BaseSystem} from "../BaseSystem.mjs";
import {settings} from "../../settings.mjs";

export class BlackFlag extends BaseSystem {
  static system = 'black-flag';

  get sheetRenderHooks() {
    const {render, rendered, onChange} = super.sheetRenderHooks;

    return {render, rendered, onChange};
  }

  registerSettings(settingsData) {
    settingsData.charsheet.config = false;
    settingsData.click.config = false;

    settingsData.defaultmacro.name = "itemacro.black-flag.defaultmacro.title";
    settingsData.defaultmacro.hint = "itemacro.black-flag.defaultmacro.hint";
  }

  registerSheetListeners() {
  }

  registerOther() {
  }

  registerHooks() {
      Hooks.on("blackFlag.preActivityConsumption", this.preActivityConsumption);
  }

  preActivityConsumption(activity, usageConfig, dialogConfig, messageConfig) {
    const item = activity.item;

    if (usageConfig.skipItemMacro === true)
      return true;

    if (!item.hasMacro())
      return true;

    if (!settings.value("defaultmacro"))
      return true;

    item.executeMacro({activity, usageConfig, dialogConfig, messageConfig}).then((result) => {
      if (result === true) {
        usageConfig.skipItemMacro = true;
        usageConfig.legacy = false;
        activity.use(usageConfig, dialogConfig, messageConfig);
      }
    });

    return false;
  }
}
