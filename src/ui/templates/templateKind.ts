export const TEMPLATE_KINDS = ['design', 'classic'] as const
export type TemplateKind = (typeof TEMPLATE_KINDS)[number]
