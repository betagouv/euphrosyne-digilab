export interface IPageParam {
  // Raw route segment: any path reaching `[lang]` (e.g. `/robots.txt`) lands
  // here, so pages must check it with `isLang` before using it.
  lang: string;
}
