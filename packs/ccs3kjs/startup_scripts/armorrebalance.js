ItemEvents.modification(event => {
    const armors = new Map([
        //id  protection, toughness, dur, knockback, ench
        ['minecraft:leather_helmet',[2,3,125,1,12]],
        ['minecraft:leather_chestplate',[3,4,200,2,12]],
        ['minecraft:leather_leggings',[2,3,175,2,12]],
        ['minecraft:leather_boots',[1,2,100,2,12]],
        ['minecraft:golden_helmet',[2,4,80,2,15]],
        ['minecraft:golden_chestplate',[3,6,120,3,15]],
        ['minecraft:golden_leggings',[3,5,110,2,15]],
        ['minecraft:golden_boots',[2,3,60,1,15]],
        ['minecraft:copper_helmet',[3,3,210,1,10]],
        ['minecraft:copper_chestplate',[4,4,340,1,10]],
        ['minecraft:copper_leggings',[4,3,300,1,10]],
        ['minecraft:copper_boots',[2,2,170,1,10]],
        ['minecraft:chainmail_helmet',[3,3,320,1,13]],
        ['minecraft:chainmail_chestplate',[4,5,500,2,13]],
        ['minecraft:chainmail_leggings',[4,5,440,2,13]],
        ['minecraft:chainmail_boots',[2,3,250,1,13]],
        ['minecraft:iron_helmet',[3,3,250,0,11]],
        ['minecraft:iron_chestplate',[5,4,400,1,11]],
        ['minecraft:iron_leggings',[5,4,350,1,11]],
        ['minecraft:iron_boots',[3,2,200,0,11]],
        ['minecraft:diamond_helmet',[4,4,320,0,12]],
        ['minecraft:diamond_chestplate',[6,6,500,1,12]],
        ['minecraft:diamond_leggings',[5,5,450,1,12]],
        ['minecraft:diamond_boots',[3,3,250,0,12]],
        ['minecraft:netherite_helmet',[4,4,420,1,13]],
        ['minecraft:netherite_chestplate',[7,7,670,2,13]],
        ['minecraft:netherite_leggings',[6,6,600,1,13]],
        ['minecraft:netherite_boots',[3,3,350,1,13]],
        ['minecraft:turtle_helmet',[4,4,300,4,9]],
    ])
    armors.forEach((v,k) => {
        event.modify(k,i => {
            let slot = ""
            if (k.indexOf("helmet") > 0) { slot = "head" }
            if (k.indexOf("chestplate") > 0) { slot = "chest" }
            if (k.indexOf("leggings") > 0) { slot = "legs" }
            if (k.indexOf("boots") > 0) { slot = "feet" }
            if (slot == "") { slot = "armor" }
            let ident = ""
            if (k.indexOf("helmet") > 0) { ident = "helmet" }
            if (k.indexOf("chestplate") > 0) { ident = "chestplate" }
            if (k.indexOf("leggings") > 0) { ident = "leggings" }
            if (k.indexOf("boots") > 0) { ident = "boots" }
            if (ident == "") { ident = "armor" }
            i.maxDamage = v[2]
            let mAM = Item.of(i.item().id).attributeModifiers
                .withModifierAdded("generic.armor",{amount:v[0],id:"minecraft:armor."+ident,operation:"add_value",},slot)
                .withModifierAdded("generic.armor_toughness",{amount:v[1],id:"minecraft:armor."+ident,operation:"add_value",},slot)
                .withModifierAdded("generic.knockback_resistance",{amount:v[3]/10,id:"minecraft:armor."+ident,operation:"add_value",},slot)
            i.setAttributeModifiersWithTooltip(mAM.modifiers())
            //can't do ? setEnchantmentValue(v[4])
        })
    })
})