import { z } from "zod";
declare const ReleaseNotesSource: {
  readonly Html: 'html';
  readonly Markdown: 'markdown';
  readonly PlainText: 'plain-text';
  readonly Github: 'github';
  readonly Json: 'json';
  readonly Yaml: 'yaml';
  readonly BrowserRendering: 'browser-rendering';
};
type ReleaseNotesSource = (typeof ReleaseNotesSource)[keyof typeof ReleaseNotesSource];
declare const nestedSource: z.ZodEnum<{
  html: "html";
  markdown: "markdown";
  "plain-text": "plain-text";
}>;
type NestedReleaseNotesSource = z.infer<typeof nestedSource>;
declare const releaseNotesSchema: z.ZodOptional<z.ZodUnion<readonly [z.ZodDiscriminatedUnion<[z.ZodObject<{
  sourceUrl: z.ZodString;
  releaseNotesUrl: z.ZodOptional<z.ZodString>;
  characterLimit: z.ZodOptional<z.ZodInt>;
  cleanup: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
  source: z.ZodLiteral<"html">;
  regex: z.ZodOptional<z.ZodInstanceOf<RegExp>>;
}, z.core.$strip>, z.ZodObject<{
  sourceUrl: z.ZodString;
  releaseNotesUrl: z.ZodOptional<z.ZodString>;
  characterLimit: z.ZodOptional<z.ZodInt>;
  cleanup: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
  source: z.ZodLiteral<"markdown">;
}, z.core.$strip>, z.ZodObject<{
  sourceUrl: z.ZodString;
  releaseNotesUrl: z.ZodOptional<z.ZodString>;
  characterLimit: z.ZodOptional<z.ZodInt>;
  cleanup: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
  source: z.ZodLiteral<"plain-text">;
}, z.core.$strip>, z.ZodObject<{
  waitUntil: z.ZodOptional<z.ZodEnum<{
    domcontentloaded: "domcontentloaded";
    load: "load";
    networkidle0: "networkidle0";
    networkidle2: "networkidle2";
  }>>;
  waitForSelector: z.ZodOptional<z.ZodString>;
  sourceUrl: z.ZodString;
  releaseNotesUrl: z.ZodOptional<z.ZodString>;
  characterLimit: z.ZodOptional<z.ZodInt>;
  cleanup: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
  source: z.ZodLiteral<"browser-rendering">;
}, z.core.$strip>, z.ZodObject<{
  sourceUrl: z.ZodURL;
  releaseNotesUrl: z.ZodOptional<z.ZodString>;
  path: z.ZodString;
  nestedSource: z.ZodEnum<{
    html: "html";
    markdown: "markdown";
    "plain-text": "plain-text";
  }>;
  cleanup: z.ZodOptional<z.ZodBoolean>;
  source: z.ZodLiteral<"json">;
}, z.core.$strip>, z.ZodObject<{
  sourceUrl: z.ZodURL;
  releaseNotesUrl: z.ZodOptional<z.ZodString>;
  path: z.ZodString;
  nestedSource: z.ZodEnum<{
    html: "html";
    markdown: "markdown";
    "plain-text": "plain-text";
  }>;
  cleanup: z.ZodOptional<z.ZodBoolean>;
  source: z.ZodLiteral<"yaml">;
}, z.core.$strip>, z.ZodObject<{
  source: z.ZodLiteral<"github">;
  owner: z.ZodOptional<z.ZodString>;
  repo: z.ZodOptional<z.ZodString>;
  tag: z.ZodOptional<z.ZodString>;
  cleanup: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
}, z.core.$strip>], "source">, z.ZodObject<{
  releaseNotesUrl: z.ZodString;
}, z.core.$strict>]>>;
type ReleaseNotesInput = z.input<typeof releaseNotesSchema>;
type ReleaseNotesConfig = z.output<typeof releaseNotesSchema>;
export { releaseNotesSchema as a, ReleaseNotesSource as i, ReleaseNotesConfig as n, ReleaseNotesInput as r, NestedReleaseNotesSource as t };