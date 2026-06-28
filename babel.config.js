module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [], // Totalmente vacío para que no busque Reanimated
  };
};