const itemremove = [
    'hextale:sphalerite_ore',
    'hextale:deepslate_sphalerite_ore',
    'hextale:raw_zinc_block',
    'hextale:raw_zinc',
    'hextale:zinc_ingot',
    'hextale:zinc_nugget',
    'hextale:zinc_block',
    'quark:backpack',
    '/.*:.*lootr.*/',
    'replaceme',
    "twilightforest:ironwood_pickaxe",
    "twilightforest:steeleaf_pickaxe",
    "twilightforest:knightmetal_pickaxe",
    "twilightforest:fiery_pickaxe",
    "twilightforest:mazebreaker_pickaxe",
    "twilightforest:ironwood_shovel",
    "twilightforest:steeleaf_shovel",
    "twilightforest:ironwood_axe",
    "twilightforest:steeleaf_axe",
    "twilightforest:knightmetal_axe",
    "tflostblocks:incomplete_thorncutter_axe",
    "tflostblocks:thorncutter_axe",
    "twilightforest:gold_minotaur_axe",
    "twilightforest:diamond_minotaur_axe",
    "twilightforest:ironwood_hoe",
    "twilightforest:steeleaf_hoe",
    "twilightforest:ironwood_sword",
    "twilightforest:steeleaf_sword",
    "twilightforest:knightmetal_sword",
    "twilightforest:fiery_sword",
    "twilightforest:ice_sword",
    "twilightforest:glass_sword",
    
    
]
ServerEvents.tags('item', event => {itemremove.forEach((item) => {
    event.removeAllTagsFrom(item)
    hideEMI(event, item)
})})
ServerEvents.recipes(event => {itemremove.forEach((item) => {
    event.remove({output:item})
    event.remove({input:item})
})})

ServerEvents.recipes(event => {
    //event.shaped(Item.of('',1),['','',''],{A:'',B:'',C:''})
    event.remove({id:'twilightforest:emperors_cloth_recipe'})
    event.remove({id:'twilightforest:emperors_cloth_smithing'})
    event.remove({output:'minecraft:enchanting_table'})
    event.shaped(Item.of('quark:matrix_enchanter',1),[' A ','BCB','CCC'],{A:'minecraft:book',B:'minecraft:diamond',C:'minecraft:obsidian'})
    event.shapeless(Item.of('minecraft:enchanting_table',1),['quark:matrix_enchanter'])
    event.shapeless(Item.of('quark:matrix_enchanter',1),['minecraft:enchanting_table'])
})