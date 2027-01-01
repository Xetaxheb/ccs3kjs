PortalEvents.register(event => {
    const alexdim = new Map([
        ['alexdims:draft',['minecraft:pale_oak_planks','minecraft:white_dye','0xe9ecec']],
        ['alexdims:alexabyss',['minecraft:dark_oak_planks','minecraft:black_dye','0x141519']],
        ['alexdims:alexcandy',['minecraft:cherry_planks','minecraft:pink_dye','0xed8dac']],
        ['alexdims:alexforlorn',['minecraft:spruce_planks','minecraft:brown_dye','0x724728']],
        ['alexdims:alexmag',['minecraft:acacia_planks','minecraft:blue_dye','0x35399d']],
        ['alexdims:alexprim',['minecraft:birch_planks','minecraft:yellow_dye','0xf8c627']],
        ['alexdims:alextoxic',['minecraft:jungle_planks','minecraft:lime_dye','0x70b919']],
    ])
    alexdim.forEach((v,k) => {
        event.create().frameBlock(v[0])
            .lightWithItem(v[1])
            .tint(v[2])
            .setDestination(k)
            .onlyLightInOverworld()
    })
})


/* Documentation
PortalEvents.register(event => {
    event.create() // base event
        .frameBlock("minecraft:obsidian") // required
        .setDestination("minecraft:the_nether") // required
        
        // How to initiate
        .lightWithItem("minecraft:lapis_lazuli")
        .lightWithFluid("minecraft:lava")
        .lightWithWater()
        .customIgnitionSource("mod:source")
        
        // Restrictions
        .forcedSize(4,5) // w, h
        .returnDim("minecraft:the_end",true) //default false, t/f 'can only ignite in return dim'
        .onlyLightInOverworld()
        .flatPortal() // end style
        
        // Flair
        .tint(r,g,b) // portal tint
        .tint(0xffffff) // hex codes
        .inPortalAmbienceSound(SoundEvents.ALLAY_THROW, 1, 1) //sound, pitch, vol
        .afterTeleportationAmbienceSound(SoundEvents.ALLAY_DEATH, 1, 1) //sound, pitch, vol
        
        // Events
        .beforeTeleportation(entity => {
            return entity instanceof Player ? ShouldTP.CONTINUE : ShouldTP.CANCEL
        })
        .afterTeleportation(entity => {
            console.log("Teleported: " + entity.getName.getString())
        })
        .beforeIgnite(context => {
            context.player() // null if not player
            context.level() // level of ignited portal
            context.portalPos() // ignition pos
            context.framePos() // ignited frame block pos
            context.ignitionSource() // source of ignition (type)
            return true // false to deny
        })
        .afterIgnite(context => {
            // same as beforeIgnite but no return
        })
        .onRandomTick(context => {
            // like pigmen, same as beforeIgnite
            context.randomSource() the randomsource context
        })
})
*/