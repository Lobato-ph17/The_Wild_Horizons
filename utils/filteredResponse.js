export const filteredResponse = (data, locationType, locationName) => {
  return data.filter((d) => {
    return (
      d[locationType].toLocaleLowerCase() === locationName.toLocaleLowerCase()
    );
  });
};
