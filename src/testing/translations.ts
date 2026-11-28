import { EnvironmentProviders, Provider } from '@angular/core';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { StaticTranslationLoader } from '../app/i18n/static-loader';

/**
 * Test providers with the REAL bundled dictionaries (same loader as
 * app.config.ts), so specs assert on the text users actually see and no
 * hand-written TranslateService stub can drift from the library API.
 */
export function provideTestTranslations(): (Provider | EnvironmentProviders)[] {
  return [
    provideTranslateService({
      loader: provideTranslateLoader(() => new StaticTranslationLoader()),
    }),
  ];
}
