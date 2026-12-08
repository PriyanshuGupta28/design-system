import { Combobox as BaseCombobox } from "@base-ui/react/combobox";

/**
 * Locale-aware matchers (`contains`, `startsWith`, `endsWith`) for a custom
 * `filter` on `Combobox`. Re-exported from Base UI so app code needn't import it.
 */
export const useComboboxFilter = BaseCombobox.useFilter;
