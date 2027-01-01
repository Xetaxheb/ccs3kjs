ItemEvents.modification(event => {
    const tools = new Map([
        //id  level, speed, dur, ench
        ['minecraft:wooden_pickaxe',[0,1,129,12]],
        ['minecraft:stone_pickaxe',[1,3,257,8]],
        ['minecraft:copper_pickaxe',[1,5,385,10]],
        ['minecraft:iron_pickaxe',[2,7,513,11]],
        ['minecraft:golden_pickaxe',[2,15,65,15]],
        ['minecraft:diamond_pickaxe',[3,9,1025,12]],
        ['minecraft:netherite_pickaxe',[4,10,1537,13]],
        ['minecraft:wooden_shovel',[0,1,129,12]],
        ['minecraft:stone_shovel',[1,3,257,8]],
        ['minecraft:copper_shovel',[1,5,385,10]],
        ['minecraft:iron_shovel',[2,7,513,11]],
        ['minecraft:golden_shovel',[2,15,65,15]],
        ['minecraft:diamond_shovel',[3,9,1025,12]],
        ['minecraft:netherite_shovel',[4,10,1537,13]],
        ['minecraft:wooden_axe',[0,1,129,12]],
        ['minecraft:stone_axe',[1,3,257,8]],
        ['minecraft:copper_axe',[1,5,385,10]],
        ['minecraft:iron_axe',[2,7,513,11]],
        ['minecraft:golden_axe',[2,15,65,15]],
        ['minecraft:diamond_axe',[3,9,1025,12]],
        ['minecraft:netherite_axe',[4,10,1537,13]],
        ['minecraft:wooden_hoe',[0,1,129,12]],
        ['minecraft:stone_hoe',[1,3,257,8]],
        ['minecraft:copper_hoe',[1,5,385,10]],
        ['minecraft:iron_hoe',[2,7,513,11]],
        ['minecraft:golden_hoe',[2,15,65,15]],
        ['minecraft:diamond_hoe',[3,9,1025,12]],
        ['minecraft:netherite_hoe',[4,10,1537,13]],
    ])
    tools.forEach((v,k) => {
        event.modify(k,i => {
            i.setAttributeModifiersWithTooltip(Item.of(i.item().id).attributeModifiers.withModifierAdded("minecraft:player.entity_interaction_range",{amount:1,id:"minecraft:bonus_range",operation:"add_value",},"mainhand").modifiers())
            i.setTier(t => {
                t.setSpeed(v[1])
                t.setEnchantmentValue(v[3])
                if (v[0]==4) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_netherite_tool')} else 
                if (v[0]==3) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_diamond_tool')} else 
                if (v[0]==2) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_iron_tool')} else 
                if (v[0]==1) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_stone_tool')} else 
                if (v[0]==0) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')}
            })
            i.setMaxDamage(v[2])
        })
    })
})