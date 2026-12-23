const breakpoints = {
  mobile: "480px",
  tabletSmall: "619px",
  tablet: "768px",
  desktop: "1024px",
  largeDesktop: "1440px",
};

export const device = {
  mobile: `(max-width: ${breakpoints.mobile})`,
  tabletSmall: `(max-width: ${breakpoints.tabletSmall})`,
  tablet: `(max-width: ${breakpoints.tablet})`,
  desktop: `(min-width: ${breakpoints.desktop})`,
  largeDesktop: `(min-width: ${breakpoints.largeDesktop})`,
};

export default breakpoints;
