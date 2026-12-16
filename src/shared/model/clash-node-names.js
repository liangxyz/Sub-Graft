function affix(value) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  const text = String(value).replace(/[\r\n]/g, "");
  return text.trim() ? text : "";
}

export function clashNodeNameMode(options) {
  const mode = options?.nodeNameMode;
  if (mode === "all" || mode === "duplicates" || mode === "off") return mode;
  return affix(options?.overridePrefix) || affix(options?.overrideSuffix) ? "all" : "off";
}

export function clashNodeNameAffixes(options, subscriptionName, subscriptionId, autoPrefix = true) {
  const source = affix(subscriptionName).trim() || affix(subscriptionId).trim();
  const manual = affix(options?.overridePrefix);
  const suffix = affix(options?.overrideSuffix);
  const automatic = autoPrefix && options?.nodeNamePrefixSource !== "none" && source;
  return {
    prefix: manual || (automatic ? "[" + source + "]" : ""),
    suffix,
  };
}

export function clashRemoteAffixes(options, name, id, autoSubscriptionPrefix) {
  // Standalone upstream presets carry only the per-provider mode. Projects set the switch explicitly.
  if (autoSubscriptionPrefix === undefined && clashNodeNameMode(options) !== "all") return {};
  const autoPrefix = autoSubscriptionPrefix ?? (options?.nodeNameMode === "all");
  return clashNodeNameAffixes(options, name, id, autoPrefix);
}
