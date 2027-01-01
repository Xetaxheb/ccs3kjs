ItemEvents.modification(event => {
    const weapons = new Map([
        //id  damage, attackspeed, dur, ench
        ['minecraft:wooden_sword',[4,1.6,129,12]],
        ['minecraft:stone_sword',[5,1.6,257,8]],
        ['minecraft:copper_sword',[5,1.6,385,10]],
        ['minecraft:iron_sword',[6,1.6,513,11]],
        ['minecraft:golden_sword',[4,1.6,65,15]],
        ['minecraft:diamond_sword',[7,1.6,1025,12]],
        ['minecraft:netherite_sword',[8,1.6,1537,13]],
    ])
    weapons.forEach((v,k) => {
        event.modify(k,i => {
            i.setTier(t => {
                //t.setSpeed(v[1])
                t.setEnchantmentValue(v[3])
                /*
                if (v[0]==4) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_netherite_tool')} else 
                if (v[0]==3) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_diamond_tool')} else 
                if (v[0]==2) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_iron_tool')} else 
                if (v[0]==1) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_stone_tool')} else 
                if (v[0]==0) {t.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')}
                */
            })
            i.maxDamage = v[2]
            //i.setMaxDamage(v[2])
            let slot = "mainhand"
            let mAM = Item.of(i.item().id).attributeModifiers
                .withModifierAdded("generic.attack_damage",{amount:v[0],id:"minecraft:base_attack_damage",operation:"add_value",},slot)
                .withModifierAdded("generic.attack_speed",{amount:v[1]-4,id:"minecraft:base_attack_speed",operation:"add_value",},slot)
                .withModifierAdded("minecraft:player.entity_interaction_range",{amount:1,id:"minecraft:bonus_range",operation:"add_value",},slot)
                .withModifierAdded("minecraft:player.block_interaction_range",{amount:1,id:"minecraft:bonus_range",operation:"add_value",},slot)
            i.setAttributeModifiersWithTooltip(mAM.modifiers())
        })
    })    
})