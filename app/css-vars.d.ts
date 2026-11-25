import 'csstype';

declare module 'csstype' {
  // The ported markup sets CSS custom properties inline, e.g. style={{'--sw': '#F4F2EE'}}
  interface Properties {
    [key: `--${string}`]: string | number | undefined;
  }
}
