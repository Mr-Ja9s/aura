'use client';

import TemplateWrapper from '../src/themes/aura/TemplateWrapper';
import mockTheme from '../mock/theme';

export default function PreviewPage() {
  return <TemplateWrapper page="home" theme={mockTheme} />;
}
