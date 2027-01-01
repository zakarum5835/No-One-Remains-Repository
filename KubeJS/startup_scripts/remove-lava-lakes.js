WorldgenEvents.remove(event => {
  event.removeFeatureById('lakes', [
    'minecraft:lake_lava_surface'
  ]);
});
