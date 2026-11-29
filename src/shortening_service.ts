const UrlShorten = (() => {
  let index = 1;
  return (url: string): string => {
    index += 1;
    return `${index}`;
  };
})();

export default UrlShorten;
