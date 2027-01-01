LootJS.modifiers(event => {
  event.addBlockLootModifier('immersive_weathering:grassy_permafrost')
    .removeLoot(['minecraft:bone', 'minecraft:gold_nugget', 'minecraft:iron_nugget']);
});
