import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";

/**
 * Locale-aware matchers (`contains`, `startsWith`, `endsWith`) for a custom
 * `filter` on `Autocomplete`. Re-exported from Base UI so app code needn't import it.
 */
export const useAutocompleteFilter = BaseAutocomplete.useFilter;
