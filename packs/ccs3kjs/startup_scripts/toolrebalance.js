ItemEvents.modification(event => {
    //w, s, c, i, g, d, n
    const levs = [0,1,1,2,2,3,4] // 0-4
    const speds = [1,3,5,7,15,9,10]
    const durs = [129,257,385,513,65,1025,1537]
    const enchs = [12,8,10,11,15,12,13]
    const tools = new Map([
        //id  level, speed, dur, ench
        ['minecraft:wooden_pickaxe',[levs[0],speds[0],durs[0],enchs[0]]],
        ['minecraft:stone_pickaxe',[levs[1],speds[1],durs[1],enchs[1]]],
        ['minecraft:copper_pickaxe',[levs[2],speds[2],durs[2],enchs[2]]],
        ['minecraft:iron_pickaxe',[levs[3],speds[3],durs[3],enchs[3]]],
        ['minecraft:golden_pickaxe',[levs[4],speds[4],durs[4],enchs[4]]],
        ['minecraft:diamond_pickaxe',[levs[5],speds[5],durs[5],enchs[5]]],
        ['minecraft:netherite_pickaxe',[levs[6],speds[6],durs[6],enchs[6]]],
        ['minecraft:wooden_shovel',[levs[0],speds[0],durs[0],enchs[0]]],
        ['minecraft:stone_shovel',[levs[1],speds[1],durs[1],enchs[1]]],
        ['minecraft:copper_shovel',[levs[2],speds[2],durs[2],enchs[2]]],
        ['minecraft:iron_shovel',[levs[3],speds[3],durs[3],enchs[3]]],
        ['minecraft:golden_shovel',[levs[4],speds[4],durs[4],enchs[4]]],
        ['minecraft:diamond_shovel',[levs[5],speds[5],durs[5],enchs[5]]],
        ['minecraft:netherite_shovel',[levs[6],speds[6],durs[6],enchs[6]]],
        ['minecraft:wooden_axe',[levs[0],speds[0],durs[0],enchs[0]]],
        ['minecraft:stone_axe',[levs[1],speds[1],durs[1],enchs[1]]],
        ['minecraft:copper_axe',[levs[2],speds[2],durs[2],enchs[2]]],
        ['minecraft:iron_axe',[levs[3],speds[3],durs[3],enchs[3]]],
        ['minecraft:golden_axe',[levs[4],speds[4],durs[4],enchs[4]]],
        ['minecraft:diamond_axe',[levs[5],speds[5],durs[5],enchs[5]]],
        ['minecraft:netherite_axe',[levs[6],speds[6],durs[6],enchs[6]]],
        ['minecraft:wooden_hoe',[levs[0],speds[0],durs[0],enchs[0]]],
        ['minecraft:stone_hoe',[levs[1],speds[1],durs[1],enchs[1]]],
        ['minecraft:copper_hoe',[levs[2],speds[2],durs[2],enchs[2]]],
        ['minecraft:iron_hoe',[levs[3],speds[3],durs[3],enchs[3]]],
        ['minecraft:golden_hoe',[levs[4],speds[4],durs[4],enchs[4]]],
        ['minecraft:diamond_hoe',[levs[5],speds[5],durs[5],enchs[5]]],
        ['minecraft:netherite_hoe',[levs[6],speds[6],durs[6],enchs[6]]],
    ])
    tools.forEach((v,k) => {
        event.modify(k,i => {
            i.setAttributeModifiersWithTooltip(Item.of(i.item().id).attributeModifiers.withModifierAdded("minecraft:player.block_interaction_range",{amount:1,id:"minecraft:bonus_range",operation:"add_value",},"mainhand").withModifierAdded("minecraft:player.entity_interaction_range",{amount:1,id:"minecraft:bonus_range",operation:"add_value",},"mainhand").modifiers())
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