const UrlShorten = (() => {
  let index = 1;
  return (url: string): string => {
    index += 1;
    return `${index}`;
  };
})();

export default UrlShorten;

//to lazy to implement like a logical parser to make a nice clean string